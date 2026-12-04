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
  let visible = true;           // el hero está en pantalla
  let pausaPedida = false;      // la pausa la pidió este código (y no el navegador)
  let reintentos = 0;
  const quiereReproducir = () => !pausedByUser && visible;
  const pausar = () => {
    if (video.paused) return;
    pausaPedida = true;
    video.pause();
  };

  // Video responsivo: hay tres versiones del mismo montaje (9:16, 4:5 y 16:9).
  // Se usa la que mejor calza con la forma real del recuadro, para que las marcas
  // se vean igual en celular, tablet y escritorio. Al girar el teléfono o cambiar
  // el tamaño de la ventana se cambia de versión sin perder el punto ni el sonido.
  const fuentes = [...video.querySelectorAll('source[data-formato]')];
  const fuenteDe = (f) => fuentes.find((s) => s.dataset.formato === f);
  let formato = null;
  const formatoIdeal = () => {
    const r = root.clientWidth / Math.max(1, root.clientHeight);
    return r < 0.67 ? 'v' : r < 1.19 ? 'm' : 'h';
  };
  const aplicarFormato = () => {
    const f = formatoIdeal();
    const s = fuenteDe(f);
    if (!s || f === formato) return;
    const primera = formato === null;
    formato = f;
    video.poster = s.dataset.poster;
    // Primera vez: si el navegador ya eligió ese archivo por su media="", no se recarga
    if (primera && video.currentSrc && video.currentSrc === s.src) return;
    reintentos = 0;
    const t = video.currentTime;
    video.autoplay = quiereReproducir();
    video.src = s.src;
    cargar(t);
    // A veces el archivo nuevo no termina de cargar o queda quieto: se recarga desde el mismo
    // punto (se vigila unos 10 s después del cambio, con dos recargas como máximo)
    let recargas = 0;
    let rondas = 0;
    const vigilar = (antes) => setTimeout(() => {
      if (formato !== f || recargas >= 2 || rondas >= 4) return;
      rondas += 1;
      const quieto = !video.paused && video.readyState > 0 && video.currentTime === antes;
      if (video.readyState === 0 || quieto) {
        recargas += 1;
        cargar(video.currentTime || t);
      }
      vigilar(video.currentTime);
    }, 2500);
    vigilar(-1);
  };
  // Carga el archivo actual y vuelve al punto t (segundos) cuando ya se conoce su duración
  const cargar = (t) => {
    video.load();
    video.addEventListener('loadedmetadata', () => {
      if (t > 0) video.currentTime = t;
      if (quiereReproducir()) play();
    }, { once: true });
  };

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

  // Si el navegador no deja seguir con sonido (p. ej. tras cambiar de versión), sigue en silencio
  const play = () => video.play().catch(() => {
    if (video.muted) return render();
    video.muted = true;
    return video.play().catch(() => {}).finally(render);
  });

  playBtn.addEventListener('click', () => {
    if (video.paused) {
      pausedByUser = false;
      play();
    } else {
      pausedByUser = true;
      pausar();
    }
  });

  soundBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    render();
  });

  video.addEventListener('play', render);
  video.addEventListener('pause', () => {
    render();
    if (pausaPedida) { pausaPedida = false; return; }
    // Pausa del navegador (no de la persona): se retoma, como mucho dos veces seguidas
    if (quiereReproducir() && reintentos < 2) {
      reintentos += 1;
      setTimeout(() => { if (video.paused && quiereReproducir()) play(); }, 250);
    }
  });

  // Reducir movimiento: no reproducir automáticamente
  const applyMotionPreference = () => {
    if (reducedMotion.matches) {
      pausedByUser = true;
      pausar();
    }
  };
  applyMotionPreference();
  reducedMotion.addEventListener('change', applyMotionPreference);

  // Pausar cuando el hero sale de la pantalla y retomar al volver
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (pausedByUser) return;
      if (visible) play();
      else pausar();
    }, { threshold: 0.15 }).observe(root);
  }

  // Versión del video según la forma del recuadro (al cargar y al cambiar de tamaño)
  aplicarFormato();
  if ('ResizeObserver' in window) {
    let espera;
    new ResizeObserver(() => {
      clearTimeout(espera);
      espera = setTimeout(aplicarFormato, 200);
    }).observe(root);
  }

  render();
}

  Object.assign(window.JC, { initShowreel });
})();
