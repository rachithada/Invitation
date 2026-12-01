# Rajdeep Weds Jaya

A single-page React 18 + Vite wedding invitation. The Ganesh Ji artwork, ending couple and floral illustrations and the original short instrumental loop are included locally. Google Fonts are optional; system fonts are used if unavailable.

## Run locally
Install Node.js 18+ (Node 20 or 22 recommended). Open this folder in VS Code, then run:

```sh
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173). To create a production build: `npm run build`. To preview a build: `npm run preview`.

## Edit wedding details
- `src/details.js`: couple names, event dates, times, venues, overall venue, map link, countdown target and music filename.
- `src/style.css`: your Peony Pink palette, mobile-first celebration cards, typography and animations.
- `public/art/`: local SVG and WebP artwork (no SVGs in the celebration cards).
- `public/music.mp3`: original instrumental demo. Replace with your chosen licensed track, keeping the filename, or update `music` in details.js.
- If the browser blocks autoplay, music starts on the first guest interaction. The top-right button pauses and resumes it.

## Confirm before sharing
- Mehendi was supplied as Thursday, 11 December 2026. 11 December is Friday. The current version uses Friday 11 December; confirm or change the date to Thursday 10 December.
- Ceremony times and venues have not been supplied. Blank values are omitted, and the venue section appears once a venue is entered. Add a map URL to enable Get Directions.
- The countdown is to midnight IST at the beginning of 12 December, not a confirmed wedding ceremony time.
- The date reveal displays the confirmed wedding day (12 December 2026). If the wedding day changes, update the date text in App.js and countdownTarget/date in details.js.

## Version 2 changes
- Your supplied Peony Pink CSS and light-only HTML settings are retained.
- The date reveal is embedded in Two Hearts, One Journey.
- Six separate ceremony sections are replaced with six compact cards. Their original descriptions and dates are retained; ceremony SVG artwork is removed.
- Bodoni Moda is used for numerical typography, with Georgia as a fallback when Google Fonts is unavailable.
- Cards animate as they enter the mobile viewport and move subtly with scrolling. Reduced-motion preferences are respected.

## Validation
JavaScript syntax checked with Node. A local Chromium preview using the available React 16 runtime (with a preview-only wrapper for React.Fragment) verified all six cards, the integrated reveal open/close, scroll-driven card depth, zero SVG/image elements within the celebration section, and no horizontal overflow at widths 320, 390, 430, 768 and 1280 pixels. Google Fonts were disabled in the offline preview. The exact React 18/Vite production build and physical-device testing have not been performed here.

## Version 6 changes
- Based on Version 4. The entire shake/tap-to-reveal feature and its unused assets have been removed.
- The second section now displays the approved realistic Ganesh Ji artwork with its mantra. `public/art/ganesh.svg` is an SVG container embedding an optimized transparent WebP, not hand-drawn vector paths.
- The Peony Pink theme has slightly deeper light backgrounds, clearer text, more defined borders, and subtle card shadows. The light-only HTML setting remains enabled.
- All event details, the date reveal, mobile parallax, original ending couple and music are retained.

Version 6 validation: Node syntax checks and an offline Chromium preview using the available older React runtime with a preview-only compatibility wrapper. Verified the embedded Ganesh image, date reveal open/close, six SVG-free cards, scroll parallax, original ending, absence of shake UI, and no horizontal overflow at 320, 390, 430, 768 and 1280px. The exact React 18/Vite build, live Google Fonts and physical-device rendering remain unverified.

## Version 7 — realistic florals
Version 6 layout, colors and features retained. Local transparent WebP corner bouquet, rose-and-jasmine garland and three petals replace the old floral SVG. Decorative images are hidden from assistive technology; animations pause offscreen and respect reduced-motion preferences. Celebration cards themselves remain illustration-free.

## Version 8 — automatic cinematic entrance
A full-viewport silk curtain opens automatically on initial page load (roughly 2.6–3.2 seconds once the app mounts), then is removed from the DOM. No opening button, no additional scroll section. The curtain uses one locally stored WebP fabric texture and the Version 7 floral asset. CSS transforms simulate fabric gathering; this is not a physics-based cloth simulation. The existing hero animations begin during the opening. Reduced-motion preferences skip the entrance; the overlay also fails open on a slow load. Direct section/hash links skip the intro to preserve their destination. Autoplay audio remains subject to browser policy.

## Version 9 — smooth continuous curtain
Replaced the multi-stage curtain keyframes with a single two-second transform per panel, using one easing curve. The overlay is removed when the curtain animation ends (with a fallback timeout). The existing hero, date reveal and all other features are unchanged. No opening button.
