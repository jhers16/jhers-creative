window.JC = window.JC || {};
(() => {
  'use strict';
// Aviso breve accesible (role="status").
// Uso: showToast('Correo copiado', { sub: 'pégalo donde quieras', error: false, duration: 2600 })
// (también acepta showToast('Texto', 2400) por compatibilidad)
let timer;
function showToast(message, options = {}) {
  const el = document.querySelector('[data-toast]');
  if (!el) return;
  const opts = typeof options === 'number' ? { duration: options } : options;
  const { sub = '', error = false, duration = 2600 } = opts;
  const title = el.querySelector('[data-toast-title]');
  const subEl = el.querySelector('[data-toast-sub]');
  if (title) title.textContent = message;
  else el.textContent = message;
  if (subEl) subEl.textContent = sub;
  el.classList.toggle('is-error', error);
  el.classList.add('is-visible');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('is-visible'), duration);
}

  Object.assign(window.JC, { showToast });
})();
