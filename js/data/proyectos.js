window.JC = window.JC || {};
(() => {
  'use strict';
// Fuente única de los proyectos del estudio.
// La usan: Inicio (destacados), Proyectos (rejilla, lista y filtros) y Detalle (proyecto.html?p=slug).
// `categoria` es la clave del filtro (y del parámetro ?categoria= de la URL);
// `categoriaLabel` es el texto visible y `categoriaCorta` la versión breve para tarjetas pequeñas.
// `portada` + `ancho`/`alto` describen la imagen de portada (tamaño real, evita saltos de diseño).
// El orden del arreglo es el orden de publicación: más recientes primero.

const CATEGORIAS = {
  branding: 'Branding e identidad',
  editorial: 'Diseño gráfico y editorial',
  digital: 'Diseño digital',
  packaging: 'Packaging',
};

const CATEGORIAS_CORTAS = {
  branding: 'Branding',
  editorial: 'Editorial',
  digital: 'Digital',
  packaging: 'Packaging',
};

const IMG = 'img/proyectos';

const proyectos = [
  {
    slug: 'selected-works', nombre: 'Selected Works', categoria: 'editorial', anio: 2026,
    resumen: 'Piezas impresas y digitales',
    portada: `${IMG}/selected-works.jpg`, ancho: 1800, alto: 1012,
    alt: 'Vallas publicitarias nocturnas con las piezas de Selected Works: print & digital design',
  },
  {
    slug: 'pekeko-kids', nombre: 'Pekeko Kids', categoria: 'branding', anio: 2024,
    resumen: 'Identidad visual · moda infantil',
    portada: `${IMG}/pekeko-kids.jpg`, ancho: 1400, alto: 933,
    alt: 'Etiqueta celeste de Pekeko Kids sobre papel con patrón de coronas y nubes',
  },
  {
    slug: 'margie', nombre: 'Margie', categoria: 'branding', anio: 2024,
    resumen: 'Identidad · cases para iPhone',
    portada: `${IMG}/margie.jpg`, ancho: 1800, alto: 852,
    alt: 'Monograma rosa de Margie sobre fondo durazno',
  },
  {
    slug: 'mil-deseos', nombre: 'Mil deseos', categoria: 'branding', anio: 2024,
    resumen: 'Identidad visual · joyería',
    portada: `${IMG}/mil-deseos.jpg`, ancho: 1800, alto: 1050,
    alt: 'Logotipo de la joyería Mil deseos entre piedras y conchas sobre fondo rosa',
  },
  {
    slug: 'union-norte', nombre: 'Union Norte', categoria: 'branding', anio: 2024,
    resumen: 'Rediseño de identidad',
    portada: `${IMG}/union-norte.jpg`, ancho: 1800, alto: 1079,
    alt: 'Logotipo rediseñado de Union Norte en marrón y verde sobre fondo crema',
  },
  {
    slug: 'union-norte-panaderia', nombre: 'Union Norte Panadería', categoria: 'branding', anio: 2024,
    resumen: 'Rediseño de identidad · panadería',
    portada: `${IMG}/union-norte-panaderia.jpg`, ancho: 1800, alto: 1192,
    alt: 'Isotipo de Union Norte Panadería sobre un campo de trigo dorado',
  },
  {
    slug: 'just-4u', nombre: 'Just 4U', categoria: 'packaging', anio: 2024,
    resumen: 'Identidad y packaging · ropa interior',
    portada: `${IMG}/just-4u.jpg`, ancho: 1800, alto: 1125,
    alt: 'Cajas de cartón kraft apiladas con el logotipo de Just 4U',
  },
  {
    slug: 'ar-store', nombre: 'AR Store', categoria: 'branding', anio: 2024,
    resumen: 'Identidad visual',
    portada: `${IMG}/ar-store.jpg`, ancho: 1800, alto: 1350,
    alt: 'Letrero luminoso colgante con el logotipo azul de AR Store',
  },
  {
    slug: 'muppet', nombre: 'Muppet', categoria: 'branding', anio: 2024,
    resumen: 'Identidad · ropa de segunda mano',
    portada: `${IMG}/muppet.jpg`, ancho: 1800, alto: 1408,
    alt: 'Bolsa de tela verde con la mascota palta de Muppet en un campo de maíz',
  },
  {
    slug: 'hecho-en-cochabamba', nombre: 'Hecho en Cochabamba', categoria: 'editorial', anio: 2024,
    resumen: 'Producto y merchandising',
    portada: `${IMG}/hecho-en-cochabamba.jpg`, ancho: 1800, alto: 1198,
    alt: 'Taza enlozada con el sello de Hecho en Cochabamba sobre la arena',
  },
].map((p) => ({
  ...p,
  categoriaLabel: CATEGORIAS[p.categoria],
  categoriaCorta: CATEGORIAS_CORTAS[p.categoria],
  url: `proyecto.html?p=${p.slug}`,
}));

const getProyecto = (slug) => proyectos.find((p) => p.slug === slug);

  Object.assign(window.JC, { CATEGORIAS, CATEGORIAS_CORTAS, proyectos, getProyecto });
})();
