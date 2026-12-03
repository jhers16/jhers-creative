window.JC = window.JC || {};
(() => {
  'use strict';
// Acordeón de servicios (patrón WAI-ARIA "accordion").
// Un solo servicio abierto a la vez; también se puede cerrar el abierto.
// Los paneles cerrados llevan `inert` para que su contenido no reciba foco.
function initAcordeon() {
  document.querySelectorAll('[data-acordeon]').forEach((acordeon) => {
    const items = [...acordeon.querySelectorAll('.acordeon__item')];
    const triggers = items.map((item) => item.querySelector('.acordeon__trigger'));

    const setOpen = (item, open) => {
      const trigger = item.querySelector('.acordeon__trigger');
      const panel = item.querySelector('.acordeon__panel');
      item.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      panel.inert = !open;
    };

    items.forEach((item, index) => {
      triggers[index].addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => setOpen(other, other === item ? willOpen : false));
      });
    });

    // Flechas arriba/abajo, Inicio y Fin para moverse entre cabeceras
    acordeon.addEventListener('keydown', (e) => {
      const current = triggers.indexOf(document.activeElement);
      if (current === -1) return;
      const last = triggers.length - 1;
      const target = {
        ArrowDown: current === last ? 0 : current + 1,
        ArrowUp: current === 0 ? last : current - 1,
        Home: 0,
        End: last,
      }[e.key];
      if (target === undefined) return;
      e.preventDefault();
      triggers[target].focus();
    });
  });
}

  Object.assign(window.JC, { initAcordeon });
})();
