window.JC = window.JC || {};
(() => {
  'use strict';
// Scrollspy de la página Servicios: marca el servicio visible en el índice
// sticky (desktop) y en la barra de pastillas (mobile), y actualiza el progreso.
function initServiciosScrollspy() {
  const root = document.querySelector('[data-scrollspy]');
  if (!root || !('IntersectionObserver' in window)) return;

  const sections = [...root.querySelectorAll('[data-spy-section]')];
  const links = [...root.querySelectorAll('[data-spy-link]')];
  const count = root.querySelector('[data-spy-count]');
  const fill = root.querySelector('[data-spy-fill]');
  const pillList = root.querySelector('.srv-pills__list');
  if (!sections.length) return;

  let currentId = '';

  function setActive(id) {
    if (!id || id === currentId) return;
    currentId = id;
    const index = sections.findIndex((section) => section.id === id);

    links.forEach((link) => {
      if (link.dataset.spyLink === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    if (count) count.textContent = String(index + 1).padStart(2, '0');
    if (fill) fill.style.width = `${((index + 1) / sections.length) * 100}%`;

    // Desplaza solo en horizontal la barra de pastillas (nunca la página)
    const pill = pillList?.querySelector(`[data-spy-link="${id}"]`);
    if (pillList && pill) {
      const target = pill.offsetLeft - (pillList.clientWidth - pill.offsetWidth) / 2;
      pillList.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
  }

  // Una franja en el centro de la pantalla decide qué bloque está activo
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((section) => observer.observe(section));

  setActive(sections[0].id);
}

  Object.assign(window.JC, { initServiciosScrollspy });
})();
