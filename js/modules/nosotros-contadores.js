window.JC = window.JC || {};
(() => {
  'use strict';
// Cifras que cuentan desde 0 al entrar en pantalla (IntersectionObserver).
const { prefersReducedMotion } = window.JC;

function initContadores() {
  const counters = [...document.querySelectorAll('[data-count]')];
  if (!counters.length || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

  const render = (el, value) => {
    el.textContent = `${el.dataset.prefix ?? ''}${value}`;
  };

  const run = (el) => {
    const target = Number(el.dataset.count);
    const duration = 1200;
    const startTime = performance.now();
    const tick = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      render(el, Math.round(eased * target));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    // Garantiza el valor final aunque el navegador pause los frames (pestaña oculta)
    setTimeout(() => render(el, target), duration + 100);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        run(entry.target);
      });
    },
    { threshold: 0.6 },
  );

  counters.forEach((el) => {
    // El valor final queda disponible para lectores de pantalla desde el inicio
    const term = el.closest('dt');
    if (term && !term.hasAttribute('aria-label')) {
      term.setAttribute('aria-label', term.textContent.replace(/\s+/g, ' ').trim());
    }
    render(el, 0);
    observer.observe(el);
  });
}

  Object.assign(window.JC, { initContadores });
})();
