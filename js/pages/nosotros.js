window.JC = window.JC || {};
(() => {
  'use strict';
const { initManifiesto } = window.JC;
const { initPalabras } = window.JC;
const { initContadores } = window.JC;
const { initTrayectoria } = window.JC;
const { initMarquee } = window.JC;
const { initIndice } = window.JC;

// Interacciones propias de la página: nosotros
initManifiesto();
initPalabras();
initContadores();
initTrayectoria();
initMarquee();
initIndice();
})();
