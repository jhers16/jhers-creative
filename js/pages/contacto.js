window.JC = window.JC || {};
(() => {
  'use strict';
const { initContactoForm } = window.JC;
const { initContactoFaq } = window.JC;

// ============================================================================
// CLAVE DE WEB3FORMS — pega aquí tu Access Key (https://web3forms.com).
// Mientras valga 'TU_ACCESS_KEY' el formulario funciona en MODO DEMO:
// simula el envío (~1,2 s) y muestra el éxito sin mandar nada.
// Añade ?demo=error a la URL para ver el estado de error de envío.
// (Para el envío sin JavaScript, pega la misma clave también en el
//  <input name="access_key"> de contacto.html.)
// ============================================================================
const WEB3FORMS_ACCESS_KEY = 'TU_ACCESS_KEY';

initContactoForm({ accessKey: WEB3FORMS_ACCESS_KEY });
initContactoFaq();
})();
