window.JC = window.JC || {};
(() => {
  'use strict';
// Vista Lista: portada flotante que sigue al cursor al pasar sobre una fila.
// Solo en dispositivos con puntero fino y hover (no aplica a pantallas táctiles).

function initPreview(list) {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!list) return;

  const preview = document.createElement('div');
  preview.className = 'proy-preview';
  preview.setAttribute('aria-hidden', 'true');
  preview.innerHTML = '<img alt="" width="360" height="270" decoding="async" />';
  document.body.append(preview);
  const img = preview.querySelector('img');

  let x = 0;
  let y = 0;
  let frame = 0;
  const place = () => {
    frame = 0;
    preview.style.setProperty('--x', `${x}px`);
    preview.style.setProperty('--y', `${y}px`);
  };

  const hide = () => preview.classList.remove('is-visible');

  list.addEventListener('pointerover', (e) => {
    if (!finePointer.matches || e.pointerType !== 'mouse') return;
    const row = e.target.closest('.proy-row');
    if (!row) return;
    const src = row.dataset.portada;
    if (src && img.getAttribute('src') !== src) img.src = src;
    preview.classList.add('is-visible');
  });

  list.addEventListener('pointermove', (e) => {
    if (!finePointer.matches || e.pointerType !== 'mouse') return;
    x = e.clientX;
    y = e.clientY;
    if (!frame) frame = requestAnimationFrame(place);
  });

  list.addEventListener('pointerleave', hide);
  window.addEventListener('scroll', hide, { passive: true });

  return { hide };
}

  Object.assign(window.JC, { initPreview });
})();
