window.JC = window.JC || {};
(() => {
  'use strict';
// Línea de tiempo: carrusel horizontal con flechas, arrastre con el mouse,
// swipe táctil (scroll nativo + scroll-snap), teclado y contador "01 / 05".
const { prefersReducedMotion } = window.JC;

const pad = (n) => String(n).padStart(2, '0');

function initTrayectoria() {
  const root = document.querySelector('[data-timeline]');
  if (!root) return;

  const track = root.querySelector('[data-timeline-track]');
  const items = [...track.children];
  const prev = root.querySelector('[data-timeline-prev]');
  const next = root.querySelector('[data-timeline-next]');
  const current = root.querySelector('[data-timeline-current]');
  const total = root.querySelector('[data-timeline-total]');
  const bar = root.querySelector('[data-timeline-bar]');
  const dots = [...root.querySelectorAll('[data-timeline-dots] span')];
  const last = items.length - 1;

  let index = 0;
  let programmatic = false;
  let programmaticTimer;

  total.textContent = pad(items.length);

  const render = () => {
    current.textContent = pad(index + 1);
    prev.disabled = index === 0;
    next.disabled = index === last;
    items.forEach((item, i) => {
      item.classList.toggle('is-active', i <= index);
      item.classList.toggle('is-current', i === index);
    });
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
    if (bar) bar.style.width = `${((index + 1) / items.length) * 100}%`;
  };

  const offsetOf = (i) => items[i].offsetLeft - items[0].offsetLeft;
  const maxScroll = () => track.scrollWidth - track.clientWidth;
  // Posición de scroll de cada hito. En escritorio se ven 4 a la vez y el riel solo
  // se mueve una tarjeta, así que los últimos hitos comparten la misma posición.
  const posOf = (i) => Math.min(offsetOf(i), maxScroll());
  const step = () => (items[1] ? offsetOf(1) : items[0].offsetWidth);

  const goTo = (i) => {
    index = Math.max(0, Math.min(last, i));
    render();
    programmatic = true;
    clearTimeout(programmaticTimer);
    programmaticTimer = setTimeout(() => (programmatic = false), 1000);
    track.scrollTo({
      left: posOf(index),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  // Índice a partir de la posición de scroll (swipe táctil, rueda).
  // Antes, llegar al final del riel marcaba el último hito: en escritorio un solo
  // clic en «siguiente» saltaba de 01 a 05 y la barra se llenaba de golpe. Ahora,
  // si varios hitos comparten la posición, se conserva el actual (o el más cercano a él).
  const syncFromScroll = () => {
    if (programmatic) return;
    const left = track.scrollLeft;
    const dist = items.map((_, i) => Math.abs(posOf(i) - left));
    const min = Math.min(...dist);
    const candidates = items.map((_, i) => i).filter((i) => dist[i] <= min + 2);
    const nearest = candidates.includes(index)
      ? index
      : candidates.reduce((best, i) => (Math.abs(i - index) < Math.abs(best - index) ? i : best));
    if (nearest !== index) {
      index = nearest;
      render();
    }
  };

  track.addEventListener('scroll', syncFromScroll, { passive: true });
  track.addEventListener('scrollend', () => {
    programmatic = false;
    syncFromScroll();
  });

  prev.addEventListener('click', () => goTo(index - 1));
  next.addEventListener('click', () => goTo(index + 1));

  track.addEventListener('keydown', (e) => {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    goTo(target);
  });

  // Clic en un hito (su foto, año o texto): pasa a ese hito y la barra avanza hasta él
  let suppressClick = false;
  track.addEventListener('click', (e) => {
    if (suppressClick) return;
    const item = e.target.closest('.nos-hito');
    if (item) goTo(items.indexOf(item));
  });

  // Arrastre con el mouse (el táctil usa el scroll nativo)
  let drag = null;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, start: index, dx: 0, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    drag.dx = dx;
    if (!drag.moved && Math.abs(dx) < 4) return;
    if (!drag.moved) {
      drag.moved = true;
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    if (!drag) return;
    const { moved, dx, start } = drag;
    drag = null;
    if (!moved) return;
    track.classList.remove('is-dragging');
    // Evita que soltar el arrastre cuente como clic en un hito
    suppressClick = true;
    setTimeout(() => (suppressClick = false), 0);
    // Avanza un hito por cada tarjeta arrastrada (mínimo uno), aunque el riel ya
    // esté al final: así la barra también avanza al deslizar en escritorio.
    if (Math.abs(dx) < 30) return goTo(start);
    const steps = Math.max(1, Math.round(Math.abs(dx) / step()));
    goTo(start + (dx < 0 ? steps : -steps));
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('dragstart', (e) => e.preventDefault());

  render();
}

  Object.assign(window.JC, { initTrayectoria });
})();
