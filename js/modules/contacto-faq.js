window.JC = window.JC || {};
(() => {
  'use strict';
// Acordeón de preguntas frecuentes (patrón WAI-ARIA "accordion").
// Varias respuestas pueden estar abiertas. Sin JavaScript todo queda visible:
// el colapso solo se activa cuando el script añade `.is-ready`.
function initContactoFaq() {
  document.querySelectorAll('[data-accordion]').forEach((accordion) => {
    const items = [...accordion.querySelectorAll('.ct-acc-item')];
    const buttons = items.map((item) => item.querySelector('.ct-acc-item__btn'));

    const setOpen = (item, open) => {
      const btn = item.querySelector('.ct-acc-item__btn');
      const panel = item.querySelector('.ct-acc-item__panel');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      panel.inert = !open;
    };

    items.forEach((item, i) => {
      setOpen(item, item.classList.contains('is-open'));
      buttons[i].addEventListener('click', () => setOpen(item, !item.classList.contains('is-open')));
    });

    // Flechas arriba/abajo, Inicio y Fin entre cabeceras
    accordion.addEventListener('keydown', (e) => {
      const current = buttons.indexOf(document.activeElement);
      if (current === -1) return;
      const last = buttons.length - 1;
      const target = {
        ArrowDown: current === last ? 0 : current + 1,
        ArrowUp: current === 0 ? last : current - 1,
        Home: 0,
        End: last,
      }[e.key];
      if (target === undefined) return;
      e.preventDefault();
      buttons[target].focus();
    });

    accordion.classList.add('is-ready');
  });
}

  Object.assign(window.JC, { initContactoFaq });
})();
