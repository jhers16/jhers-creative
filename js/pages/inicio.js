window.JC = window.JC || {};
(() => {
  'use strict';
const { initShowreel } = window.JC;
const { initAcordeon } = window.JC;

// Interacciones propias de la página: inicio
initShowreel(); // hero: reproducir/pausar, sonido, reducir movimiento
initAcordeon(); // servicios: acordeón accesible
})();
