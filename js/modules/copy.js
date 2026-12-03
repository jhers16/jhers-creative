window.JC = window.JC || {};
(() => {
  'use strict';
const { showToast } = window.JC;

// Botones [data-copy="texto"] copian al portapapeles y muestran un aviso.
// Opcionales: data-copy-message (título) y data-copy-sub (línea secundaria).
function initCopy() {
  document.querySelectorAll('[data-copy]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(btn.dataset.copyMessage || 'Copiado', {
          sub: btn.dataset.copySub ?? `${value} · pégalo donde quieras`,
        });
      } catch {
        showToast('No se pudo copiar', { sub: `Escríbenos a ${value}`, error: true });
      }
    }),
  );
}

  Object.assign(window.JC, { initCopy });
})();
