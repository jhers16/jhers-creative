window.JC = window.JC || {};
(() => {
  'use strict';
// "Volver arriba": botones con [data-scroll-top] y botón flotante que aparece al bajar.
function initScrollTop() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-scroll-top]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }),
  );

  const floating = document.querySelector('[data-floating-top]');
  if (!floating) return;
  const group = floating.closest('.floating-actions');
  const update = () => {
    const past = window.scrollY > window.innerHeight * 0.8;
    floating.classList.toggle('is-visible', past);
    // En mobile el grupo entero espera a salir del hero (no tapa "Desliza para ver más")
    group?.classList.toggle('is-past-hero', past);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

  Object.assign(window.JC, { initScrollTop });
})();
