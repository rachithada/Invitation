
import React from 'react';
import { wedding } from './details.js';
import { startCurtainIntro } from './curtainIntro.js';

const h = React.createElement;

const asset = (name) =>
    `${import.meta.env.BASE_URL}art/${
        name === 'floral'
            ? 'floral-corner.webp'
            : name === 'garland'
            ? 'floral-garland.webp'
            : name + '.svg'
    }`;

const image = (name, cls = 'art', alt = '') =>
    h('img', {
        src: asset(name),
        className: cls,
        alt,
        decoding: 'async',
        loading:
            name === 'floral' || name === 'garland'
                ? 'eager'
                : 'lazy',
        draggable: false
    });

const ornament = () =>
    h(
        'div',
        {
            className: 'ornament',
            'aria-hidden': true
        },
        h('span'),
        h('b', null, '❧'),
        h('span')
    );

function Flowers({ hero = false, heading = false } = {}) {
    return h(
        'div',
        {
            className: `flowers${heading ? ' heading-flowers' : ''}`,
            'aria-hidden': true
        },
        image('floral', 'corner top-left'),
        image('floral', 'corner top-right'),
        !heading && image('floral', 'corner bottom-left'),
        !heading && image('floral', 'corner bottom-right'),
        hero && image('garland', 'garland garland-left'),
        hero && image('garland', 'garland garland-right')
    );
}

function Petals() {
    return h(
        'div',
        {
            className: 'petals',
            'aria-hidden': true
        },
        Array.from({ length: 13 }, (_, i) =>
            h('i', {
                key: i,
                style: {
                    '--x': `${(i * 37 + 12) % 100}%`,
                    '--delay': `${-i * 1.79}s`,
                    '--duration': `${9 + (i % 6) * 2}s`,
                    '--size': `${7 + (i % 4) * 3}px`
                }
            })
        )
    );
}

const numberText = (value) =>
    String(value)
        .split(/(\d+)/)
        .map((part, i) =>
            /^[0-9]+$/.test(part)
                ? h(
                      'span',
                      { className: 'numeric', key: i },
                      part
                  )
                : part
        );

function Event({ event, index }) {
    return h(
        'div',
        {
            className: 'card-shell reveal',
            style: {
                '--entry-x': `${index % 2 ? 10 : -10}px`,
                '--entry-delay': `${(index % 2) * 85}ms`
            }
        },
        h(
            'article',
            {
                className: `celebration-card ${event.theme}`,
                id: event.art,
                'aria-labelledby': `event-${index}`
            },
            h('p', { className: 'event-subtitle' }, event.subtitle),
            h('h3', { id: `event-${index}` }, event.title),
            h('span', {
                className: 'card-rule',
                'aria-hidden': true
            }),
            h(
                'p',
                { className: 'event-date' },
                numberText(event.date)
            ),
            event.time &&
                h(
                    'p',
                    { className: 'detail' },
                    numberText(event.time)
                ),
            event.venue &&
                h('p', { className: 'detail' }, event.venue),
            h('p', { className: 'event-line' }, event.line)
        )
    );
}

