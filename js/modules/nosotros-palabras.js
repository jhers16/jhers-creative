window.JC = window.JC || {};
(() => {
  'use strict';
// Filosofía: seis palabras con explicación.
// Mobile: acordeón WAI-ARIA, una abierta a la vez (se puede cerrar).
// Desktop (≥1024px): pasar el cursor o enfocar una fila la activa.
// Los paneles cerrados llevan `inert` para que su contenido no reciba foco.
const desktop = window.matchMedia('(min-width: 1024px)');
const canHover = window.matchMedia('(hover: hover)');

function initPalabras() {
  const list = document.querySelector('[data-words]');
  if (!list) return;

  const items = [...list.querySelectorAll('.nos-word')];
  const triggers = items.map((item) => item.querySelector('.nos-word__trigger'));

  const setOpen = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.nos-word__trigger').setAttribute('aria-expanded', String(open));
    item.querySelector('.nos-word__panel').inert = !open;
  };
  const activate = (target) => items.forEach((item) => setOpen(item, item === target));

  items.forEach((item, i) => {
    // Mobile arranca con la primera abierta; en desktop todas en reposo
    setOpen(item, i === 0 && !desktop.matches);

    triggers[i].addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      // En desktop la fila activa se queda abierta; en mobile se puede cerrar
      if (isOpen && !desktop.matches) setOpen(item, false);
      else activate(item);
    });

    item.addEventListener('pointerenter', (e) => {
      if (desktop.matches && canHover.matches && e.pointerType === 'mouse') activate(item);
    });

    triggers[i].addEventListener('focus', () => {
      if (desktop.matches) activate(item);
    });
  });

  // Flechas arriba/abajo, Inicio y Fin entre cabeceras
  list.addEventListener('keydown', (e) => {
    const current = triggers.indexOf(document.activeElement);
    if (current === -1) return;
    const last = triggers.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    triggers[next].focus();
  });

  list.classList.add('is-ready');
  setTimeout(() => list.classList.add('is-animated'), 100);
}

  Object.assign(window.JC, { initPalabras });
})();
