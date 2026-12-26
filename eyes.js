// The googly eyes watch the pointer or finger. Nothing is stored or sent.
(() => {
  const eyes = [...document.querySelectorAll('.eye')];
  if (!eyes.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let at = null, due = false;
  const look = () => {
    due = false;
    for (const e of eyes) {
      const b = e.getBoundingClientRect(), dx = at.x - b.x - b.width / 2, dy = at.y - b.y - b.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 60) * b.width * 0.17;
      e.firstElementChild.style.translate = `${dx / d * k}px ${dy / d * k}px`;
    }
  };
  addEventListener('pointermove', e => { at = { x: e.clientX, y: e.clientY }; if (!due) { due = true; requestAnimationFrame(look); } }, { passive: true });
  addEventListener('pointerdown', e => { at = { x: e.clientX, y: e.clientY }; look(); }, { passive: true });
})();
