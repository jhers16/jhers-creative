window.JC = window.JC || {};
(() => {
  'use strict';
// Adelanto que sigue al cursor sobre el índice de servicios (solo desktop con mouse).
function initServiciosPreview() {
  const area = document.querySelector('[data-preview-area]');
  const preview = area?.querySelector('.srv-preview');
  const img = preview?.querySelector('img');
  if (!area || !preview || !img) return;

  const media = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  const links = [...area.querySelectorAll('.srv-index__link[data-preview]')];

  // Precarga las portadas para que el cambio sea instantáneo
  links.forEach((link) => {
    const pre = new Image();
    pre.src = link.dataset.preview;
  });

  area.addEventListener('pointermove', (event) => {
    if (!media.matches) return;
    const box = area.getBoundingClientRect();
    const x = event.clientX - box.left + 24;
    const y = event.clientY - box.top - 140;
    preview.style.setProperty('--x', `${x}px`);
    preview.style.setProperty('--y', `${y}px`);
  });

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => {
      if (!media.matches) return;
      if (img.getAttribute('src') !== link.dataset.preview) img.src = link.dataset.preview;
      preview.classList.add('is-visible');
    });
    link.addEventListener('pointerleave', () => preview.classList.remove('is-visible'));
  });
}

  Object.assign(window.JC, { initServiciosPreview });
})();
