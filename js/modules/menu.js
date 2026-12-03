window.JC = window.JC || {};
(() => {
  'use strict';
// Menú móvil a pantalla completa: abre/cierra, bloquea el scroll,
// mantiene el foco dentro del diálogo y se cierra con Escape.
function initMenu() {
  const menu = document.querySelector('[data-menu]');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = menu?.querySelector('[data-menu-close]');
  if (!menu || !openBtn || !closeBtn) return;

  const focusables = () =>
    [...menu.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);

  const open = () => {
    menu.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    closeBtn.focus();
  };
  const close = () => {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    openBtn.focus();
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a[href]')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (!menu.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Si se agranda la ventana a desktop con el menú abierto, se cierra.
  matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
    if (e.matches && menu.classList.contains('is-open')) close();
  });
}

  Object.assign(window.JC, { initMenu });
})();
