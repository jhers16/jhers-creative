window.JC = window.JC || {};
(() => {
  'use strict';

// Detalle de proyecto: /proyecto?p=slug
// Renderiza el caso con JavaScript a partir de proyectos.js (lista y orden) y casos.js (contenido).
const { proyectos, getProyecto } = window.JC;
const { getCaso, getBreve, getPortada } = window.JC;
const R = window.JC;
const { initIndice } = window.JC;
const { initLightbox } = window.JC;
const { initPaleta } = window.JC;

const root = document.querySelector('[data-caso]');

/** Título de pestaña + descripción (también Open Graph) por proyecto. */
function setMeta(titulo, descripcion) {
  document.title = `${titulo} | Jhers Creative`;
  const set = (sel, value) => document.querySelector(sel)?.setAttribute('content', value);
  set('meta[name="description"]', descripcion);
  set('meta[property="og:title"]', document.title);
  set('meta[property="og:description"]', descripcion);
}

/** Hoja de estilos extra (fuentes de referencia del caso), una sola vez. */
function cargarFuentes(href) {
  if (!href || document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.append(link);
}

function render() {
  if (!root) return;
  const slug = (new URLSearchParams(window.location.search).get('p') || '').trim().toLowerCase();
  const proyecto = getProyecto(slug);

  if (!proyecto) {
    root.innerHTML = R.noEncontrado(slug);
    root.removeAttribute('aria-busy');
    setMeta('Proyecto no encontrado', 'El proyecto que buscas no existe o cambió de dirección. Mira todos los proyectos de Jhers Creative.');
    return;
  }

  const caso = getCaso(slug);
  const breve = caso ? null : getBreve(slug);
  const i = proyectos.indexOf(proyecto);
  const ctx = {
    proyecto,
    caso,
    breve,
    numero: i + 1,
    total: proyectos.length,
    portada: caso?.portada || getPortada(proyecto),
    anterior: proyectos[i - 1] || null,
    siguiente: proyectos[i + 1] || null,
    portadaDe: getPortada,
  };

  const partes = caso
    ? [
        R.hero(ctx),
        // El índice es sticky solo mientras duran los capítulos
        '<div class="pr-capitulos">',
        R.indice(ctx),
        R.marca(ctx),
        R.reto(ctx),
        R.solucion(ctx),
        R.galeria(ctx),
        R.resultado(ctx),
        '</div>',
        R.vecinos(ctx),
        R.lightbox(ctx),
        R.toastColor(),
      ]
    : breve
      ? [R.hero(ctx), R.breve(ctx), R.vecinos(ctx), R.toastColor()]
      : [R.hero(ctx), R.resumen(ctx), R.vecinos(ctx)];

  root.innerHTML = partes.join('');
  root.removeAttribute('aria-busy');

  setMeta(
    proyecto.nombre,
    caso?.metaDescription ||
      breve?.metaDescription ||
      `${proyecto.nombre}: ${proyecto.resumen || proyecto.categoriaLabel} (${proyecto.anio}). Proyecto de Jhers Creative.`,
  );

  if (caso) {
    cargarFuentes(caso.solucion?.fuentes);
    initIndice(root, caso.capitulos);
    initLightbox(root, caso.galeria.items);
    initPaleta(root);
  } else if (breve) {
    initPaleta(root);
  }

  // Si la URL trae un capítulo (#galeria), ir a él tras renderizar
  if (window.location.hash) {
    document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
  }
}

render();
})();
