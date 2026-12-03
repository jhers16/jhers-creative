window.JC = window.JC || {};
(() => {
  'use strict';
// Paleta de color: cada muestra copia su HEX al portapapeles
// y muestra el aviso "Color copiado" propio de esta página.
const { showToast } = window.JC;

function initPaleta(root) {
  const toast = root.querySelector('[data-toast-color]');
  const titulo = toast?.querySelector('[data-toast-titulo]');
  let timer;

  function avisar(hex) {
    if (!toast) return;
    // Se reescribe el texto para que la región viva lo anuncie de nuevo
    titulo.textContent = '';
    requestAnimationFrame(() => {
      titulo.textContent = 'Color copiado';
      toast.dataset.hex = hex;
      toast.classList.add('is-visible');
    });
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  // Respaldo para navegadores o contextos sin acceso a la API del portapapeles
  function copiarRespaldo(texto, origen) {
    const area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.className = 'visually-hidden';
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    area.remove();
    origen.focus();
    return ok;
  }

  root.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copiar-hex]');
    if (!btn) return;
    const hex = btn.dataset.copiarHex;
    try {
      await navigator.clipboard.writeText(hex);
      avisar(hex);
    } catch {
      if (copiarRespaldo(hex, btn)) avisar(hex);
      else showToast('No se pudo copiar', { sub: `El código es ${hex}`, error: true });
    }
  });
}

  Object.assign(window.JC, { initPaleta });
})();
