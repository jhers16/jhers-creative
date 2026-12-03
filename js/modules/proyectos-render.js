window.JC = window.JC || {};
(() => {
  'use strict';
// Plantillas de la página Proyectos: tarjetas de la rejilla, dato intercalado,
// filas de la vista Lista y sugerencias del estado vacío.
// Son funciones puras (dato → HTML), así el mismo código genera el marcado
// inicial de proyectos.html (respaldo sin JavaScript) y los renders dinámicos.

const ICONS = 'img/icons';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const pad2 = (n) => String(n).padStart(2, '0');

/* --------------------------------------------------------------------------
   Distribución de la rejilla
   Desktop (12 columnas): "Todos" sigue la composición editorial del prototipo;
   un filtro reparte en parejas de mitades y un sobrante va a ancho completo.
   Mobile (2 columnas): "l" = ancho completo, "s" = media columna.
   -------------------------------------------------------------------------- */
const DESKTOP_TODOS = [
  { h: 720, cols: [8, 4] },
  { h: 560, cols: [4, 8] },
  { h: 460, cols: [4, 4, 4], size: 'm' },
  { h: 640, cols: [8, 'dato'] },
  { h: 600, cols: [6, 6] },
];

function pairs(items, { first = 'pair' } = {}) {
  // Parejas de mitades; un elemento suelto ocupa el ancho completo.
  const out = [];
  let i = 0;
  if (first === 'single' && items.length) out.push({ p: items[i++], solo: true });
  for (; i < items.length; i += 2) {
    if (items[i + 1]) out.push({ p: items[i] }, { p: items[i + 1] });
    else out.push({ p: items[i], solo: true });
  }
  return out;
}

function layoutGrid(items, { mode = 'desktop', todos = false } = {}) {
  if (mode === 'desktop') {
    if (!todos) {
      return pairs(items).map(({ p, solo }) =>
        solo ? { p, span: 12, h: 640, size: 'l' } : { p, span: 6, h: 560, size: 'l' });
    }
    const out = [];
    const queue = [...items];
    for (const row of DESKTOP_TODOS) {
      for (const col of row.cols) {
        if (col === 'dato') out.push({ dato: true, span: 4, h: row.h });
        else if (queue.length) out.push({ p: queue.shift(), span: col, h: row.h, size: row.size || 'l' });
      }
    }
    pairs(queue).forEach(({ p, solo }) =>
      out.push(solo ? { p, span: 12, h: 640, size: 'l' } : { p, span: 6, h: 560, size: 'l' }));
    return out;
  }

  // Mobile
  if (!todos) {
    return pairs(items, { first: 'single' }).map(({ p, solo }) => ({ p, size: solo ? 'l' : 's' }));
  }
  // "Todos": las piezas grandes de desktop siguen grandes; las pequeñas se emparejan
  // y una pequeña sin pareja al final pasa a ancho completo. El dato va tras el 4.º proyecto.
  const desktop = layoutGrid(items, { mode: 'desktop', todos: true }).filter((e) => !e.dato);
  const out = [];
  let buffer = null;
  let count = 0;
  const push = (entry) => {
    out.push(entry);
    count += 1;
    if (count === 4) out.push({ dato: true });
  };
  for (const e of desktop) {
    if (e.span >= 8) push({ p: e.p, size: 'l' });
    else if (buffer) { push({ p: buffer, size: 's' }); push({ p: e.p, size: 's' }); buffer = null; }
    else buffer = e.p;
  }
  if (buffer) push({ p: buffer, size: 'l' });
  return out;
}

/* --------------------------------------------------------------------------
   Piezas
   -------------------------------------------------------------------------- */
function cardHTML(p, { size = 'l', eager = false } = {}) {
  const meta = size === 's' ? `${p.categoriaCorta} · ${p.anio}` : `${p.categoriaLabel} · ${p.anio}`;
  const img = `<img class="proy-card__img" src="${esc(p.portada)}" alt="${esc(p.alt)}" width="${p.ancho}" height="${p.alto}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  return `<article class="proy-card" data-size="${size}">
  ${img}
  <div class="proy-card__ficha">
    <div class="proy-card__text">
      <h3 class="proy-card__name"><a class="proy-card__link" href="${esc(p.url)}">${esc(p.nombre)}</a></h3>
      <p class="proy-card__meta">${esc(meta)}</p>
    </div>
    <span class="proy-card__btn" aria-hidden="true"><img src="${ICONS}/external-dark.svg" alt="" width="20" height="20" /></span>
  </div>
</article>`;
}

function datoHTML() {
  return `<aside class="proy-dato" aria-labelledby="proy-dato-num">
  <div class="proy-dato__top">
    <p class="eyebrow">Sobre el estudio</p>
    <img class="proy-dato__img" src="img/proyectos/elemento-eslabon-navy.svg" alt="" width="123" height="79" />
  </div>
  <div class="proy-dato__body">
    <p class="proy-dato__num" id="proy-dato-num">4</p>
    <p class="proy-dato__text">países con marcas que ya confiaron en nosotros: Perú, Bolivia, Colombia y EE. UU.</p>
    <p class="proy-dato__cta"><a class="proy-dato__link" href="nosotros.html">Conoce el estudio →</a></p>
  </div>
</aside>`;
}

function gridHTML(items, opts = {}) {
  const { animate = false } = opts;
  return layoutGrid(items, opts)
    .map((e, i) => {
      const style = [
        e.span ? `--span:${e.span}` : '',
        e.h ? `--h:${e.h}` : '',
        animate ? `--i:${i}` : '',
      ].filter(Boolean).join(';');
      const attrs = `class="proy-grid__item${e.dato ? ' proy-grid__item--dato' : ''}${animate ? ' is-entering' : ''}"`
        + (e.size ? ` data-m="${e.size === 's' ? 's' : 'l'}"` : '')
        + (style ? ` style="${style}"` : '');
      return `<li ${attrs}>${e.dato ? datoHTML() : cardHTML(e.p, { size: e.size, eager: i < 2 })}</li>`;
    })
    .join('\n');
}

function listHTML(items, { animate = false } = {}) {
  return items
    .map((p, i) => `<li class="proy-row${animate ? ' is-entering' : ''}"${animate ? ` style="--i:${i}"` : ''} data-portada="${esc(p.portada)}">
  <article class="proy-row__inner">
    <div class="proy-row__main">
      <span class="proy-row__num" aria-hidden="true">${pad2(i + 1)}</span>
      <h3 class="proy-row__name"><a class="proy-row__link" href="${esc(p.url)}">${esc(p.nombre)}</a></h3>
    </div>
    <p class="proy-row__cat"><span class="visually-hidden">Categoría: </span>${esc(p.categoriaLabel)}</p>
    <p class="proy-row__tipo"><span class="visually-hidden">Tipo de proyecto: </span>${esc(p.resumen)}</p>
    <p class="proy-row__anio"><span class="visually-hidden">Año: </span><time datetime="${p.anio}">${p.anio}</time></p>
    <span class="proy-row__arrow" aria-hidden="true"></span>
  </article>
</li>`)
    .join('\n');
}

function suggestionsHTML(items) {
  return items
    .map((p) => `<li class="proy-grid__item" style="--span:4;--h:440">${cardHTML(p, { size: 'm' })}</li>`)
    .join('\n');
}

  Object.assign(window.JC, { pad2, layoutGrid, cardHTML, datoHTML, gridHTML, listHTML, suggestionsHTML });
})();
