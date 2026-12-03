window.JC = window.JC || {};
(() => {
  'use strict';
// Índice "En esta página": resalta la píldora de la sección visible (scrollspy).
function initIndice() {
  const pills = [...document.querySelectorAll('.nos-pill')];
  if (!pills.length || !('IntersectionObserver' in window)) return;

  const byId = new Map(pills.map((pill) => [pill.hash.slice(1), pill]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);

  const setActive = (id) => {
    pills.forEach((pill) => {
      if (pill.hash === `#${id}`) pill.setAttribute('aria-current', 'true');
      else pill.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    // Una sección es "la actual" cuando cruza la franja central de la ventana
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => observer.observe(section));

  // Por encima de la primera sección no hay ninguna activa
  const intro = document.querySelector('.nos-intro');
  if (intro) {
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    ).observe(intro);
  }
}

  Object.assign(window.JC, { initIndice });
})();
