window.JC = window.JC || {};
(() => {
  'use strict';
// Índice de capítulos fijo (sticky) con scrollspy:
// marca el capítulo visible, actualiza "Capítulo 1 de 5" y la barra de progreso de lectura.
// En mobile el índice es un <select> que lleva al capítulo elegido.

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initIndice(root, capitulos) {
  const nav = root.querySelector('[data-indice]');
  if (!nav) return;

  const secciones = capitulos.map((c) => document.getElementById(c.id)).filter(Boolean);
  const links = [...nav.querySelectorAll('[data-indice-link]')];
  const select = nav.querySelector('[data-indice-select]');
  const nums = [...nav.querySelectorAll('[data-indice-num]')];
  const barra = nav.querySelector('[data-indice-progreso]');
  let activo = -1;
  let pendiente = false;

  function marcar(i) {
    if (i === activo) return;
    activo = i;
    links.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    if (select) select.value = capitulos[i].id;
    nums.forEach((n) => (n.textContent = String(i + 1)));
  }

  function actualizar() {
    pendiente = false;
    const alto = nav.offsetHeight;
    const linea = alto + window.innerHeight * 0.35;
    let i = 0;
    secciones.forEach((s, k) => {
      if (s.getBoundingClientRect().top <= linea) i = k;
    });
    marcar(i);

    // Progreso de lectura: del inicio del primer capítulo al final del último
    const inicio = secciones[0].getBoundingClientRect().top + window.scrollY - alto;
    const ultimo = secciones[secciones.length - 1];
    const fin = ultimo.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
    const p = Math.min(1, Math.max(0, (window.scrollY - inicio) / Math.max(1, fin - inicio)));
    if (barra) barra.style.transform = `scaleX(${p})`;
  }

  const pedir = () => {
    if (!pendiente) {
      pendiente = true;
      requestAnimationFrame(actualizar);
    }
  };
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  actualizar();

  // Mobile: el select lleva al capítulo y mueve el foco a su título
  select?.addEventListener('change', () => {
    const destino = document.getElementById(select.value);
    if (!destino) return;
    destino.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${select.value}`);
    const titulo = destino.querySelector('h2');
    if (titulo) {
      titulo.setAttribute('tabindex', '-1');
      titulo.focus({ preventScroll: true });
    }
  });
}

  Object.assign(window.JC, { initIndice });
})();
