window.JC = window.JC || {};
(() => {
  'use strict';
// Manifiesto que se revela palabra por palabra según el scroll.
// Cada palabra va en un <span>; el texto sigue siendo un solo párrafo para
// lectores de pantalla. Con movimiento reducido se muestra completo.
const { prefersReducedMotion } = window.JC;

function initManifiesto() {
  const el = document.querySelector('[data-reveal]');
  if (!el || prefersReducedMotion()) return;

  const words = el.textContent.trim().split(/\s+/);
  el.textContent = '';
  const spans = words.map((word, i) => {
    const span = document.createElement('span');
    span.className = 'nos-reveal__word';
    span.textContent = word;
    el.append(span);
    if (i < words.length - 1) el.append(' ');
    return span;
  });

  let last = -1;
  let ticking = false;

  const update = () => {
    ticking = false;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // 0 cuando el párrafo asoma por abajo; 1 cuando su final pasa el 40% de la ventana
    const start = vh * 0.9;
    const end = vh * 0.4;
    const progress = (start - rect.top) / (rect.height + start - end);
    const count = Math.round(Math.min(Math.max(progress, 0), 1) * spans.length);
    if (count === last) return;
    last = count;
    spans.forEach((span, i) => {
      span.classList.toggle('is-revealed', i < count);
      span.classList.toggle('is-current', i === count);
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

  Object.assign(window.JC, { initManifiesto });
})();
