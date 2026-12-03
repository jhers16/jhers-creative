window.JC = window.JC || {};
(() => {
  'use strict';
// Comportamiento compartido por todas las páginas.
// Cada página importa este archivo desde su módulo en src/js/pages/.
const { initMenu } = window.JC;
const { initScrollTop } = window.JC;
const { initCopy } = window.JC;

initMenu();
initScrollTop();
initCopy();
})();
