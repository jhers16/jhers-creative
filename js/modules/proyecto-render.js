window.JC = window.JC || {};
(() => {
  'use strict';
// Plantillas del Detalle de proyecto. Cada función devuelve HTML (string)
// a partir de los datos de proyectos.js + casos.js.

/** Escapa texto para insertarlo como HTML. */
const esc = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Número con dos cifras: 4 → "04". */
const dos = (n) => String(n).padStart(2, '0');

const ICONS = 'img/icons';

/** <img> con dimensiones reales (evita saltos de diseño) y carga diferida opcional.
 *  `posicion` (opcional) = object-position del recorte (la imagen nunca se deforma, solo se recorta). */
function img(data, { cls = '', alt = data?.alt ?? '', lazy = true, sizes = '' } = {}) {
  if (!data?.src) return '';
  const pos = data.posicion ? ` style="object-position: ${esc(data.posicion)}"` : '';
  return `<img class="${cls}" src="${esc(data.src)}" alt="${esc(alt)}" width="${data.width}" height="${data.height}"${pos}${
    lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'
  }${sizes ? ` sizes="${sizes}"` : ''} />`;
}

/** Etiqueta de sección "(01) La marca" + filete. El texto es el h2 del capítulo. */
function etiqueta(id, texto, extra = '') {
  return `
    <div class="section-label">
      <div class="section-label__row">
        <h2 class="eyebrow" id="${id}-titulo">${esc(texto)}</h2>
        ${extra}
      </div>
      <div class="section-label__rule"></div>
    </div>`;
}

/** Composición "Tarjeta de regalo" (HTML real, escala con su contenedor). */
function tarjeta(item) {
  const [l1, l2] = item.frase;
  return `
    <span class="pr-tarjeta" aria-hidden="true">
      <span class="pr-tarjeta__card">
        <img src="img/proyecto/mil-deseos/destello.svg" alt="" width="30" height="30" />
        <span>${esc(l1)}<br />${esc(l2)}</span>
      </span>
    </span>`;
}

/* --------------------------------------------------------------------------
   Hero (común a todos los proyectos)
   -------------------------------------------------------------------------- */
function hero({ proyecto, caso, breve, numero, total, portada }) {
  const categoria = caso?.categoria || proyecto.categoriaLabel;
  const lede = caso?.lede || breve?.lede || proyecto.resumen || `${proyecto.categoriaLabel} · ${proyecto.anio}`;
  const meta = caso
    ? `${categoria} · ${proyecto.anio} · Lectura ${caso.lectura}`
    : `${categoria} · ${proyecto.anio}`;
  const ficha = caso?.ficha || breve?.ficha || [
    { etiqueta: 'Cliente', valor: proyecto.nombre },
    { etiqueta: 'Año', valor: String(proyecto.anio) },
    { etiqueta: 'Categoría', valor: proyecto.categoriaLabel },
  ];
  const destino = caso ? `#${caso.capitulos[0].id}` : breve ? '#marca' : '#resumen';

  return `
  <section class="pr-hero on-dark" aria-labelledby="pr-titulo">
    <div class="pr-hero__head">
      <div class="pr-hero__top">
        <nav aria-label="Migas de pan">
          <ol class="pr-breadcrumb accent-label">
            <li><a class="link-underline" href="proyectos.html">Proyectos</a></li>
            <li>${esc(categoria)}</li>
            <li class="pr-breadcrumb__actual" aria-current="page">${esc(proyecto.nombre)}</li>
          </ol>
        </nav>
        <a class="pr-volver accent-label link-underline" href="proyectos.html">
          <span aria-hidden="true">←</span> Volver<span class="pr-solo-lg"> a proyectos</span>
        </a>
      </div>

      <div class="pr-hero__titulo">
        <div class="pr-hero__nombre">
          <p class="eyebrow text-accent">${caso ? 'Caso de estudio' : 'Proyecto'} · ${dos(numero)} / ${dos(total)}</p>
          <h1 id="pr-titulo" class="pr-hero__h1">${esc(proyecto.nombre)}</h1>
        </div>
        <div class="pr-hero__intro">
          <p class="pr-hero__lede">${esc(lede)}</p>
          <p class="pr-hero__meta accent-label">${esc(meta)}</p>
        </div>
      </div>
    </div>

    ${
      portada
        ? `<div class="pr-hero__media">
      ${img({ ...portada, alt: caso?.portada?.alt || `Portada del proyecto ${proyecto.nombre}.` }, { cls: 'pr-hero__img', lazy: false })}
      <a class="pr-chip pr-hero__chip" href="${destino}">
        <span class="pr-solo-lg">Desplázate para ver el caso</span>
        <span class="pr-solo-movil">Desliza para ver el caso</span>
        <img src="${ICONS}/arrow-down-cream-light.svg" alt="" width="20" height="20" />
      </a>
    </div>`
        : ''
    }

    <dl class="pr-ficha">
      ${ficha
        .map(
          (f) => `
        <div class="pr-ficha__item">
          <dt class="eyebrow">${esc(f.etiqueta)}</dt>
          <dd>${esc(f.valor)}</dd>
        </div>`,
        )
        .join('')}
    </dl>
  </section>`;
}

/* --------------------------------------------------------------------------
   Índice de capítulos (sticky): pastillas en desktop, select en mobile
   -------------------------------------------------------------------------- */
function indice({ proyecto, caso }) {
  const caps = caso.capitulos;
  return `
  <nav class="pr-indice" aria-label="Capítulos del caso" data-indice>
    <div class="pr-indice__bar">
      <p class="pr-indice__nombre accent-label">${esc(proyecto.nombre)} · ${esc(caso.categoria)}</p>

      <ol class="pr-indice__lista">
        ${caps
          .map(
            (c, i) => `
          <li>
            <a class="pr-pill accent-label" href="#${c.id}" data-indice-link="${c.id}">
              <span class="nav-dot" aria-hidden="true"></span>
              <span>${dos(i + 1)}&nbsp;&nbsp;${esc(c.titulo)}</span>
            </a>
          </li>`,
          )
          .join('')}
      </ol>

      <div class="pr-indice__movil">
        <label class="accent-label text-muted" for="pr-capitulo">Capítulo</label>
        <span class="pr-select">
          <span class="nav-dot" aria-hidden="true"></span>
          <select id="pr-capitulo" class="accent-label" data-indice-select>
            ${caps.map((c, i) => `<option value="${c.id}">${dos(i + 1)}&nbsp;&nbsp;${esc(c.titulo)}</option>`).join('')}
          </select>
          <img src="${ICONS}/arrow-down-light.svg" alt="" width="16" height="16" />
        </span>
      </div>

      <p class="pr-indice__estado accent-label">
        <span class="pr-solo-lg">Capítulo <span data-indice-num>1</span> de ${caps.length}</span>
        <span class="pr-solo-movil"><span data-indice-num>1</span> / ${caps.length}</span>
      </p>
    </div>
    <div class="pr-indice__progreso" aria-hidden="true"><span data-indice-progreso></span></div>
  </nav>`;
}

/* --------------------------------------------------------------------------
   (01) La marca
   -------------------------------------------------------------------------- */
function marca({ caso }) {
  const m = caso.marca;
  return `
  <section class="pr-cap pr-marca" id="marca" aria-labelledby="marca-titulo">
    <div class="pr-cap__inner">
      ${etiqueta('marca', '(01) La marca')}
      <div class="pr-grid">
        <div class="pr-marca__texto">
          <p class="pr-enunciado">${esc(m.titulo)}</p>
          <p class="pr-cuerpo">${esc(m.texto)}</p>
          <dl class="pr-claves">
            ${m.claves
              .map(
                (c) => `
              <div class="pr-claves__item">
                <dt class="eyebrow text-muted">${esc(c.etiqueta)}</dt>
                <dd>${esc(c.valor)}</dd>
              </div>`,
              )
              .join('')}
          </dl>
        </div>
        <div class="pr-media pr-marca__media">${img(m.imagen, { cls: 'pr-media__img' })}</div>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   (02) El reto
   -------------------------------------------------------------------------- */
function reto({ caso }) {
  const r = caso.reto;
  return `
  <section class="pr-cap pr-reto" id="reto" aria-labelledby="reto-titulo">
    <div class="pr-cap__inner pr-reto__inner">
      <div class="pr-reto__label">
        <h2 class="eyebrow" id="reto-titulo">(02) El reto</h2>
        <p class="accent-label font-normal text-muted">02 / ${dos(caso.capitulos.length)}</p>
      </div>
      <div class="pr-reto__texto">
        <p class="pr-enunciado pr-enunciado--reto">${esc(r.titulo)}</p>
        <dl class="pr-reto__claves">
          ${r.claves
            .map(
              (c) => `
            <div class="pr-reto__clave">
              <dt class="eyebrow">${esc(c.etiqueta)}</dt>
              <dd>${esc(c.valor)}</dd>
            </div>`,
            )
            .join('')}
        </dl>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   (03) La solución: concepto, paleta (copiar HEX) y tipografía
   -------------------------------------------------------------------------- */
function solucion({ caso }) {
  const s = caso.solucion;
  return `
  <section class="pr-cap pr-solucion" id="solucion" aria-labelledby="solucion-titulo">
    <div class="pr-cap__inner">
      ${etiqueta('solucion', '(03) La solución')}

      <div class="pr-grid pr-solucion__concepto">
        <div class="pr-media pr-solucion__media">${img(s.imagen, { cls: 'pr-media__img' })}</div>
        <div class="pr-solucion__idea">
          <p class="eyebrow text-muted">${esc(s.etiqueta)}</p>
          <h3 class="pr-solucion__h3">${esc(s.titulo)}</h3>
          <p class="pr-cuerpo">${esc(s.texto)}</p>
          <blockquote class="pr-cita"><p>${esc(s.cita)}</p></blockquote>
          <dl class="pr-decisiones">
            ${s.decisiones
              .map(
                (d) => `
              <div class="pr-decisiones__item">
                <dt class="eyebrow">${esc(d.etiqueta)}</dt>
                <dd>${esc(d.valor)}</dd>
              </div>`,
              )
              .join('')}
          </dl>
        </div>
      </div>

      ${
        s.paleta?.length
          ? `<div class="pr-bloque">
        <div class="pr-bloque__head">
          <h3 class="pr-bloque__h3">Paleta de color</h3>
          <p class="pr-bloque__nota pr-solo-lg">Haz clic en un color para copiar su HEX</p>
        </div>
        ${paletaLista(s.paleta)}
        <p class="pr-bloque__nota pr-solo-movil">Desliza →&nbsp;&nbsp;·&nbsp;&nbsp;toca un color para copiar su HEX</p>
      </div>`
          : ''
      }

      ${
        s.tipografias?.length
          ? `<div class="pr-bloque">
        <div class="pr-bloque__head pr-bloque__head--base">
          <h3 class="pr-bloque__h3">Tipografía</h3>
          ${s.notaTipografia ? `<p class="pr-bloque__nota pr-solo-lg">${esc(s.notaTipografia)}</p>` : ''}
        </div>
        <ul class="pr-tipos">
          ${s.tipografias.map(tipoItem).join('')}
        </ul>
        ${s.notaTipografia ? `<p class="pr-bloque__nota pr-solo-movil">${esc(s.notaTipografia)}</p>` : ''}
      </div>`
          : ''
      }
    </div>
  </section>`;
}

/** Tarjeta de tipografía. Si la fuente no es web (`imagen`), se muestra el espécimen
 *  recortado de la lámina original de la marca en lugar de simularla con otra fuente. */
function tipoItem(t) {
  const desc = `
                <p class="pr-tipo__desc">
                  <span class="pr-solo-lg">${esc(t.descripcion)}</span>
                  <span class="pr-solo-movil">${esc(t.descripcionCorta || t.descripcion)}</span>
                </p>`;
  if (t.imagen) {
    return `
            <li class="pr-tipo pr-tipo--imagen">
              ${img(t.imagen, { cls: 'pr-tipo__img' })}
              <div class="pr-tipo__info">
                <p class="eyebrow text-muted">${esc(t.uso)}</p>
                <p class="pr-tipo__nombre">${esc(t.nombre)}</p>${desc}
              </div>
            </li>`;
  }
  return `
            <li class="pr-tipo" style="--tipo-familia: ${t.familia}; --tipo-estilo: ${t.estilo}">
              <p class="pr-tipo__aa" style="font-weight: ${t.peso}" aria-hidden="true">Aa</p>
              <div class="pr-tipo__info">
                <p class="eyebrow text-muted">${esc(t.uso)}</p>
                <p class="pr-tipo__nombre">${esc(t.nombre)}</p>
                <p class="pr-tipo__muestra pr-solo-lg" style="font-weight: ${t.muestraPeso}">${esc(t.muestra)}</p>${desc}
              </div>
            </li>`;
}

/* --------------------------------------------------------------------------
   (04) Galería: rejilla de figuras que abren el visor (lightbox)
   -------------------------------------------------------------------------- */
function galeria({ caso }) {
  const g = caso.galeria;
  const total = g.items.length;
  const visibles = g.items.map((it, i) => ({ ...it, i })).filter((it) => it.enRejilla);

  const contenido = (it) => {
    if (it.tipo === 'tarjeta') return `${tarjeta(it)}<span class="visually-hidden">${esc(it.alt)}</span>`;
    const t = it.tile;
    return img({ ...t, alt: t.alt || it.alt }, { cls: 'pr-tile__img' });
  };

  return `
  <section class="pr-cap pr-galeria on-dark" id="galeria" aria-labelledby="galeria-titulo">
    <div class="pr-galeria__inner">
      <div class="pr-galeria__head">
        ${etiqueta(
          'galeria',
          '(04) Galería',
          `<button class="pr-galeria__abrir accent-label link-underline pr-solo-lg" type="button" data-lightbox-open="0">Abrir galería completa (${total})&nbsp;&nbsp;<span aria-hidden="true">⤢</span></button>
           <p class="accent-label normal-case pr-solo-movil">${visibles.length} de ${total}</p>`,
        )}
        <div class="pr-galeria__intro">
          <p class="pr-enunciado">${esc(g.titulo)}</p>
          <p class="pr-galeria__nota pr-solo-lg">${esc(g.nota)}</p>
        </div>
      </div>

      <ul class="pr-galeria__grid" role="list">
        ${visibles
          .map(
            (it) => `
          <li class="pr-tile pr-tile--${dos(it.i + 1)}">
            <figure>
              <button class="pr-tile__btn${it.tipo === 'tarjeta' ? ' pr-tile__btn--tarjeta' : ''}" type="button" data-lightbox-open="${it.i}">
                ${contenido(it)}
                <span class="visually-hidden">— ampliar imagen ${dos(it.i + 1)} de ${dos(total)}</span>
              </button>
              <figcaption class="visually-hidden">${dos(it.i + 1)} · ${esc(it.titulo)}</figcaption>
            </figure>
          </li>`,
          )
          .join('')}
      </ul>

      <div class="pr-galeria__pie">
        <p class="pr-galeria__resumen accent-label font-normal pr-solo-lg">
          ${visibles.length} de ${total} imágenes&nbsp;&nbsp;·&nbsp;&nbsp;${total - visibles.length} más en la galería completa
        </p>
        <p class="pr-galeria__resumen pr-solo-movil">${esc(g.notaMovil)}</p>
        <button class="btn btn-outline-light pr-galeria__btn" type="button" data-lightbox-open="0">
          <span class="pr-solo-lg">Abrir galería completa</span>
          <span class="pr-solo-movil">Abrir galería completa (${total})</span>
          <img src="img/icons/arrow-right-light.svg" alt="" width="20" height="20" />
        </button>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   (05) Resultado
   -------------------------------------------------------------------------- */
function resultado({ caso }) {
  const r = caso.resultado;
  return `
  <section class="pr-cap pr-resultado" id="resultado" aria-labelledby="resultado-titulo">
    <div class="pr-cap__inner">
      ${etiqueta('resultado', '(05) Resultado')}
      <div class="pr-grid">
        <div class="pr-resultado__texto">
          <p class="pr-enunciado">${esc(r.titulo)}</p>
          <p class="pr-cuerpo">${esc(r.texto)}</p>
          <img class="pr-resultado__hoja pr-solo-lg" src="img/brand/elemento-hoja.svg" alt="" width="56" height="56" />
        </div>
        <div class="pr-entregables">
          <h3 class="eyebrow text-muted" id="entregables-titulo">Entregables</h3>
          <ol class="pr-entregables__lista" aria-labelledby="entregables-titulo">
            ${r.entregables
              .map(
                (e, i) => `
              <li><span class="pr-entregables__num accent-label font-normal" aria-hidden="true">${dos(i + 1)}</span><span>${esc(e)}</span></li>`,
              )
              .join('')}
          </ol>
        </div>
        <img class="pr-resultado__hoja pr-solo-movil" src="img/brand/elemento-hoja.svg" alt="" width="44" height="44" />
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   Caso breve (hallazgo H18): 3 capítulos con las piezas finales del proyecto.
   Reutiliza las clases del caso completo para mantener el mismo diseño.
   -------------------------------------------------------------------------- */
function paletaLista(paleta) {
  return `
        <ul class="pr-paleta" aria-label="Colores de la marca">
          ${paleta
            .map(
              (c) => `
            <li>
              <button class="pr-color" type="button" data-copiar-hex="${esc(c.hex)}">
                <span class="pr-color__muestra${c.borde ? ' pr-color__muestra--borde' : ''}" style="--muestra: ${esc(c.hex)}" aria-hidden="true"></span>
                <span class="pr-color__info">
                  <span class="pr-color__nombre">${esc(c.nombre)}</span>
                  <span class="pr-color__hex accent-label font-normal">
                    ${esc(c.hex)}
                    <img src="img/icons/copy-muted-dark.svg" alt="" width="20" height="20" />
                  </span>
                </span>
                <span class="visually-hidden">— copiar código HEX</span>
              </button>
            </li>`,
            )
            .join('')}
        </ul>`;
}

function breve({ proyecto, breve: b }) {
  const m = b.marca;
  const s = b.sistema;
  const e = b.entregables;
  const lista = (items, cls) =>
    items
      .map(
        (c) => `
              <div class="${cls}__item">
                <dt class="eyebrow${cls === 'pr-claves' ? ' text-muted' : ''}">${esc(c.etiqueta)}</dt>
                <dd>${esc(c.valor)}</dd>
              </div>`,
      )
      .join('');

  return `
  <section class="pr-cap pr-marca" id="marca" aria-labelledby="marca-titulo">
    <div class="pr-cap__inner">
      ${etiqueta('marca', '(01) La marca')}
      <div class="pr-grid">
        <div class="pr-marca__texto">
          <p class="pr-enunciado">${esc(m.titulo)}</p>
          <p class="pr-cuerpo">${esc(m.texto)}</p>
          <dl class="pr-claves">${lista(m.claves, 'pr-claves')}</dl>
        </div>
        <div class="pr-media pr-marca__media">${img(m.imagen, { cls: 'pr-media__img' }).replace(
          '<img ',
          `<img style="object-position: ${esc(m.imagen.posicion || '50% 50%')}" `,
        )}</div>
      </div>
    </div>
  </section>

  <section class="pr-cap pr-solucion pr-breve__sistema" id="sistema" aria-labelledby="sistema-titulo">
    <div class="pr-cap__inner">
      ${etiqueta('sistema', '(02) Sistema visual')}
      <div class="pr-grid">
        <div class="pr-breve__idea">
          <p class="eyebrow text-muted">${esc(s.etiqueta)}</p>
          <h3 class="pr-solucion__h3">${esc(s.titulo)}</h3>
          <p class="pr-cuerpo">${esc(s.texto)}</p>
        </div>
        <dl class="pr-decisiones pr-breve__decisiones">${lista(s.decisiones, 'pr-decisiones')}</dl>
      </div>
      <div class="pr-bloque">
        <div class="pr-bloque__head">
          <h3 class="pr-bloque__h3">Paleta de color</h3>
          <p class="pr-bloque__nota pr-solo-lg">Haz clic en un color para copiar su HEX</p>
        </div>
        ${paletaLista(s.paleta)}
        <p class="pr-bloque__nota pr-solo-movil">Toca un color para copiar su HEX</p>
      </div>
    </div>
  </section>

  <section class="pr-cap pr-resultado" id="entregables" aria-labelledby="entregables-cap-titulo">
    <div class="pr-cap__inner">
      ${etiqueta('entregables-cap', '(03) Entregables')}
      <div class="pr-grid">
        <div class="pr-resultado__texto">
          <p class="pr-enunciado">${esc(e.titulo)}</p>
          <div class="pr-breve__acciones">
            <a class="btn btn-lg btn-inverse" href="contacto.html">
              Cuéntanos tu proyecto
              <img src="img/icons/arrow-right-light.svg" alt="" width="20" height="20" />
            </a>
            <a class="btn btn-lg btn-outline-dark" href="proyectos.html">
              Ver todos los proyectos
              <img src="img/icons/arrow-right-dark.svg" alt="" width="20" height="20" />
            </a>
          </div>
        </div>
        <div class="pr-entregables">
          <h3 class="eyebrow text-muted" id="entregables-titulo">Entregables · ${esc(proyecto.nombre)}</h3>
          <ol class="pr-entregables__lista" aria-labelledby="entregables-titulo">
            ${e.lista
              .map(
                (x, i) => `
              <li><span class="pr-entregables__num accent-label font-normal" aria-hidden="true">${dos(i + 1)}</span><span>${esc(x)}</span></li>`,
              )
              .join('')}
          </ol>
        </div>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   Versión resumida (proyectos sin caso completo)
   -------------------------------------------------------------------------- */
function resumen({ proyecto }) {
  return `
  <section class="pr-cap pr-resumen" id="resumen" aria-labelledby="resumen-titulo">
    <div class="pr-cap__inner">
      <div class="section-label">
        <div class="section-label__row"><h2 class="eyebrow" id="resumen-titulo">Caso en preparación</h2></div>
        <div class="section-label__rule"></div>
      </div>
      <div class="pr-grid">
        <p class="pr-enunciado pr-resumen__texto">
          Estamos preparando el caso de estudio completo de ${esc(proyecto.nombre)}. Mientras tanto, explora otros proyectos del estudio.
        </p>
        <div class="pr-resumen__accion">
          <a class="btn btn-lg btn-inverse" href="proyectos.html">
            Ver todos los proyectos
            <img src="img/icons/arrow-right-light.svg" alt="" width="20" height="20" />
          </a>
        </div>
      </div>
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   Proyecto anterior / siguiente (orden del array `proyectos`)
   -------------------------------------------------------------------------- */
function tarjetaVecino(p, direccion, portada) {
  const texto = direccion === 'anterior' ? '←&nbsp;&nbsp;Proyecto anterior' : 'Proyecto siguiente&nbsp;&nbsp;→';
  const media = portada
    ? img({ ...portada, alt: '' }, { cls: 'pr-vecino__img' })
    : `<span class="pr-vecino__placeholder" aria-hidden="true"><img src="img/brand/elemento-hoja.svg" alt="" width="56" height="56" /></span>`;
  return `
    <a class="pr-vecino" href="${p.url}" rel="${direccion === 'anterior' ? 'prev' : 'next'}">
      ${media}
      <span class="pr-chip pr-vecino__dir">${texto}</span>
      <span class="pr-vecino__ficha">
        <span class="pr-vecino__texto">
          <span class="pr-vecino__nombre">${esc(p.nombre)}</span>
          <span class="pr-vecino__resumen">${esc(p.resumen || p.categoriaLabel)}</span>
        </span>
        <span class="pr-vecino__icono" aria-hidden="true">
          <img src="img/icons/arrow-up-right-dark.svg" alt="" width="20" height="20" />
        </span>
      </span>
    </a>`;
}

function vecinos({ anterior, siguiente, numero, total, portadaDe }) {
  return `
  <nav class="pr-sigue on-dark" aria-labelledby="sigue-titulo">
    <div class="pr-sigue__head">
      <h2 class="eyebrow" id="sigue-titulo">Sigue explorando</h2>
      <p class="pr-sigue__num">Caso ${dos(numero)} de ${dos(total)}</p>
    </div>
    <ul class="pr-sigue__lista" role="list">
      ${anterior ? `<li>${tarjetaVecino(anterior, 'anterior', portadaDe(anterior))}</li>` : ''}
      ${siguiente ? `<li>${tarjetaVecino(siguiente, 'siguiente', portadaDe(siguiente))}</li>` : ''}
    </ul>
    <div class="pr-sigue__pie">
      <a class="btn btn-lg btn-feature pr-sigue__todos" href="proyectos.html">
        Ver todos los proyectos
        <img src="img/icons/arrow-right-dark.svg" alt="" width="20" height="20" />
      </a>
    </div>
  </nav>`;
}

/* --------------------------------------------------------------------------
   Proyecto no encontrado
   -------------------------------------------------------------------------- */
function noEncontrado(slug) {
  return `
  <section class="pr-hero pr-error on-dark" aria-labelledby="pr-titulo">
    <div class="pr-hero__head">
      <div class="pr-hero__top">
        <nav aria-label="Migas de pan">
          <ol class="pr-breadcrumb accent-label">
            <li><a class="link-underline" href="proyectos.html">Proyectos</a></li>
            <li aria-current="page">No encontrado</li>
          </ol>
        </nav>
      </div>
      <div class="pr-error__body">
        <p class="eyebrow text-accent">Error 404 · Proyecto</p>
        <h1 id="pr-titulo" class="pr-error__h1">Proyecto no encontrado</h1>
        <p class="pr-hero__lede">
          ${
            slug
              ? `No encontramos ningún proyecto con la dirección «${esc(slug)}». Puede que haya cambiado de nombre o que el enlace esté incompleto.`
              : 'El enlace no indica qué proyecto mostrar.'
          }
          Te invitamos a ver todos nuestros proyectos.
        </p>
        <a class="btn btn-lg btn-feature" href="proyectos.html">
          Ver todos los proyectos
          <img src="img/icons/arrow-right-dark.svg" alt="" width="20" height="20" />
        </a>
      </div>
      <img class="pr-error__hoja" src="img/brand/elemento-hoja.svg" alt="" width="56" height="56" />
    </div>
  </section>`;
}

/* --------------------------------------------------------------------------
   Visor de galería (lightbox) — se rellena desde proyecto-lightbox.js
   -------------------------------------------------------------------------- */
function lightbox({ proyecto, caso }) {
  const items = caso.galeria.items;
  return `
  <dialog class="pr-lightbox on-dark" aria-labelledby="lb-titulo" aria-describedby="lb-ayuda" data-lightbox>
    <div class="pr-lightbox__top">
      <p class="pr-lightbox__contador">
        <span class="pr-lightbox__num accent-label" data-lb-contador>01 / ${dos(items.length)}</span>
        <span class="pr-lightbox__sep" aria-hidden="true"></span>
        <span class="pr-lightbox__nombre" id="lb-titulo">${esc(proyecto.nombre)} — Galería</span>
      </p>
      <button class="pr-lightbox__cerrar" type="button" data-lb-cerrar>
        Cerrar
        <kbd class="pr-solo-lg">Esc</kbd>
        <img class="rotate-45" src="img/icons/plus-light.svg" alt="" width="24" height="24" />
      </button>
    </div>

    <figure class="pr-lightbox__figura" data-lb-stage>
      <div class="pr-lightbox__marco" data-lb-marco></div>
      <figcaption class="pr-lightbox__caption" aria-live="polite">
        <span class="pr-lightbox__ctitulo" data-lb-titulo></span>
        <span class="pr-lightbox__cdesc" data-lb-desc></span>
      </figcaption>
    </figure>
    <button class="pr-lightbox__nav pr-lightbox__nav--prev" type="button" aria-label="Imagen anterior" data-lb-prev>
      <img class="rotate-180" src="img/icons/arrow-right-light.svg" alt="" width="24" height="24" />
    </button>
    <button class="pr-lightbox__nav pr-lightbox__nav--next" type="button" aria-label="Imagen siguiente" data-lb-next>
      <img src="img/icons/arrow-right-light.svg" alt="" width="24" height="24" />
    </button>
    <p class="pr-lightbox__hint" id="lb-ayuda">← → navegar&nbsp;&nbsp;·&nbsp;&nbsp;Esc cerrar&nbsp;&nbsp;·&nbsp;&nbsp;el foco queda dentro del diálogo</p>
    <p class="pr-lightbox__hint-movil" aria-hidden="true">Desliza o usa las flechas</p>
    <ul class="pr-lightbox__thumbs" role="list">
        ${items
          .map(
            (it, i) => `
          <li>
            <button class="pr-thumb" type="button" data-lb-ir="${i}" aria-label="Ver imagen ${dos(i + 1)}: ${esc(it.titulo)}">
              ${
                it.tipo === 'tarjeta'
                  ? `<span class="pr-thumb__tarjeta">${tarjeta(it)}</span>`
                  : `<img src="${esc((it.tile || it.amplia).src)}" alt="" width="88" height="56" loading="lazy" />`
              }
            </button>
          </li>`,
          )
          .join('')}
    </ul>
  </dialog>`;
}

/* --------------------------------------------------------------------------
   Toast "Color copiado"
   -------------------------------------------------------------------------- */
function toastColor() {
  return `
  <div class="pr-toast" role="status" aria-live="polite" data-toast-color>
    <span class="pr-toast__icono" aria-hidden="true"><img src="img/icons/check-dark.svg" alt="" width="16" height="16" /></span>
    <span class="pr-toast__texto">
      <span class="pr-toast__titulo" data-toast-titulo></span>
      <span class="pr-toast__sub">El código HEX ya está en tu portapapeles</span>
    </span>
  </div>`;
}

  Object.assign(window.JC, { esc, dos, img, tarjeta, hero, indice, marca, reto, solucion, galeria, resultado, breve, resumen, vecinos, noEncontrado, lightbox, toastColor });
})();
