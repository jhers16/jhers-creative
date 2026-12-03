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

  const goTo = (i) => {
    index = Math.max(0, Math.min(last, i));
    render();
    programmatic = true;
    clearTimeout(programmaticTimer);
    programmaticTimer = setTimeout(() => (programmatic = false), 1000);
    track.scrollTo({
      left: Math.min(offsetOf(index), maxScroll()),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  // Índice a partir de la posición de scroll (swipe, arrastre, rueda)
  const syncFromScroll = () => {
    if (programmatic) return;
    const left = track.scrollLeft;
    let nearest;
    if (left >= maxScroll() - 2) {
      nearest = last;
    } else {
      nearest = items.reduce(
        (best, _, i) => (Math.abs(offsetOf(i) - left) < Math.abs(offsetOf(best) - left) ? i : best),
        0,
      );
    }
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

  // Arrastre con el mouse (el táctil usa el scroll nativo)
  let drag = null;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 4) return;
    if (!drag.moved) {
      drag.moved = true;
      track.classList.add('is-dragging');
    }
    track.scrollLeft = drag.left - dx;
  });
  const endDrag = () => {
    if (!drag) return;
    const moved = drag.moved;
    drag = null;
    if (!moved) return;
    track.classList.remove('is-dragging');
    // Ajusta al hito más cercano al soltar
    programmatic = false;
    syncFromScroll();
    goTo(index);
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('dragstart', (e) => e.preventDefault());

  render();
}

  Object.assign(window.JC, { initTrayectoria });
})();
