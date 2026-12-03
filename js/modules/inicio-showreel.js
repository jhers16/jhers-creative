window.JC = window.JC || {};
(() => {
  'use strict';
// Showreel del hero: reproducir/pausar, sonido y respeto a "reducir movimiento".
// - Con prefers-reduced-motion el video arranca pausado (se ve el póster).
// - Fuera de la pantalla se pausa solo para ahorrar recursos, salvo que la
//   persona lo haya pausado a mano (entonces se respeta su decisión).
function initShowreel() {
  const root = document.querySelector('[data-showreel]');
  const video = root?.querySelector('[data-showreel-video]');
  const playBtn = root?.querySelector('[data-showreel-play]');
  const soundBtn = root?.querySelector('[data-showreel-sound]');
  if (!root || !video || !playBtn || !soundBtn) return;

  const iconPause = playBtn.querySelector('[data-icon-pause]');
  const iconPlay = playBtn.querySelector('[data-icon-play]');
  const iconMuted = soundBtn.querySelector('[data-icon-muted]');
  const iconSound = soundBtn.querySelector('[data-icon-sound]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let pausedByUser = false;

  // Versión vertical en pantallas verticales: póster acorde y, si el navegador
  // no entiende media="" en <source>, se elige el archivo correcto a mano.
  if (matchMedia('(orientation: portrait)').matches) {
    if (video.dataset.posterVertical) video.poster = video.dataset.posterVertical;
    const vertical = video.querySelector('source[media]');
    if (vertical && video.currentSrc && !video.currentSrc.includes('vertical')) {
      video.src = vertical.src;
      video.load();
    }
  }

  const render = () => {
    const playing = !video.paused;
    root.classList.toggle('is-playing', playing);
    playBtn.setAttribute('aria-label', playing ? 'Pausar showreel' : 'Reproducir showreel');
    iconPause.hidden = !playing;
    iconPlay.hidden = playing;

    soundBtn.setAttribute('aria-pressed', String(!video.muted));
    soundBtn.setAttribute('aria-label', video.muted ? 'Activar sonido' : 'Silenciar');
    iconMuted.hidden = !video.muted;
    iconSound.hidden = video.muted;
  };

  const play = () => video.play().catch(() => render());

  playBtn.addEventListener('click', () => {
    if (video.paused) {
      pausedByUser = false;
      play();
    } else {
      pausedByUser = true;
      video.pause();
    }
  });

  soundBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    render();
  });

  video.addEventListener('play', render);
  video.addEventListener('pause', render);

  // Reducir movimiento: no reproducir automáticamente
  const applyMotionPreference = () => {
    if (reducedMotion.matches) {
      pausedByUser = true;
      video.pause();
    }
  };
  applyMotionPreference();
  reducedMotion.addEventListener('change', applyMotionPreference);

  // Pausar cuando el hero sale de la pantalla y retomar al volver
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (pausedByUser) return;
      if (entry.isIntersecting) play();
      else video.pause();
    }, { threshold: 0.15 }).observe(root);
  }

  render();
}

  Object.assign(window.JC, { initShowreel });
})();
