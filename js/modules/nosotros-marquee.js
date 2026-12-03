window.JC = window.JC || {};
(() => {
  'use strict';
// Marquee infinito de marcas (animación CSS).
// JS duplica la lista para cerrar el bucle (la copia es aria-hidden e inert),
// ajusta la duración al ancho y maneja el botón Pausar/Reanudar.
// Con movimiento reducido no se duplica: queda una lista estática desplazable.
const { prefersReducedMotion } = window.JC;

const SPEED = 60; // px por segundo

function initMarquee() {
  const marquee = document.querySelector('[data-marquee]');
  const toggle = document.querySelector('[data-marquee-toggle]');
  if (!marquee) return;

  const track = marquee.querySelector('.nos-marquee__track');
  const list = track.querySelector('.nos-marquee__list');

  if (!prefersReducedMotion()) {
    const clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.removeAttribute('aria-label');
    clone.inert = true;
    clone.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
    track.append(clone);
  }

  const setDuration = () => {
    marquee.style.setProperty('--marquee-duration', `${Math.round(list.offsetWidth / SPEED)}s`);
  };
  setDuration();
  window.addEventListener('resize', setDuration);
  window.addEventListener('load', setDuration, { once: true });

  if (!toggle) return;
  const label = toggle.querySelector('[data-marquee-label]');
  const icon = toggle.querySelector('[data-marquee-icon]');

  toggle.addEventListener('click', () => {
    const paused = marquee.classList.toggle('is-paused');
    label.textContent = paused ? 'Reanudar movimiento' : 'Pausar movimiento';
    icon.src = paused ? 'img/icons/arrow-right-light.svg' : 'img/icons/pause-light.svg';
  });
}

  Object.assign(window.JC, { initMarquee });
})();