class App extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            revealed: false,
            playing: false,
            remaining: this.getRemaining()
        };

        this.audio = React.createRef();

        this.playPending = false;

        this.tryPlay = this.tryPlay.bind(this);
        this.firstInteraction = this.firstInteraction.bind(this);
        this.parallax = this.parallax.bind(this);
        this.handleVisibility = this.handleVisibility.bind(this);
    }

    getRemaining() {
        return Math.max(
            0,
            Math.floor(
                (
                    new Date(wedding.countdownTarget).getTime() -
                    Date.now()
                ) / 1000
            )
        );
    }

    componentDidMount() {
        this.finishCurtainIntro = startCurtainIntro();

        this.timer = setInterval(() => {
            this.setState({
                remaining: this.getRemaining()
            });
        }, 1000);

        // Scroll reveal animations
        if ('IntersectionObserver' in window) {
            this.observer = new IntersectionObserver(
                (entries) =>
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            this.observer.unobserve(entry.target);
                        }
                    }),
                { threshold: 0.13 }
            );

            document.querySelectorAll('.reveal').forEach((el) => {
                this.observer.observe(el);
            });
        } else {
            document.querySelectorAll('.reveal').forEach((el) => {
                el.classList.add('visible');
            });
        }

        document.documentElement.classList.add('animated');

        // MUSIC: Always enabled
        const audio = this.audio.current;

        if (audio) {
            audio.volume = 1.0;
            audio.muted = false;
            audio.defaultMuted = false;
            audio.loop = true;

            this.tryPlay();
        }

        // Retry playback on mobile and desktop interaction
        window.addEventListener(
            'touchend',
            this.firstInteraction,
            { passive: true }
        );

        window.addEventListener(
            'pointerup',
            this.firstInteraction,
            { passive: true }
        );

        window.addEventListener(
            'click',
            this.firstInteraction
        );

        window.addEventListener(
            'keydown',
            this.firstInteraction
        );

        document.addEventListener(
            'visibilitychange',
            this.handleVisibility
        );

        // Floral animations
        this.scenes = [
            ...document.querySelectorAll('.scene')
        ];

        this.cards = [
            ...document.querySelectorAll('.card-shell')
        ];

        if ('IntersectionObserver' in window) {
            this.floralObserver = new IntersectionObserver(
                (entries) =>
                    entries.forEach((entry) =>
                        entry.target.classList.toggle(
                            'floral-active',
                            entry.isIntersecting
                        )
                    ),
                { rootMargin: '100px 0px' }
            );

            this.scenes.forEach((el) => {
                this.floralObserver.observe(el);
            });
        } else {
            this.scenes.forEach((el) => {
                el.classList.add('floral-active');
            });
        }

        this.parallax();

        window.addEventListener(
            'scroll',
            this.parallax,
            { passive: true }
        );

        window.addEventListener(
            'resize',
            this.parallax,
            { passive: true }
        );
    }

    componentWillUnmount() {
        this.finishCurtainIntro?.();

        clearInterval(this.timer);

        window.removeEventListener(
            'scroll',
            this.parallax
        );

        window.removeEventListener(
            'resize',
            this.parallax
        );

        window.removeEventListener(
            'touchend',
            this.firstInteraction
        );

        window.removeEventListener(
            'pointerup',
            this.firstInteraction
        );

        window.removeEventListener(
            'click',
            this.firstInteraction
        );

        window.removeEventListener(
            'keydown',
            this.firstInteraction
        );

        document.removeEventListener(
            'visibilitychange',
            this.handleVisibility
        );

        cancelAnimationFrame(this.raf);

        this.observer?.disconnect();
        this.floralObserver?.disconnect();

        if (this.audio.current) {
            this.audio.current.pause();
        }
    }

    // Retry music after the first valid interaction
    firstInteraction() {
        const audio = this.audio.current;

        if (audio && audio.paused) {
            this.tryPlay();
        }
    }

    // Resume music when returning to the website
    handleVisibility() {
        if (!document.hidden) {
            this.tryPlay();
        }
    }

    // Improved music playback
    tryPlay() {
        const audio = this.audio.current;

        if (!audio) return;

        audio.volume = 1.0;
        audio.muted = false;
        audio.defaultMuted = false;

        if (!audio.paused || this.playPending) return;

        try {
            const attempt = audio.play();

            if (attempt && typeof attempt.then === 'function') {
                this.playPending = true;

                attempt
                    .catch((error) => {
                        if (
                            error.name !== 'NotAllowedError' &&
                            error.name !== 'AbortError'
                        ) {
                            console.warn(
                                'Wedding music playback:',
                                error
                            );
                        }
                    })
                    .finally(() => {
                        this.playPending = false;
                    });
            }
        } catch (error) {
            this.playPending = false;

            console.warn(
                'Wedding music playback:',
                error
            );
        }
    }

    // Mobile-friendly parallax
    parallax() {
        if (
            this.raf ||
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            return;
        }

        this.raf = requestAnimationFrame(() => {
            const vh = window.innerHeight;

            const sceneOffsets = (this.scenes || []).map(
                (el) => [el, el.getBoundingClientRect()]
            );

            const cardOffsets = (this.cards || []).map(
                (el) => [el, el.getBoundingClientRect()]
            );

            sceneOffsets.forEach(([el, r]) => {
                if (r.bottom > 0 && r.top < vh) {
                    el.style.setProperty(
                        '--parallax',
                        `${Math.max(
                            -24,
                            Math.min(
                                24,
                                (r.top - vh * 0.25) * 0.045
                            )
                        )}px`
                    );
                }
            });

            cardOffsets.forEach(([el, r], i) => {
                if (r.bottom > -80 && r.top < vh + 80) {
                    const progress = Math.max(
                        -1,
                        Math.min(
                            1,
                            (
                                r.top +
                                r.height / 2 -
                                vh / 2
                            ) / (vh * 0.65)
                        )
                    );

                    el.firstElementChild.style.setProperty(
                        '--card-depth',
                        `${progress * (i % 2 ? -5 : 5)}px`
                    );
                }
            });

            this.raf = 0;
        });
    }

    render() {
        const { revealed, remaining } = this.state;

        const parts = [
            Math.floor(remaining / 86400),
            Math.floor(remaining / 3600) % 24,
            Math.floor(remaining / 60) % 60,
            remaining % 60
        ];

        return h(
            React.Fragment,
            null,

            // BACKGROUND MUSIC
            h('audio', {
                ref: this.audio,

                src: `${import.meta.env.BASE_URL}${wedding.music}`,

                loop: true,
                autoPlay: true,
                muted: false,
                preload: 'auto',

                onPlay: () =>
                    this.setState({ playing: true }),

                onPause: () =>
                    this.setState({ playing: false }),

                onError: () => {
                    this.setState({ playing: false });

                    console.warn(
                        'Unable to load wedding music:',
                        wedding.music
                    );
                }
            }),

            h(
                'main',
                null,

                // SECTION 1: OPENING SCREEN

                h(
                    'section',
                    {
                        className: 'scene hero',
                        id: 'welcome'
                    },

                    h(Flowers, { hero: true }),
                    h(Petals),

                    h('div', {
                        className: 'hero-frame',
                        'aria-hidden': true
                    }),

                    h(
                        'div',
                        { className: 'hero-content' },

                        h(
                            'p',
                            { className: 'eyebrow hero-kicker' },
                            'TOGETHER WITH OUR FAMILIES'
                        ),

                        h(
                            'p',
                            { className: 'hero-intro' },
                            'We invite you to celebrate the wedding of'
                        ),

                        h(
                            'h1',
                            null,

                            h(
                                'span',
                                { className: 'name groom-name' },
                                wedding.groom
                            ),

                            h(
                                'span',
                                { className: 'weds' },
                                'Weds'
                            ),

                            h(
                                'span',
                                { className: 'name bride-name' },
                                wedding.bride
                            )
                        ),

                        ornament(),

                        h(
                            'p',
                            { className: 'hero-caption' },
                            'Two hearts. One beautiful beginning.'
                        ),

                        h(
                            'a',
                            {
                                href: '#couple',
                                className: 'scroll-link'
                            },

                            'SCROLL TO CELEBRATE',

                            h(
                                'span',
                                { 'aria-hidden': true },
                                '⌄'
                            )
                        )
                    )
                ),

                // SECTION 2: GANESH JI + DATE REVEAL

                h(
                    'section',
                    {
                        className: 'scene couple-scene',
                        id: 'couple'
                    },

                    h(Flowers),

                    h(
                        'div',
                        { className: 'scene-inner centered' },

                        h(
                            'p',
                            { className: 'eyebrow reveal' },
                            'A CELEBRATION OF LOVE'
                        ),

                        h(
                            'div',
                            { className: 'reveal couple-picture' },

                            image(
                                'ganesh',
                                'art ganesh-art',
                                'Shri Ganesh Ji seated on a pink lotus, with the Vakratunda Mahakaya mantra'
                            )
                        ),

                        h(
                            'h2',
                            { className: 'reveal' },
                            'Two hearts, one journey'
                        ),

                        ornament(),

                        h(
                            'p',
                            { className: 'body-copy reveal' },
                            'With the blessings of our families, we invite you to celebrate the beginning of our forever.'
                        ),

                        h(
                            'div',
                            {
                                className: 'date-block centered reveal',
                                id: 'save-the-date'
                            },

                            h(
                                'p',
                                { className: 'eyebrow' },
                                'A DAY TO REMEMBER'
                            ),

                            h(
                                'h3',
                                null,
                                'Our forever begins'
                            ),

                            h(
                                'div',
                                {
                                    className: `date-theatre ${
                                        revealed ? 'is-open' : ''
                                    }`
                                },

                                h(
                                    'div',
                                    {
                                        className: 'date-inside',
                                        'aria-hidden': !revealed
                                    },

                                    h(
                                        'p',
                                        { className: 'eyebrow' },
                                        'SAVE THE DATE'
                                    ),

                                    h('strong', null, '12'),

                                    h(
                                        'p',
                                        { className: 'date-month' },
                                        numberText('December 2026')
                                    ),

                                    h(
                                        'p',
                                        { className: 'eyebrow' },
                                        'SATURDAY'
                                    )
                                ),

                                h('div', {
                                    className: 'curtain curtain-left',
                                    'aria-hidden': true
                                }),

                                h('div', {
                                    className: 'curtain curtain-right',
                                    'aria-hidden': true
                                }),

                                h(
                                    'div',
                                    {
                                        className: 'curtain-flowers',
                                        'aria-hidden': true
                                    },

                                    image(
                                        'floral',
                                        'date-floral left'
                                    ),

                                    image(
                                        'floral',
                                        'date-floral right'
                                    )
                                ),

                                revealed && h(Petals)
                            ),

                            h(
                                'button',
                                {
                                    type: 'button',
                                    className: 'invitation-button',

                                    onClick: () => {
                                        this.tryPlay();

                                        this.setState({
                                            revealed: !revealed
                                        });
                                    },

                                    'aria-expanded': revealed
                                },

                                revealed
                                    ? 'Close Date Reveal'
                                    : 'Reveal Date'
                            ),

                            h(
                                'p',
                                {
                                    className: 'sr-only',
                                    'aria-live': 'polite'
                                },

                                revealed ? wedding.date : ''
                            ),

                            h(
                                'p',
                                { className: 'small-note' },

                                revealed
                                    ? 'A date written in our hearts.'
                                    : 'A little surprise awaits you.'
                            )
                        )
                    )
                ),

                // SECTION 3: WEDDING CELEBRATIONS

                h(
                    'section',
                    {
                        className: 'scene celebrations-scene',
                        id: 'celebrations',
                        'aria-labelledby': 'celebrations-title'
                    },

                    h(Flowers, { heading: true }),

                    h(
                        'div',
                        { className: 'scene-inner' },

                        h(
                            'div',
                            {
                                className: 'celebrations-heading reveal'
                            },

                            h(
                                'p',
                                { className: 'eyebrow' },
                                'THE WEDDING FESTIVITIES'
                            ),

                            h(
                                'h2',
                                { id: 'celebrations-title' },
                                'Wedding Celebrations'
                            ),

                            ornament()
                        ),

                        h(
                            'div',
                            { className: 'celebration-grid' },

                            wedding.events.map((event, index) =>
                                h(Event, {
                                    event,
                                    index,
                                    key: event.art
                                })
                            )
                        )
                    )
                ),

                // SECTION 4: WEDDING COUNTDOWN

                h(
                    'section',
                    { className: 'scene countdown-scene' },

                    h(Flowers),

                    h(
                        'div',
                        {
                            className: 'scene-inner centered reveal'
                        },

                        h(
                            'p',
                            { className: 'eyebrow' },
                            'COUNTING THE MOMENTS'
                        ),

                        h(
                            'h2',
                            null,
                            'Until our forever begins'
                        ),

                        ornament(),

                        remaining > 0
                            ? h(
                                  'div',
                                  {
                                      className: 'countdown',
                                      role: 'timer',
                                      'aria-label':
                                          'Countdown to wedding day'
                                  },

                                  parts.map((n, i) =>
                                      h(
                                          'div',
                                          { key: i },

                                          h(
                                              'strong',
                                              null,
                                              String(n).padStart(2, '0')
                                          ),

                                          h(
                                              'span',
                                              null,
                                              [
                                                  'DAYS',
                                                  'HOURS',
                                                  'MINUTES',
                                                  'SECONDS'
                                              ][i]
                                          )
                                      )
                                  )
                              )
                            : h(
                                  'p',
                                  { className: 'event-date' },
                                  'Our wedding day has arrived!'
                              ),

                        h(
                            'p',
                            { className: 'small-note' },
                            numberText(
                                'Counting down to 12 December 2026'
                            )
                        )
                    )
                ),

                // SECTION 5: ENDING + WEDDING VENUE

                h(
                    'section',
                    { className: 'scene ending-scene' },

                    h(Flowers),
                    h(Petals),

                    h(
                        'div',
                        { className: 'scene-inner centered' },

                        h(
                            'p',
                            { className: 'eyebrow reveal' },
                            'WITH LOVE & GRATITUDE'
                        ),

                        h(
                            'div',
                            { className: 'reveal' },

                            h('img', {
                                src: `${import.meta.env.BASE_URL}art/ending.webp`,

                                className: 'art ending-art',

                                alt: 'Indian bride and groom beneath a peony pink floral arch',

                                width: 1086,
                                height: 1448,

                                decoding: 'async',
                                loading: 'lazy',
                                draggable: false
                            })
                        ),

                        h(
                            'p',
                            { className: 'body-copy reveal' },
                            'Your presence, love and blessings will make our celebration complete.'
                        ),

                        h(
                            'h2',
                            { className: 'signature reveal' },
                            `${wedding.groom} & ${wedding.bride}`
                        ),

                        ornament(),

                        // WEDDING VENUE

                        wedding.venue &&
                            h(
                                'div',
                                {
                                    className: 'ending-venue reveal',
                                    'aria-labelledby': 'venue-heading'
                                },

                                h(
                                    'span',
                                    {
                                        className: 'venue-pin',
                                        'aria-hidden': true
                                    },

                                    h(
                                        'svg',
                                        {
                                            width: 24,
                                            height: 24,
                                            viewBox: '0 0 24 24',
                                            fill: 'none',
                                            stroke: 'currentColor',
                                            strokeWidth: 1.5,
                                            strokeLinecap: 'round',
                                            strokeLinejoin: 'round'
                                        },

                                        h('path', {
                                            d: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z'
                                        }),

                                        h('circle', {
                                            cx: 12,
                                            cy: 10,
                                            r: 2.5
                                        })
                                    )
                                ),

                                h(
                                    'p',
                                    { className: 'eyebrow' },
                                    'WEDDING VENUE'
                                ),

                                h(
                                    'h3',
                                    { id: 'venue-heading' },
                                    wedding.venue
                                ),

                                wedding.address &&
                                    h(
                                        'p',
                                        { className: 'venue-address' },
                                        wedding.address
                                    ),

                                wedding.mapsUrl &&
                                    h(
                                        'a',
                                        {
                                            className:
                                                'invitation-button venue-directions',

                                            href: wedding.mapsUrl,

                                            target: '_blank',

                                            rel: 'noopener noreferrer'
                                        },

                                        'Get Directions ↗'
                                    )
                            ),

                        h(
                            'a',
                            {
                                className: 'back-top',
                                href: '#welcome'
                            },

                            'Back to the beginning ↑'
                        ),
                        h(
                            'p',
                            {className: 'developer-signature'},
                            'Rachit Hada'
                        )
                    )
                )
            )
        );
    }
}

export default App;
