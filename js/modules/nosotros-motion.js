window.JC = window.JC || {};
(() => {
  'use strict';
// Preferencia de movimiento reducido (se consulta en vivo).
const query = window.matchMedia('(prefers-reduced-motion: reduce)');

const prefersReducedMotion = () => query.matches;

  Object.assign(window.JC, { prefersReducedMotion });
})();
