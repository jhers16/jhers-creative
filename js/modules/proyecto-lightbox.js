window.JC = window.JC || {};
(() => {
  'use strict';
// Visor de galería accesible (<dialog> modal):
// - foco atrapado dentro del diálogo (Tab / Shift+Tab dan la vuelta)
// - Esc cierra y devuelve el foco al botón que lo abrió
// - ← → navegan; contador "02 / 08"; miniaturas; deslizar en pantallas táctiles
const { esc, dos, tarjeta } = window.JC;

const FOCUSABLE = 'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])';

function initLightbox(root, items) {
  const dialog = root.querySelector('[data-lightbox]');
  if (!dialog || !items.length) return;

  const marco = dialog.querySelector('[data-lb-marco]');
  const contador = dialog.querySelector('[data-lb-contador]');
  const titulo = dialog.querySelector('[data-lb-titulo]');
  const desc = dialog.querySelector('[data-lb-desc]');
  const thumbs = [...dialog.querySelectorAll('[data-lb-ir]')];
  const total = items.length;
  let actual = 0;
  let opener = null;

  function mostrar(i) {
    actual = (i + total) % total;
    const it = items[actual];
    marco.innerHTML =
      it.tipo === 'tarjeta'
        ? `<div class="pr-lightbox__tarjeta" role="img" aria-label="${esc(it.alt)}">${tarjeta(it)}</div>`
        : `<img class="pr-lightbox__img" src="${esc(it.amplia.src)}" alt="${esc(it.alt)}" width="${it.amplia.width}" height="${it.amplia.height}" />`;
    contador.textContent = `${dos(actual + 1)} / ${dos(total)}`;
    titulo.textContent = `${dos(actual + 1)} · ${it.titulo}`;
    desc.textContent = it.descripcion;
    thumbs.forEach((t, k) => (k === actual ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
    thumbs[actual]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function abrir(i, boton) {
    opener = boton || document.activeElement;
    mostrar(i);
    dialog.showModal();
    document.documentElement.classList.add('pr-sin-scroll');
    dialog.querySelector('[data-lb-cerrar]').focus();
  }

  const cerrar = () => dialog.open && dialog.close();

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('pr-sin-scroll');
    opener?.focus?.();
  });

  // Abrir desde la rejilla o los botones "Abrir galería completa"
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lightbox-open]');
    if (btn) abrir(Number(btn.dataset.lightboxOpen) || 0, btn);
  });

  dialog.querySelector('[data-lb-cerrar]').addEventListener('click', cerrar);
  dialog.querySelector('[data-lb-prev]').addEventListener('click', () => mostrar(actual - 1));
  dialog.querySelector('[data-lb-next]').addEventListener('click', () => mostrar(actual + 1));
  thumbs.forEach((t) => t.addEventListener('click', () => mostrar(Number(t.dataset.lbIr))));

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      mostrar(actual - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      mostrar(actual + 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      mostrar(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      mostrar(total - 1);
    } else if (e.key === 'Tab') {
      // Trampa de foco: el foco no sale del diálogo
      const f = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Deslizar (táctil): umbral de 40px en horizontal
  const stage = dialog.querySelector('[data-lb-stage]');
  let x0 = null;
  let y0 = null;
  stage.addEventListener(
    'touchstart',
    (e) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    },
    { passive: true },
  );
  stage.addEventListener(
    'touchend',
    (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) mostrar(actual + (dx < 0 ? 1 : -1));
      x0 = null;
    },
    { passive: true },
  );
}

  Object.assign(window.JC, { initLightbox });
})();
