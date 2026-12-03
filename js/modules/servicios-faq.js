window.JC = window.JC || {};
(() => {
  'use strict';
// Acordeón de preguntas frecuentes (patrón WAI-ARIA: botón + región).
// Se pueden abrir varias preguntas a la vez. Sin JS, todas quedan visibles.
function initServiciosFaq() {
  document.querySelectorAll('[data-accordion]').forEach((accordion) => {
    const items = [...accordion.querySelectorAll('.faq__item')];

    items.forEach((item) => {
      const trigger = item.querySelector('.faq__trigger');
      if (!trigger) return;

      const sync = () => {
        const open = item.classList.contains('is-open');
        item.classList.toggle('is-collapsed', !open);
        trigger.setAttribute('aria-expanded', String(open));
      };
      sync();

      trigger.addEventListener('click', () => {
        item.classList.toggle('is-open');
        sync();
      });
    });
  });
}

  Object.assign(window.JC, { initServiciosFaq });
})();
