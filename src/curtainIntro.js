// Automatic entrance: no tap, no extra section, and no change to the date reveal.
export function startCurtainIntro() {
  const html = document.documentElement;
  const overlay = document.getElementById('wedding-intro');
  const root = document.getElementById('root');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let done = false;
  const timers = [];
  const leftPanel = overlay?.querySelector('.intro-left');
  function onPanelEnd(e) { if (e.target === leftPanel && e.animationName === 'intro-left-open') finish(); }
  const later = (fn, ms) => timers.push(window.setTimeout(fn, ms));
  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    leftPanel?.removeEventListener('animationend', onPanelEnd);
    html.classList.remove('intro-pending', 'intro-opening', 'intro-names');
    root?.removeAttribute('inert');
    overlay?.remove();
    motion.removeEventListener?.('change', onMotion);
  }
  function onMotion(e) { if (e.matches) finish(); }
  if (!overlay || !html.classList.contains('intro-pending') || motion.matches) {
    finish(); return finish;
  }
  root?.setAttribute('inert', '');
  window.scrollTo(0, 0);
  motion.addEventListener?.('change', onMotion);
  const fabric = overlay.querySelector('.intro-fabric');
  const ready = fabric?.decode ? fabric.decode().catch(() => {}) : Promise.resolve();
  // Do not trap visitors if decoding fails or a connection is slow.
  Promise.race([ready, new Promise(resolve => later(resolve, 650))]).then(() => {
    if (done || !overlay.isConnected) { finish(); return; }
    later(() => {
      if (done || !overlay.isConnected) { finish(); return; }
      leftPanel?.addEventListener('animationend', onPanelEnd);
      html.classList.add('intro-opening');
      later(() => html.classList.add('intro-names'), 420);
      later(finish, 2150);
    }, 100);
  });
  later(finish, 3800);
  return finish;
}
