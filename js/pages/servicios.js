window.JC = window.JC || {};
(() => {
  'use strict';
const { initServiciosScrollspy } = window.JC;
const { initServiciosFaq } = window.JC;
const { initServiciosPreview } = window.JC;

// Interacciones propias de la página: servicios
initServiciosScrollspy();
initServiciosFaq();
initServiciosPreview();
})();
