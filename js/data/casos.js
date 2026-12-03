window.JC = window.JC || {};
(() => {
  'use strict';
// Contenido de los casos de estudio (página Detalle: /proyecto?p=slug).
// La lista, el orden y los datos básicos (nombre, categoría, año) viven en proyectos.js;
// aquí solo está el contenido largo de cada caso, indexado por slug.
// Un proyecto sin entrada en `casos` se muestra con una versión resumida (título, categoría, año y portada).

const IMG = 'img/proyecto/mil-deseos';

const casos = {
  'mil-deseos': {
    categoria: 'Identidad visual',
    lectura: '4 min',
    lede: 'Identidad visual para una joyería que convierte los momentos importantes en recuerdos eternos.',
    metaDescription:
      'Mil deseos: identidad visual para una joyería que convierte los momentos importantes en recuerdos eternos. Caso de estudio de Jhers Creative.',
    portada: {
      src: `${IMG}/portada.jpg`,
      width: 2400,
      height: 1400,
      alt: 'Logotipo de Mil deseos sobre una composición rosa empolvado con piedras, coral y anillos de plata.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Mil deseos · Joyería' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Estrategia de marca, logotipo, paleta, tipografía y aplicaciones' },
    ],

    // Capítulos del índice (el orden define la numeración 01–05)
    capitulos: [
      { id: 'marca', titulo: 'La marca' },
      { id: 'reto', titulo: 'El reto' },
      { id: 'solucion', titulo: 'La solución' },
      { id: 'galeria', titulo: 'Galería' },
      { id: 'resultado', titulo: 'Resultado' },
    ],

    marca: {
      titulo:
        'Mil deseos es una joyería que acompaña los momentos que importan: un regalo, una promesa, un recuerdo que se queda para siempre.',
      texto:
        'Sus piezas son delicadas, minimalistas y pensadas para regalar. La marca necesitaba una identidad que se sintiera igual: suave, cálida y fácil de recordar.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Joyería y accesorios' },
        { etiqueta: 'Tono', valor: 'Delicado y cercano' },
        { etiqueta: 'Uso', valor: 'Redes, empaques y tienda' },
      ],
      imagen: {
        src: `${IMG}/marca-anillo.jpg`,
        width: 600,
        height: 740,
        alt: 'Anillo de plata de Mil deseos apoyado sobre un fondo rosa empolvado.',
      },
    },

    reto: {
      titulo:
        'La marca necesitaba una imagen a la altura de sus piezas. Su comunicación no transmitía el valor emocional de regalar una joya y se perdía entre tiendas que se ven todas iguales.',
      claves: [
        { etiqueta: 'Problema', valor: 'Una imagen genérica que no comunicaba delicadeza ni el valor de regalar.' },
        { etiqueta: 'Objetivo', valor: 'Una identidad reconocible, cálida y elegante, lista para redes y empaques.' },
        { etiqueta: 'Público', valor: 'Personas que buscan un detalle especial para celebrar un momento importante.' },
      ],
    },

    solucion: {
      imagen: {
        src: `${IMG}/solucion-logo.jpg`,
        width: 1200,
        height: 1010,
        alt: 'Logotipo de Mil deseos con su «M» caligráfica y destellos, sobre piedras y coral en tonos rosados.',
      },
      etiqueta: 'Idea central',
      titulo: '«Momentos eternos»: una marca que se siente como abrir un regalo.',
      texto:
        'Partimos de su frase, «Donde los momentos se vuelven eternos», y la llevamos a la forma: un logotipo serif de alto contraste, una «M» de trazo caligráfico y pequeños destellos que evocan un deseo pedido.',
      cita: '“Cada pieza de la marca tenía que sentirse tan especial como recibir una joya.”',
      decisiones: [
        { etiqueta: 'Logotipo', valor: 'Serif de alto contraste + «M» caligráfica' },
        { etiqueta: 'Acento gráfico', valor: 'Destellos de cuatro puntas' },
        { etiqueta: 'Color', valor: 'Rosa empolvado, malva y perla' },
      ],
      paleta: [
        { nombre: 'Rosa empolvado', hex: '#B58F83' },
        { nombre: 'Malva', hex: '#7B615A' },
        { nombre: 'Arena rosada', hex: '#D9C2B8' },
        { nombre: 'Perla', hex: '#F5EEE9', borde: true },
      ],
      tipografias: [
        {
          uso: 'Titulares',
          nombre: 'Serif de alto contraste',
          familia: "'Bodoni Moda', 'Bodoni 72', Didot, serif",
          estilo: 'italic',
          peso: 500,
          muestra: 'Donde los momentos se vuelven eternos',
          muestraPeso: 400,
          descripcion: 'Logotipo, titulares y frases de regalo.',
          descripcionCorta: 'Logotipo y titulares',
        },
        {
          uso: 'Textos',
          nombre: 'Sans geométrica ligera',
          familia: 'var(--font-display)',
          estilo: 'normal',
          peso: 400,
          muestra: 'Piezas delicadas, pensadas para regalar.',
          muestraPeso: 400,
          descripcion: 'Descripciones, precios y textos de redes.',
          descripcionCorta: 'Descripciones y redes',
        },
      ],
      // Hoja de estilos extra para las fuentes de referencia (se carga solo en este caso)
      fuentes: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@1,400;1,500&display=swap',
    },

    galeria: {
      titulo: 'Una identidad que se ve tan delicada como se siente.',
      nota: 'Toca o haz clic en cualquier imagen para verla en grande.',
      notaMovil: 'Toca una imagen para verla en grande · desliza ← → entre imágenes',
      // `enRejilla`: aparece en la rejilla de la página (las demás solo en la galería completa).
      // `tile` = recorte para la rejilla · `amplia` = imagen del visor.
      // `tipo: 'tarjeta'` = composición hecha con HTML/CSS (texto real, no imagen).
      items: [
        {
          titulo: 'Logotipo sobre composición de producto',
          descripcion: 'La «M» caligráfica y los destellos sobre el rosa empolvado de la marca.',
          alt: 'Logotipo de Mil deseos con su «M» caligráfica sobre piedras, coral y anillos en tono rosa empolvado.',
          tile: { src: `${IMG}/galeria-01.jpg`, width: 720, height: 554, alt: 'Detalle de la «M» caligráfica del logotipo de Mil deseos.' },
          amplia: { src: `${IMG}/portada.jpg`, width: 2400, height: 1400 },
          enRejilla: true,
        },
        {
          titulo: 'Destello — acento gráfico',
          descripcion: 'El destello de cuatro puntas acompaña al logotipo y marca los momentos especiales.',
          alt: 'Tres destellos de cuatro puntas en rosa empolvado sobre fondo perla.',
          tile: { src: `${IMG}/galeria-02-destello.svg`, width: 468, height: 354 },
          amplia: { src: `${IMG}/galeria-02-destello.svg`, width: 468, height: 354 },
          enRejilla: true,
        },
        {
          titulo: 'Patrón de destellos',
          descripcion: 'El destello repetido forma un patrón suave para papelería y empaques.',
          alt: 'Patrón de destellos color perla repetidos sobre fondo rosa empolvado.',
          tile: { src: `${IMG}/galeria-03-patron.svg`, width: 468, height: 354 },
          amplia: { src: `${IMG}/galeria-03-patron.svg`, width: 468, height: 354 },
          enRejilla: true,
        },
        {
          titulo: 'Textura y producto — coral y anillo',
          descripcion: 'Texturas naturales que refuerzan el valor artesanal de cada pieza.',
          alt: 'Anillo de plata apoyado sobre un coral blanco.',
          tile: { src: `${IMG}/galeria-04.jpg`, width: 1248, height: 564 },
          amplia: { src: `${IMG}/galeria-04-amplia.jpg`, width: 996, height: 560 },
          enRejilla: true,
        },
        {
          titulo: 'Tarjeta de regalo',
          descripcion: 'Tarjeta para acompañar cada joya con un mensaje personal.',
          alt: 'Tarjeta de regalo color perla con un destello y la frase «Donde los momentos se vuelven eternos», sobre fondo malva.',
          tipo: 'tarjeta',
          frase: ['Donde los momentos', 'se vuelven eternos'],
          enRejilla: true,
        },
        {
          titulo: 'Anillo sobre piedra',
          descripcion: 'Fotografía de producto con luz suave y fondos minerales.',
          alt: 'Anillo de plata sobre una superficie rosada con luz suave.',
          tile: { src: `${IMG}/galeria-06.jpg`, width: 624, height: 462 },
          amplia: { src: `${IMG}/galeria-06-amplia.jpg`, width: 797, height: 448 },
          enRejilla: true,
        },
        {
          titulo: 'Anillo — detalle',
          descripcion: 'Detalle del acabado: la joya es protagonista.',
          alt: 'Primer plano de un anillo de plata con acabado ondulado.',
          amplia: { src: `${IMG}/galeria-07.jpg`, width: 648, height: 364 },
        },
        {
          titulo: 'Piedra y hoja',
          descripcion: 'Composición con elementos naturales de la línea editorial de la marca.',
          alt: 'Piedra blanca veteada y hoja seca junto al logotipo de Mil deseos.',
          amplia: { src: `${IMG}/galeria-08.jpg`, width: 1370, height: 770 },
        },
      ],
    },

    resultado: {
      titulo: 'Una marca lista para crecer: coherente en redes, en empaques y en cada detalle que acompaña a una joya.',
      texto:
        'Mil deseos pasó de una imagen genérica a una identidad propia y reconocible, con un sistema sencillo de aplicar en el día a día.',
      entregables: [
        'Logotipo y versiones',
        'Paleta de color',
        'Tipografía y jerarquías',
        'Destellos y patrón gráfico',
        'Aplicaciones para redes y empaques',
      ],
    },
  },
};

/* ==========================================================================
   Casos de las demás marcas (mismo formato que Mil deseos).
   Imágenes: láminas finales publicadas en behance.net/jhers_creative, exportadas
   a 1400 px de ancho (`NN.jpg`, visor) y 960 px (`NN-sm.jpg`, rejilla). Solo se
   recortan con object-fit/object-position: nunca se deforman.
   Textos: descripciones de cada proyecto en Behance y textos de sus láminas.
   Paletas: HEX/RGB de la lámina de color de cada marca (verificados en píxeles).
   Tipografías: solo las que nombra la guía de marca; como no son fuentes web,
   se muestra el espécimen recortado de la lámina original.
   ========================================================================== */

// Alto (px) de cada lámina exportada a 1400 px de ancho
const ALTO = {
  'pekeko-kids': { '01': 1272, '02': 747, '03': 1204, '05': 749, '06': 1400, '07': 1222, '08': 595, '09': 933, 10: 933, 11: 1255, 12: 1050 },
  margie: { '01': 877, '02': 663, '03': 949, '04': 510, '05': 672, '06': 743, '07': 972, '08': 1097, '09': 1156, 10: 955 },
  muppet: { '01': 760, '02': 438, '03': 1267, '04': 932, '05': 932, '06': 860, '07': 933, '08': 933, '09': 2061, 10: 2100 },
  'just-4u': { '01': 829, '02': 834, '03': 1165, '05': 915, '06': 573, '07': 875, '08': 1050, '09': 933 },
  'union-norte': {
    '01': 840, '02': 734, '03': 678, '04': 840, '05': 787, '06': 893, '07': 637,
    '08': 637, '09': 700, 10: 700, 11: 429, 12: 947, 13: 951, 14: 1135,
  },
  'union-norte-panaderia': { '01': 928, '02': 818, '03': 702, '04': 588, '05': 581, '06': 677, '07': 1098, '08': 948, '09': 1848, 10: 1141 },
  'ar-store': { '01': 789, '02': 698, '03': 1069, '04': 1025, '05': 810, '06': 1071, '07': 1750, '08': 934, '09': 1050, 10: 1050, 11: 1050 },
  'hecho-en-cochabamba': {
    '01': 731, '03': 889, '05': 944, '08': 700, '09': 700, 12: 700, 13: 933, 14: 933,
    15: 932, 16: 933, 17: 1867, 18: 946, 19: 996, 20: 933, 21: 767, 22: 988, 23: 1008,
  },
  'selected-works': { '01': 788, '02': 788, '03': 1467, '04': 871, '05': 766, '06': 678, '07': 893, '08': 2634, '09': 538 },
};

/** Lámina a 1400 px (visor, imágenes de capítulo y fila panorámica de la rejilla). */
const lamina = (slug, n, extra = {}) => ({ src: `img/proyecto/${slug}/${n}.jpg`, width: 1400, height: ALTO[slug][n], ...extra });
/** Versión reducida (960 px) para la rejilla y las miniaturas del visor. */
const reducida = (slug, n, extra = {}) => ({
  src: `img/proyecto/${slug}/${n}-sm.jpg`,
  width: 960,
  height: Math.round((ALTO[slug][n] * 960) / 1400),
  ...extra,
});

/** Ítem de galería. `rejilla`: aparece en la página; `grande`: fila panorámica (usa la lámina completa);
 *  `posicion`: object-position del recorte en la rejilla;
 *  `recorte`: [ancho, alto] de un recorte propio de la lámina (`NN-recorte.jpg`) para la rejilla. */
function foto(slug, n, titulo, descripcion, alt, { rejilla = false, grande = false, posicion, recorte } = {}) {
  const tile = recorte
    ? { src: `img/proyecto/${slug}/${n}-recorte.jpg`, width: recorte[0], height: recorte[1] }
    : (grande ? lamina : reducida)(slug, n, posicion ? { posicion } : {});
  return {
    titulo,
    descripcion,
    alt,
    tile,
    amplia: lamina(slug, n),
    ...(rejilla ? { enRejilla: true } : {}),
  };
}

/** Tipografía con espécimen recortado de la lámina original de la marca. */
const especimen = (slug, n, width, height, uso, nombre, descripcion, descripcionCorta) => ({
  uso,
  nombre,
  descripcion,
  descripcionCorta,
  imagen: {
    src: `img/proyecto/${slug}/tipo-${n}.jpg`,
    width,
    height,
    alt: `Espécimen de ${nombre} tomado de la guía de marca: alfabeto en mayúsculas, minúsculas y números.`,
  },
});

const CAPITULOS = [
  { id: 'marca', titulo: 'La marca' },
  { id: 'reto', titulo: 'El reto' },
  { id: 'solucion', titulo: 'La solución' },
  { id: 'galeria', titulo: 'Galería' },
  { id: 'resultado', titulo: 'Resultado' },
];

const GALERIA_NOTA = 'Toca o haz clic en cualquier imagen para verla en grande.';
const GALERIA_NOTA_MOVIL = 'Toca una imagen para verla en grande · desliza ← → entre imágenes';
const NOTA_TIPOS = 'Especímenes tomados de la guía de marca original.';

Object.assign(casos, {
  /* ------------------------------------------------------------------------ */
  'selected-works': {
    categoria: 'Diseño gráfico',
    lectura: '3 min',
    lede: 'Una selección de piezas impresas y digitales para distintas marcas: redes sociales, materiales impresos y piezas promocionales.',
    metaDescription:
      'Selected Works: selección de piezas impresas y digitales para Alianza Capital, Refugio, UDI y más. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/selected-works.jpg',
      width: 1800,
      height: 1012,
      alt: 'Vallas publicitarias nocturnas con las piezas de Selected Works: print & digital design.',
    },
    ficha: [
      { etiqueta: 'Clientes', valor: 'Alianza Capital, Refugio, UDI e Iglesia del Nazareno' },
      { etiqueta: 'Año', valor: '2026' },
      { etiqueta: 'Categoría', valor: 'Diseño gráfico y editorial' },
      { etiqueta: 'Servicios', valor: 'Vallas, banners, redes sociales y portada editorial' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo:
        'Selected Works reúne soluciones de diseño visual desarrolladas para distintas marcas y contextos, en formatos digitales e impresos.',
      texto:
        'Cada pieza responde a un mismo enfoque —claridad, estructura y comunicación efectiva— y se adapta a las necesidades de cada proyecto sin perder un lenguaje visual sólido.',
      claves: [
        { etiqueta: 'Formatos', valor: 'Impreso y digital' },
        { etiqueta: 'Enfoque', valor: 'Claridad y estructura' },
        { etiqueta: 'Piezas', valor: 'Vallas, banners, redes y libro' },
      ],
      imagen: {
        src: 'img/proyecto/selected-works/05-recorte.jpg',
        width: 600,
        height: 766,
        alt: 'Afiche de Refugio con la palabra JUNIO en letras doradas, fechas y sede en Cochabamba – Villa Tunari, sobre una pared de ladrillo.',
      },
    },
    reto: {
      titulo:
        'Cada marca tenía un mensaje distinto, pero todas necesitaban lo mismo: comunicarlo con claridad y de forma consistente en cada formato.',
      claves: [
        { etiqueta: 'Problema', valor: 'Mensajes y públicos distintos, en formatos muy diferentes entre sí.' },
        { etiqueta: 'Objetivo', valor: 'Piezas claras y consistentes, fáciles de leer tanto impresas como en pantalla.' },
        { etiqueta: 'Público', valor: 'Las audiencias de cada marca: clientes, jóvenes y estudiantes.' },
      ],
    },
    solucion: {
      imagen: lamina('selected-works', '03', {
        posicion: '50% 0%',
        alt: 'Valla publicitaria de Alianza Capital con la frase «Haz que tu dinero trabaje por ti» bajo un cielo azul.',
      }),
      etiqueta: 'Enfoque',
      titulo: 'Claridad, consistencia y una comunicación visual fuerte en cada formato.',
      texto:
        'Para Alianza Capital (Colombia) se crearon banners impresos y digitales que acompañan sus campañas promocionales. Para un congreso nacional de jóvenes en Bolivia, un banner promocional; para Refugio, publicaciones con tipografía fuerte y composiciones limpias; para UDI (Bolivia), propuestas para redes con un enfoque moderno, y para la Iglesia del Nazareno, la portada de una guía de discipulado.',
      cita: '“Cada pieza refleja un mismo enfoque: claridad, estructura y comunicación efectiva.”',
      decisiones: [
        { etiqueta: 'Jerarquía', valor: 'El mensaje principal, primero' },
        { etiqueta: 'Tipografía', valor: 'Titulares grandes y contrastados' },
        { etiqueta: 'Formatos', valor: 'Vallas, banners, redes y libro' },
      ],
    },
    galeria: {
      titulo: 'Piezas para marcas distintas, con un mismo cuidado por la claridad.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('selected-works', '03', 'Alianza Capital — vallas y banners', 'Piezas impresas para las campañas promocionales de Alianza Capital (Colombia).',
          'Vallas y tótems publicitarios de Alianza Capital con mensajes de ahorro e inversión.', { rejilla: true, posicion: '50% 0%' }),
        foto('selected-works', '05', 'Congreso nacional de jóvenes — banner', 'Banner promocional que comunica las fechas y la sede del evento de forma clara.',
          'Afiche con la palabra JUNIO en letras doradas y las fechas 20, 21 y 22 en Cochabamba – Villa Tunari.', { rejilla: true, recorte: [600, 766] }),
        foto('selected-works', '06', 'HDG — portada de libro', 'Portada de una guía de discipulado de la Iglesia del Nazareno.',
          'Libro con la portada HDG en tonos dorados apoyado sobre un mueble blanco.', { rejilla: true, recorte: [620, 678] }),
        foto('selected-works', '01', 'Print & digital design', 'La colección presentada en vallas nocturnas.',
          'Dos vallas iluminadas de noche con los textos Selected Works, Print & Digital Design y Visual Design Collection.', { rejilla: true, grande: true }),
        foto('selected-works', '07', 'Refugio — publicaciones para redes', 'Composiciones limpias y tipografía fuerte para una presencia digital consistente.',
          'Tres publicaciones de Refugio con las palabras Restauración, Comunidad y Gracia sobre fotografías oscuras.', { rejilla: true }),
        foto('selected-works', '04', 'Alianza Capital — app y valla digital', 'Pantalla de bienvenida de la app y valla con la tasa de rendimiento.',
          'Celular con la pantalla de bienvenida de la app y una valla azul con la tasa de 13,5 % E.A.', { rejilla: true }),
        foto('selected-works', '08', 'UDI — propuestas para redes', 'Banners e historias para el taller «Dibujar no lo es todo» de UDI (Bolivia).',
          'Banners e historias en violeta y naranja con los textos Bienvenidos, Diseño gráfico y Dibujar no lo es todo.'),
        foto('selected-works', '02', 'Presentación de la colección', 'Redes sociales, materiales impresos y piezas promocionales para distintas marcas.',
          'Texto de presentación de la colección sobre fondo azul noche.'),
        foto('selected-works', '09', 'Cierre de la colección', 'Un enfoque constante: claridad, estructura y comunicación efectiva.',
          'Texto de cierre de la colección sobre fondo azul noche con el isotipo de Jhers Creative.'),
      ],
    },
    resultado: {
      titulo: 'Una colección que muestra cómo un mismo enfoque se adapta a marcas, públicos y formatos distintos.',
      texto:
        'Del banner de una campaña financiera a las redes de un evento juvenil o la portada de un libro, cada pieza prioriza la claridad del mensaje y mantiene un lenguaje visual sólido.',
      entregables: [
        'Vallas y banners promocionales — Alianza Capital',
        'Banner promocional para un congreso nacional de jóvenes',
        'Publicaciones para redes — Refugio',
        'Propuestas para redes — UDI',
        'Portada de libro — HDG, Iglesia del Nazareno',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  'pekeko-kids': {
    categoria: 'Identidad visual',
    lectura: '3 min',
    lede: 'Identidad visual para una marca de moda infantil cómoda, divertida y llena de color.',
    metaDescription:
      'Pekeko Kids: identidad visual para una marca de moda infantil cómoda, divertida y llena de color. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/pekeko-kids.jpg',
      width: 1400,
      height: 933,
      alt: 'Etiqueta celeste de Pekeko Kids sobre papel de envoltura con el patrón de coronas, nubes y flores de la marca.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Pekeko Kids · Moda infantil' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Logotipo, símbolo, paleta, tipografía, elementos gráficos y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'Pekeko Kids apuesta por la moda infantil cómoda, divertida y llena de color: ropa pensada para las aventuras de todos los días.',
      texto:
        'Cada prenda está diseñada con amor para acompañar a los más pequeños. La identidad tenía que reflejar la alegría y la creatividad que hacen de la infancia una etapa mágica.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Moda infantil' },
        { etiqueta: 'Tono', valor: 'Tierno y juguetón' },
        { etiqueta: 'Uso', valor: 'Prendas, etiquetas y empaques' },
      ],
      imagen: lamina('pekeko-kids', 11, {
        alt: 'Camiseta de bebé color crema con los íconos de Pekeko Kids y su etiqueta verde, sobre fondo azul.',
      }),
    },
    reto: {
      titulo:
        'La marca necesitaba una imagen tan alegre como su ropa: cercana para los niños, confiable para los padres y fácil de llevar a cada prenda.',
      claves: [
        { etiqueta: 'Problema', valor: 'Una marca nueva, sin un sistema visual que la distinguiera en la moda infantil.' },
        { etiqueta: 'Objetivo', valor: 'Una identidad cálida y juguetona para etiquetas, papel de envoltura y redes.' },
        { etiqueta: 'Público', valor: 'Familias que buscan ropa cómoda, divertida y con estilo para los más pequeños.' },
      ],
    },
    solucion: {
      imagen: lamina('pekeko-kids', '01', {
        alt: 'Logotipo de Pekeko Kids con su pececito dibujado a mano sobre olas azules y verdes, y la frase «Pequeños estilos, grandes sonrisas».',
      }),
      etiqueta: 'Idea central',
      titulo: '«Pequeños estilos, grandes sonrisas»: un mundo dibujado a mano, como los garabatos de un niño.',
      texto:
        'El logotipo usa letras redondas y gruesas, y lo acompaña un pececito de trazo suelto que también funciona solo como símbolo. Cinco elementos dibujados a mano —una nube, una corona, una flor, una planta y una forma libre— representan la suavidad, la aventura, la diversión, la creatividad y la comodidad.',
      cita: '“Una marca que se siente como un juego, pero que también transmite el cuidado con que se hace cada prenda.”',
      decisiones: [
        { etiqueta: 'Logotipo', valor: 'Letras redondas + pececito a mano' },
        { etiqueta: 'Elementos', valor: 'Cinco íconos con significado propio' },
        { etiqueta: 'Color', valor: 'Pasteles: azul, salvia, rosa y crema' },
      ],
      paleta: [
        { nombre: 'Verde hoja', hex: '#647D5D' },
        { nombre: 'Azul grisáceo', hex: '#879BB7' },
        { nombre: 'Celeste', hex: '#C5D7F1' },
        { nombre: 'Salvia', hex: '#BFCDBA' },
        { nombre: 'Crema', hex: '#F4EBE1', borde: true },
        { nombre: 'Rosa', hex: '#FFC5D2' },
      ],
      tipografias: [
        especimen('pekeko-kids', 1, 700, 749, 'Principal', 'FatFrank Heavy', 'Gruesa y redondeada: logotipo, titulares y textos destacados.', 'Titulares'),
        especimen('pekeko-kids', 2, 700, 749, 'Secundaria', 'Hoss Round', 'Redondeada y legible: textos de apoyo y etiquetas.', 'Textos de apoyo'),
      ],
      notaTipografia: NOTA_TIPOS,
    },
    galeria: {
      titulo: 'Una identidad que se siente como un juego, de la etiqueta al papel de regalo.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('pekeko-kids', '06', 'Logotipo y símbolo en la paleta', 'El logotipo y el pececito funcionan sobre cada color de la marca.',
          'Cuadrícula con el pececito y el logotipo de Pekeko Kids sobre fondos verde, crema, celeste, rosa, salvia y azul.', { rejilla: true }),
        foto('pekeko-kids', '02', 'Pececito — símbolo', 'Un trazo suelto y amable que se reconoce incluso en tamaños pequeños.',
          'Pececito de Pekeko Kids dibujado en verde sobre fondo crema.', { rejilla: true }),
        foto('pekeko-kids', '09', 'Stickers', 'El símbolo aplicado en stickers circulares.',
          'Dos stickers circulares, uno rosa y otro azul, con el pececito de Pekeko Kids.', { rejilla: true }),
        foto('pekeko-kids', 10, 'Papel de envoltura y etiqueta', 'El patrón de íconos viste el papel de regalo y la etiqueta.',
          'Etiqueta azul de Pekeko Kids sobre papel de envoltura crema con coronas, nubes, flores y plantas.', { rejilla: true, grande: true }),
        foto('pekeko-kids', 12, 'Tarjetas de presentación', 'Logotipo en verde y símbolo en azul grisáceo.',
          'Tarjetas de presentación verdes con el logotipo de Pekeko Kids y reversos azules con el pececito.', { rejilla: true }),
        foto('pekeko-kids', 11, 'Camiseta con etiqueta', 'Los íconos de la marca estampados en una prenda.',
          'Camiseta de bebé crema con íconos azules y verdes y una etiqueta verde de Pekeko Kids.', { rejilla: true }),
        foto('pekeko-kids', '01', 'Logotipo y frase de marca', '«Pequeños estilos, grandes sonrisas».',
          'Logotipo de Pekeko Kids sobre un paisaje de olas con la frase «Pequeños estilos, grandes sonrisas».'),
        foto('pekeko-kids', '03', 'Paleta de color', 'Seis tonos pastel con sus valores RGB y HEX.',
          'Paleta de Pekeko Kids: verde hoja, azul grisáceo, celeste, salvia, crema y rosa.'),
        foto('pekeko-kids', '05', 'Tipografías', 'FatFrank Heavy como principal y Hoss Round como secundaria.',
          'Especímenes de las tipografías FatFrank Heavy y Hoss Round sobre celeste y azul grisáceo.'),
        foto('pekeko-kids', '07', 'Patrón de íconos', 'Los íconos se repiten en un patrón para empaques y prendas.',
          'Logotipos de Pekeko Kids en salvia, celeste y rosa sobre un patrón de íconos en celeste.'),
        foto('pekeko-kids', '08', 'Elementos gráficos', 'Suavidad, aventura, diversión, creatividad y comodidad.',
          'Cinco íconos dibujados a mano: nube, corona, flor, planta y forma libre, con su significado.'),
      ],
    },
    resultado: {
      titulo: 'Una marca lista para acompañar cada prenda, desde la etiqueta hasta el papel de regalo.',
      texto:
        'Pekeko Kids tiene un sistema sencillo y flexible: el logotipo, el pececito y los cinco íconos se combinan con la paleta pastel en etiquetas, empaques y redes sin perder la ternura de la marca.',
      entregables: [
        'Logotipo y símbolo (pececito)',
        'Paleta de color',
        'Tipografías',
        'Cinco elementos gráficos y patrón',
        'Stickers, papel de envoltura, etiquetas y tarjetas',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  margie: {
    categoria: 'Identidad visual',
    lectura: '3 min',
    lede: 'Identidad visual para una tienda de cases para iPhone que une protección, feminidad y estilo.',
    metaDescription:
      'Margie: logotipo, monograma e identidad visual para una tienda de cases para iPhone. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/margie.jpg',
      width: 1800,
      height: 852,
      alt: 'Monograma «Mg» de Margie en coral sobre fondo durazno.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Margie · Cases para iPhone' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Logotipo, monograma, paleta y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'Margie es una tienda especializada en cases para iPhone: diseños innovadores y de alta calidad que protegen sin sacrificar el estilo.',
      texto:
        'Sus productos combinan funcionalidad y moda. La marca necesitaba una identidad que contara las dos cosas a la vez: que cuida lo que llevas y que se ve bien haciéndolo.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Cases para iPhone' },
        { etiqueta: 'Tono', valor: 'Cálido y femenino' },
        { etiqueta: 'Uso', valor: 'Producto, empaques y redes' },
      ],
      imagen: lamina('margie', 10, {
        alt: 'Dos cases de cuero para iPhone flotando: uno vino con el logotipo Margie y otro durazno con el monograma «Mg».',
      }),
    },
    reto: {
      titulo:
        'En un mercado lleno de cases genéricos, Margie necesitaba una marca personal y reconocible que transmitiera protección sin perder la feminidad.',
      claves: [
        { etiqueta: 'Problema', valor: 'Productos con estilo, pero sin una marca propia que los distinguiera.' },
        { etiqueta: 'Objetivo', valor: 'Una identidad cálida y memorable para el producto, los empaques y las redes.' },
        { etiqueta: 'Público', valor: 'Personas que quieren proteger su iPhone sin renunciar al estilo.' },
      ],
    },
    solucion: {
      imagen: lamina('margie', '02', {
        alt: 'Monograma «Mg» de Margie en coral sobre fondo crema, con un escudo y un corazón dentro de la «g».',
      }),
      etiqueta: 'Idea central',
      titulo: 'Protección + feminidad: un escudo con corazón, escrito de un solo trazo.',
      texto:
        'La idea nace de sumar dos símbolos: el escudo, que habla de protección, y el corazón, que habla de feminidad. Juntos forman el pequeño escudo que corona la «i» del logotipo. El nombre se escribe con un trazo caligráfico continuo y de él nace el monograma «Mg», pensado para el reverso de un case o una foto de perfil.',
      cita: '“Una firma que protege: la marca tenía que sentirse tan personal como el teléfono que cuida.”',
      decisiones: [
        { etiqueta: 'Logotipo', valor: 'Caligráfico de trazo continuo' },
        { etiqueta: 'Símbolo', valor: 'Escudo con corazón' },
        { etiqueta: 'Monograma', valor: '«Mg» para el producto' },
      ],
      paleta: [
        { nombre: 'Crema', hex: '#FCE5C5', borde: true },
        { nombre: 'Durazno', hex: '#F3BA97' },
        { nombre: 'Coral', hex: '#ED8980' },
        { nombre: 'Rosa coral', hex: '#DC7174' },
        { nombre: 'Frambuesa', hex: '#C85A6D' },
        { nombre: 'Malva', hex: '#9B3E5E' },
        { nombre: 'Vino', hex: '#70274A' },
      ],
    },
    galeria: {
      titulo: 'Una firma que vive sobre el producto, los empaques y cada detalle.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('margie', '09', 'Stickers en sobre', 'El monograma en stickers de toda la paleta.',
          'Sobre translúcido rosa con stickers circulares del monograma «Mg» en durazno, coral, crema y vino.', { rejilla: true }),
        foto('margie', '02', 'Monograma «Mg»', 'De un solo trazo, con el escudo y el corazón dentro de la «g».',
          'Monograma «Mg» de Margie en coral sobre fondo crema.', { rejilla: true }),
        foto('margie', '07', 'Tarjeta de presentación', 'El logotipo sobre el monograma en gran formato.',
          'Tarjeta coral con el logotipo Margie apoyada sobre piedras grises.', { rejilla: true }),
        foto('margie', '05', 'Construcción del monograma', 'La «M» y la «g» con escudo se unen en un solo trazo.',
          'Esquema «M + g → Mg» en crema sobre fondo malva.', { rejilla: true, grande: true }),
        foto('margie', '08', 'Bolsas de compra', 'El monograma en gran formato como patrón.',
          'Dos bolsas de compra, una vino y otra durazno, con el monograma «Mg» en gran tamaño.', { rejilla: true }),
        foto('margie', 10, 'Cases para iPhone', 'La marca sobre el producto.',
          'Cases de cuero vino y durazno con el logotipo y el monograma de Margie.', { rejilla: true }),
        foto('margie', '01', 'Logotipo', 'Trazo caligráfico continuo con el escudo sobre la «i».',
          'Logotipo Margie en crema sobre fondo vino.'),
        foto('margie', '03', 'Paleta de color', 'Siete tonos, del crema al vino.',
          'Paleta de Margie: crema, durazno, coral, rosa coral, frambuesa, malva y vino, con sus valores RGB y HEX.'),
        foto('margie', '04', 'Concepto', 'Protección + feminidad = un escudo con corazón.',
          'Esquema escudo + corazón = escudo con corazón, con las palabras Protección y Feminidad.'),
        foto('margie', '06', 'Versiones en la paleta', 'Logotipo y monograma sobre los tonos de la marca.',
          'Cuadrícula con el logotipo Margie y el monograma «Mg» sobre fondos frambuesa, coral, crema, malva y durazno.'),
      ],
    },
    resultado: {
      titulo: 'Un monograma simple y reconocible, pensado para un objeto que se lleva todos los días.',
      texto:
        'Margie tiene un logotipo, un monograma y una paleta cálida de siete tonos que funcionan juntos o por separado: del reverso de un case a las bolsas, los stickers y las tarjetas.',
      entregables: [
        'Logotipo caligráfico',
        'Monograma «Mg» y símbolo de escudo con corazón',
        'Paleta de color',
        'Versiones de color',
        'Tarjetas, bolsas, stickers y cases',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  'union-norte': {
    categoria: 'Rediseño de identidad',
    lectura: '3 min',
    lede: 'Rediseño completo de la identidad visual de un supermercado, para reflejar mejor su misión, sus valores y sus características.',
    metaDescription:
      'Union Norte: rediseño completo de la identidad visual de un supermercado. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/union-norte.jpg',
      width: 1800,
      height: 1079,
      alt: 'Logotipo rediseñado de Union Norte en caramelo y verde sobre fondo crema.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Union Norte · Supermercado' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Rediseño de identidad' },
      { etiqueta: 'Servicios', valor: 'Isotipo, logotipo, paleta, tipografía y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'Union Norte es un supermercado, y su identidad tenía que reflejar mejor su misión, sus valores y sus características.',
      texto:
        'Hicimos un rediseño completo de su identidad visual, construido sobre tres valores que definen a la marca: unidad, cuidado y practicidad.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Supermercado' },
        { etiqueta: 'Tono', valor: 'Cercano y práctico' },
        { etiqueta: 'Uso', valor: 'Fachada, papelería y bolsas' },
      ],
      imagen: lamina('union-norte', 12, {
        alt: 'Fachada de un edificio con el logotipo de Union Norte y su isotipo en la pared.',
      }),
    },
    reto: {
      titulo:
        'La imagen anterior no reflejaba la misión, los valores ni las características de la marca. El rediseño tenía que lograrlo sin perder cercanía.',
      claves: [
        { etiqueta: 'Problema', valor: 'Una identidad que no transmitía lo que la marca es hoy.' },
        { etiqueta: 'Objetivo', valor: 'Una imagen sólida y práctica, fácil de aplicar en fachada, papelería y redes.' },
        { etiqueta: 'Público', valor: 'Los clientes que hacen sus compras en Union Norte.' },
      ],
    },
    solucion: {
      imagen: lamina('union-norte', '07', {
        alt: 'Logotipo de Union Norte en dorado y crema con su isotipo caramelo, sobre fondo verde bosque.',
      }),
      etiqueta: 'Idea central',
      titulo: 'Unidad, cuidado y practicidad: una marca hecha de piezas que encajan.',
      texto:
        'El isotipo se construye sobre una retícula con dos piezas que se unen en diagonal, como partes que encajan. En el logotipo, las «N» invertidas le dan un carácter propio y un pequeño triángulo dentro de la «O» de NORTE funciona como una brújula. La paleta toma tonos de campo y de cosecha.',
      cita: '“Tres valores en una sola forma: unidad, cuidado y practicidad.”',
      decisiones: [
        { etiqueta: 'Isotipo', valor: 'Dos piezas sobre una retícula' },
        { etiqueta: 'Logotipo', valor: '«N» invertidas + brújula en la «O»' },
        { etiqueta: 'Color', valor: 'Verdes de campo y tonos de cosecha' },
      ],
      paleta: [
        { nombre: 'Verde bosque', hex: '#283618' },
        { nombre: 'Verde oliva', hex: '#606C37' },
        { nombre: 'Crema', hex: '#FEFAE1', borde: true },
        { nombre: 'Dorado', hex: '#E9B85B' },
        { nombre: 'Almendra', hex: '#DDA15F' },
        { nombre: 'Caramelo', hex: '#BC6C26' },
      ],
      tipografias: [
        especimen('union-norte', 1, 700, 787, 'Principal', 'AT Pinko', 'Geométrica y robusta: titulares y señalética.', 'Titulares'),
        especimen('union-norte', 2, 700, 787, 'Secundaria', 'Hind', 'Neutra y legible: textos y datos de contacto.', 'Textos'),
      ],
      notaTipografia: NOTA_TIPOS,
    },
    galeria: {
      titulo: 'Un sistema sólido que se aplica igual de bien en una fachada que en una tarjeta.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('union-norte', 13, 'Bolsa de tela', 'Logotipo a dos colores sobre tela cruda.',
          'Bolsa de tela cruda con el logotipo de Union Norte sobre una superficie verde.', { rejilla: true }),
        foto('union-norte', '02', 'Isotipo', 'Dos piezas que encajan en diagonal.',
          'Isotipo de Union Norte en almendra sobre fondo caramelo.', { rejilla: true }),
        foto('union-norte', 14, 'Tarjetas de presentación', 'Frente crema y reverso verde oliva.',
          'Tarjetas de presentación de Union Norte apoyadas sobre un bloque de concreto.', { rejilla: true }),
        foto('union-norte', '01', 'Logotipo', 'Las «N» invertidas y la brújula dentro de la «O».',
          'Logotipo de Union Norte en caramelo y verde bosque sobre fondo crema.', { rejilla: true, grande: true }),
        foto('union-norte', '06', 'Paleta de color', 'Seis colores con sus valores RGB y HEX.',
          'Paleta de Union Norte: verde bosque, verde oliva, crema, dorado, almendra y caramelo.', { rejilla: true }),
        foto('union-norte', 12, 'Fachada', 'La marca a escala arquitectónica.',
          'Fachada de un edificio con el logotipo y el isotipo de Union Norte.', { rejilla: true }),
        foto('union-norte', '03', 'Construcción del isotipo', 'Retícula, ángulos y radios del símbolo.',
          'Isotipo de Union Norte en gris sobre una retícula de construcción.'),
        foto('union-norte', '04', 'Valores de la marca', 'Unidad, cuidado y practicidad.',
          'Tres círculos entrelazados con las palabras Unidad, Cuidado y Practicidad.'),
        foto('union-norte', '05', 'Tipografías', 'AT Pinko como principal y Hind como secundaria.',
          'Especímenes de las tipografías AT Pinko y Hind sobre verde oliva y verde bosque.'),
        foto('union-norte', '07', 'Logotipo sobre verde bosque', 'Versión en dorado y crema.',
          'Logotipo de Union Norte en dorado y crema sobre verde bosque.'),
        foto('union-norte', '08', 'Logotipo sobre caramelo', 'Versión en verde bosque y dorado.',
          'Logotipo de Union Norte en verde bosque y dorado sobre caramelo.'),
        foto('union-norte', '09', 'Versiones sobre crema y almendra', 'El logotipo mantiene su lectura en fondos claros.',
          'Logotipo de Union Norte sobre fondos crema y almendra.'),
        foto('union-norte', 10, 'Versiones sobre oliva y dorado', 'Combinaciones de la paleta para fondos de color.',
          'Logotipo de Union Norte sobre fondos verde oliva y dorado.'),
        foto('union-norte', 11, 'Íconos de aplicación', 'El isotipo como ícono para redes y aplicaciones.',
          'Tres íconos redondeados con el isotipo de Union Norte en caramelo, verde oliva y almendra.'),
      ],
    },
    resultado: {
      titulo: 'Una identidad renovada que refleja la misión, los valores y el carácter de Union Norte.',
      texto:
        'El rediseño deja un sistema completo y flexible —isotipo, logotipo, seis colores y dos tipografías— que se combina en fachada, papelería, bolsas y redes. Sobre esa misma base se construyó la marca de su panadería.',
      entregables: [
        'Isotipo y logotipo rediseñados',
        'Paleta de color',
        'Tipografías',
        'Versiones de color e íconos',
        'Fachada, tarjetas y bolsa de tela',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  'union-norte-panaderia': {
    categoria: 'Rediseño de identidad',
    lectura: '3 min',
    lede: 'Rediseño de la identidad visual de Union Norte Panadería: la misma familia de marca, con el calor del pan recién hecho.',
    metaDescription:
      'Union Norte Panadería: rediseño de identidad visual para la panadería de Union Norte. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/union-norte-panaderia.jpg',
      width: 1800,
      height: 1192,
      alt: 'Isotipo de Union Norte Panadería sobre un campo de trigo dorado.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Union Norte · Panadería' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Rediseño de identidad' },
      { etiqueta: 'Servicios', valor: 'Logotipo, isotipo, patrón ilustrado y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'Union Norte Panadería es la panadería de Union Norte, y su identidad tenía que sentirse como pan recién hecho sin dejar de ser Union Norte.',
      texto:
        'Partimos del rediseño de la marca madre y lo llevamos al mundo del pan: el trigo, la harina y los tonos tostados de la masa.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Panadería' },
        { etiqueta: 'Tono', valor: 'Cálido y artesanal' },
        { etiqueta: 'Uso', valor: 'Letrero, empaques y vasos' },
      ],
      imagen: lamina('union-norte-panaderia', '09', {
        alt: 'Bolsas de tela con el logotipo de Union Norte Panadería colgadas junto a estantes con panes y galletas.',
      }),
    },
    reto: {
      titulo: 'La panadería necesitaba una marca propia, reconocible a primera vista, que se sintiera parte de la familia Union Norte.',
      claves: [
        { etiqueta: 'Problema', valor: 'Una identidad que no se diferenciaba como panadería.' },
        { etiqueta: 'Objetivo', valor: 'Una extensión de marca cálida y coherente con el sistema de Union Norte.' },
        { etiqueta: 'Público', valor: 'Clientes que buscan pan del día y productos de panadería.' },
      ],
    },
    solucion: {
      imagen: lamina('union-norte-panaderia', '02', {
        alt: 'Logotipo de Union Norte Panadería con espigas de trigo en el isotipo y junto a la palabra UNION, sobre fondo crema.',
      }),
      etiqueta: 'Idea central',
      titulo: 'La misma marca, con espigas de trigo.',
      texto:
        'Al isotipo y al logotipo de Union Norte se suman espigas de trigo que brotan de sus formas, y un patrón de panes, croissants y espigas dibujados a mano sobre verde oliva. La paleta es la de la marca madre, con más protagonismo para el caramelo y el almendra de la masa horneada.',
      cita: '“Parte de la misma familia, con el calor de una panadería.”',
      decisiones: [
        { etiqueta: 'Símbolo', valor: 'Isotipo con espigas de trigo' },
        { etiqueta: 'Patrón', valor: 'Panes y trigo dibujados a mano' },
        { etiqueta: 'Color', valor: 'Paleta de Union Norte' },
      ],
      paleta: [
        { nombre: 'Verde oliva', hex: '#606C37' },
        { nombre: 'Caramelo', hex: '#BC6C26' },
        { nombre: 'Almendra', hex: '#DDA15F' },
        { nombre: 'Dorado', hex: '#E9B85B' },
        { nombre: 'Crema', hex: '#FEFAE1', borde: true },
      ],
    },
    galeria: {
      titulo: 'Una panadería con identidad propia, del letrero al vaso para llevar.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('union-norte-panaderia', '07', 'Letrero', 'Letrero colgante de madera con el logotipo y la palabra Panadería.',
          'Letrero colgante de madera con el logotipo de Union Norte Panadería en una fachada de piedra.', { rejilla: true }),
        foto('union-norte-panaderia', '08', 'Cajas kraft', 'Logotipo e isotipo en crema sobre cartón.',
          'Dos cajas de cartón kraft con el logotipo y el isotipo de Union Norte Panadería sobre fondo verde.', { rejilla: true }),
        foto('union-norte-panaderia', 10, 'Vaso para llevar', 'La marca a todo color en un vaso blanco.',
          'Vaso blanco para llevar con tapa caramelo y el logotipo de Union Norte Panadería junto a una laptop.', { rejilla: true }),
        foto('union-norte-panaderia', '06', 'Patrón ilustrado', 'Panes, croissants y espigas dibujados a mano sobre verde oliva.',
          'Patrón de panes, croissants, pretzels y espigas en crema sobre fondo verde oliva.', { rejilla: true, grande: true }),
        foto('union-norte-panaderia', '01', 'Isotipo sobre trigo', 'El símbolo con espigas en su entorno natural.',
          'Isotipo de Union Norte Panadería en crema sobre un campo de trigo.', { rejilla: true }),
        foto('union-norte-panaderia', '09', 'Bolsas de tela', 'La marca en el punto de venta.',
          'Bolsas de tela con el logotipo de Union Norte Panadería junto a estantes con productos.', { rejilla: true }),
        foto('union-norte-panaderia', '02', 'Logotipo', 'Espigas de trigo en el isotipo y junto al nombre.',
          'Logotipo de Union Norte Panadería en caramelo, almendra y verde oliva sobre fondo crema.'),
        foto('union-norte-panaderia', '03', 'Fotografía de producto', 'Panes artesanales en tonos cálidos.',
          'Tres fotografías de panes artesanales en tonos dorados.'),
        foto('union-norte-panaderia', '04', 'Logotipo en almendra', 'Versión monocromática sobre crema.',
          'Fotografía de panes junto al logotipo de Union Norte Panadería en almendra sobre crema.'),
        foto('union-norte-panaderia', '05', 'Logotipo en verde oliva', 'Versión monocromática junto a fotografía de producto.',
          'Logotipo de Union Norte Panadería en verde oliva junto a una fotografía de pan rebanado.'),
      ],
    },
    resultado: {
      titulo: 'Una panadería con identidad propia que, a primera vista, sigue siendo parte de Union Norte.',
      texto:
        'La extensión de marca suma espigas, un patrón ilustrado y aplicaciones pensadas para el día a día de una panadería: letrero, cajas, bolsas y vasos para llevar.',
      entregables: [
        'Logotipo e isotipo con espigas',
        'Patrón ilustrado de panadería',
        'Paleta de color',
        'Letrero y vaso para llevar',
        'Cajas kraft y bolsas de tela',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  'just-4u': {
    categoria: 'Identidad y packaging',
    lectura: '3 min',
    lede: 'Identidad visual y packaging para una marca de ropa interior que fusiona comodidad, elegancia y confianza.',
    metaDescription:
      'Just 4U: identidad visual y packaging para una marca de ropa interior. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/just-4u.jpg',
      width: 1800,
      height: 1125,
      alt: 'Cajas de cartón apiladas con el logotipo de Just 4U.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Just 4U · Ropa interior' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad y packaging' },
      { etiqueta: 'Servicios', valor: 'Logotipo, monograma, paleta, tipografía y packaging' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'Just 4U es una marca de ropa interior que ofrece prendas que fusionan comodidad, elegancia y confianza.',
      texto:
        'Sus prendas están pensadas para sentirse bien y verse bien. La identidad tenía que transmitir esa misma calma: cálida, sobria y cercana.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Ropa interior' },
        { etiqueta: 'Tono', valor: 'Elegante y cálido' },
        { etiqueta: 'Uso', valor: 'Packaging, tarjetas y redes' },
      ],
      imagen: lamina('just-4u', '09', {
        alt: 'Bolsa de tela color arena con el monograma «4U» de Just 4U, sobre un fondo marrón con sombras de hojas.',
      }),
    },
    reto: {
      titulo:
        'Una prenda íntima se elige por cómo te hace sentir. La marca necesitaba comunicar comodidad y elegancia desde el primer contacto: la caja.',
      claves: [
        { etiqueta: 'Problema', valor: 'Una marca nueva, sin una identidad que transmitiera su calidad.' },
        { etiqueta: 'Objetivo', valor: 'Una imagen elegante y cálida que funcione en el packaging y en redes.' },
        { etiqueta: 'Público', valor: 'Personas que buscan ropa interior cómoda, elegante y que les dé confianza.' },
      ],
    },
    solucion: {
      imagen: lamina('just-4u', '02', {
        alt: 'Monograma «4U» de Just 4U en crema sobre una fotografía cálida de una mesa con libros, una taza y flores.',
      }),
      etiqueta: 'Idea central',
      titulo: '«Comodidad que te define»: una marca suave como la tela que viste.',
      texto:
        'El logotipo combina una serif de alto contraste con un «4U» que se entrelaza en una sola pieza y funciona solo como monograma en cajas y bolsas. La paleta recorre los tonos de la piel y la tela, del marfil al chocolate, y un trazo doble y curvo acompaña a la marca como acento gráfico.',
      cita: '“Comodidad que te define.”',
      decisiones: [
        { etiqueta: 'Logotipo', valor: 'Serif de alto contraste' },
        { etiqueta: 'Monograma', valor: '«4U» entrelazado' },
        { etiqueta: 'Color', valor: 'Nudes y marrones cálidos' },
      ],
      paleta: [
        { nombre: 'Marfil', hex: '#EDE0D4', borde: true },
        { nombre: 'Arena', hex: '#E6CCB2' },
        { nombre: 'Caramelo claro', hex: '#DDB892' },
        { nombre: 'Camel', hex: '#B08968' },
        { nombre: 'Canela', hex: '#9C6644' },
        { nombre: 'Chocolate', hex: '#7F5539' },
      ],
      tipografias: [
        especimen('just-4u', 1, 700, 573, 'Principal', 'Astrid', 'Serif elegante: logotipo y titulares.', 'Logotipo y titulares'),
        especimen('just-4u', 2, 700, 573, 'Secundaria', 'Ganh', 'Sans geométrica: frase de marca, textos y datos.', 'Textos y datos'),
      ],
      notaTipografia: NOTA_TIPOS,
    },
    galeria: {
      titulo: 'Una marca que se siente cómoda desde que se abre la caja.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('just-4u', '05', 'Versiones del monograma', 'El «4U» sobre los seis tonos de la paleta.',
          'Cuadrícula con el monograma «4U» de Just 4U sobre fondos marfil, arena, caramelo, camel, chocolate y canela.', { rejilla: true }),
        foto('just-4u', '09', 'Bolsa de tela', 'El monograma en gran formato.',
          'Bolsa de tela color arena con el monograma «4U» en chocolate.', { rejilla: true }),
        foto('just-4u', '08', 'Tarjetas de presentación', 'Logotipo y frase de marca en el frente; monograma en el reverso.',
          'Tarjetas de presentación marrones con el logotipo de Just 4U y reversos arena con el monograma.', { rejilla: true }),
        foto('just-4u', '01', 'Logotipo y frase de marca', '«Comodidad que te define».',
          'Logotipo de Just 4U en marfil sobre una tela satinada color caramelo, con la frase «Comodidad que te define».', { rejilla: true, grande: true }),
        foto('just-4u', '07', 'Cajas de envío', 'El packaging como primer contacto con la marca.',
          'Cajas de cartón marrón apiladas con el logotipo y el monograma de Just 4U.', { rejilla: true }),
        foto('just-4u', '02', 'Monograma sobre fotografía', 'El «4U» sobre imágenes cálidas de estilo de vida.',
          'Monograma «4U» en crema sobre una fotografía de una mesa con libros, una taza y flores.', { rejilla: true }),
        foto('just-4u', '03', 'Paleta de color', 'Seis tonos, del marfil al chocolate.',
          'Paleta de Just 4U: marfil, arena, caramelo claro, camel, canela y chocolate, con sus valores RGB y HEX.'),
        foto('just-4u', '06', 'Tipografías', 'Astrid como principal y Ganh como secundaria.',
          'Especímenes de las tipografías Astrid y Ganh sobre fondos caramelo y camel.'),
      ],
    },
    resultado: {
      titulo: 'Una identidad sobria y cálida, coherente de la caja a la tarjeta.',
      texto:
        'Just 4U tiene un sistema completo —logotipo, monograma, paleta de seis tonos y dos tipografías— que se aplica con coherencia en cajas, bolsas y tarjetas.',
      entregables: [
        'Logotipo y monograma «4U»',
        'Paleta de color',
        'Tipografías',
        'Cajas de envío y bolsa de tela',
        'Tarjetas de presentación',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  'ar-store': {
    categoria: 'Identidad visual',
    lectura: '3 min',
    lede: 'Identidad visual para una tienda de tecnología y accesorios: directa, moderna y en azul eléctrico.',
    metaDescription:
      'AR Store: identidad visual para una tienda de tecnología y accesorios. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/ar-store.jpg',
      width: 1800,
      height: 1350,
      alt: 'Letrero luminoso colgante con el logotipo azul de AR Store.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'AR Store · Tecnología y accesorios' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Logotipo, paleta, tipografía, patrón y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'AR Store es una tienda de tecnología y accesorios, y necesitaba una marca tan directa y actual como lo que vende.',
      texto:
        'Cables, parlantes, tablets y otros accesorios conviven en su catálogo. La identidad tenía que ordenar todo eso bajo una imagen clara, moderna y fácil de reconocer.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Tecnología y accesorios' },
        { etiqueta: 'Tono', valor: 'Directo y moderno' },
        { etiqueta: 'Uso', valor: 'Empaques, papelería y redes' },
      ],
      imagen: lamina('ar-store', '07', {
        alt: 'Cuaderno celeste con el monograma «AR» en relieve, sobre una repisa de madera.',
      }),
    },
    reto: {
      titulo: 'En un rubro lleno de marcas parecidas, AR Store necesitaba una identidad que se recordara de un vistazo.',
      claves: [
        { etiqueta: 'Problema', valor: 'Una tienda sin una imagen propia que la distinguiera.' },
        { etiqueta: 'Objetivo', valor: 'Una identidad moderna y versátil para empaques, papelería y redes.' },
        { etiqueta: 'Público', valor: 'Personas que buscan accesorios y productos de tecnología.' },
      ],
    },
    solucion: {
      imagen: lamina('ar-store', '01', {
        alt: 'Logotipo de AR Store en azul eléctrico sobre fondo crema: la «A» y la «R» comparten un trazo y la «O» de STORE es una cápsula alargada.',
      }),
      etiqueta: 'Idea central',
      titulo: 'Dos letras que comparten un trazo, en azul eléctrico.',
      texto:
        'En el logotipo, la «A» y la «R» se unen en un solo trazo y forman un monograma que también funciona solo; la «O» de STORE se alarga como una cápsula. De esas curvas nace un patrón de formas redondeadas, y el azul eléctrico, junto a un verde neón y un celeste, le da a la marca su energía tecnológica.',
      cita: '“Una marca que se reconoce de un vistazo: en una caja, en una cinta o en un letrero.”',
      decisiones: [
        { etiqueta: 'Monograma', valor: '«A» y «R» unidas en un trazo' },
        { etiqueta: 'Patrón', valor: 'Formas redondeadas del logotipo' },
        { etiqueta: 'Color', valor: 'Azul eléctrico + verde neón' },
      ],
      paleta: [
        { nombre: 'Azul eléctrico', hex: '#0000FE' },
        { nombre: 'Crema', hex: '#FDFBF3', borde: true },
        { nombre: 'Verde neón', hex: '#64F46F' },
        { nombre: 'Celeste', hex: '#BDEBFB' },
        { nombre: 'Azul noche', hex: '#112D43' },
      ],
      tipografias: [
        especimen('ar-store', 1, 700, 512, 'Principal', 'Blatant', 'Geométrica y extendida: logotipo y titulares.', 'Titulares'),
        especimen('ar-store', 2, 700, 405, 'Secundaria', 'At Pinko', 'Sans de líneas limpias: textos y números.', 'Textos y números'),
      ],
      notaTipografia: NOTA_TIPOS,
    },
    galeria: {
      titulo: 'Una marca directa y moderna, reconocible en una caja, una cinta o un letrero.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('ar-store', '08', 'Caja y cinta de embalaje', 'El logotipo repetido en la cinta y el patrón en la caja.',
          'Caja de cartón con el monograma y el patrón de AR Store, sellada con cinta azul y crema con el logotipo.', { rejilla: true }),
        foto('ar-store', '09', 'Tarjetas de presentación', 'Frente crema con el logotipo y reverso azul con el patrón.',
          'Tarjetas de presentación de AR Store en crema y azul eléctrico sobre una superficie gris.', { rejilla: true }),
        foto('ar-store', 10, 'Credencial y cinta', 'El patrón de la marca en una credencial.',
          'Credencial azul con el monograma de AR Store colgada de una cinta con el logotipo.', { rejilla: true }),
        foto('ar-store', '06', 'Patrón gráfico', 'Formas redondeadas tomadas del logotipo.',
          'Patrón de formas redondeadas en azul eléctrico sobre fondo crema.', { rejilla: true, grande: true }),
        foto('ar-store', '03', 'Paleta de color', 'Cinco colores con sus valores RGB y HEX.',
          'Paleta de AR Store: azul eléctrico, crema, verde neón, celeste y azul noche, con el monograma sobre cada fondo.', { rejilla: true }),
        foto('ar-store', 11, 'Letrero luminoso', 'La marca en señalética.',
          'Letrero luminoso colgante con el logotipo azul de AR Store en un ambiente oscuro.', { rejilla: true }),
        foto('ar-store', '01', 'Logotipo', 'La «A» y la «R» comparten un trazo; la «O» es una cápsula.',
          'Logotipo de AR Store en azul eléctrico sobre fondo crema.'),
        foto('ar-store', '02', 'Construcción del monograma', 'Ángulos y retícula del «AR».',
          'Monograma «AR» sobre azul noche con sus líneas de construcción.'),
        foto('ar-store', '04', 'Tipografía principal', 'Blatant para el logotipo y los titulares.',
          'Espécimen de la tipografía Blatant sobre azul noche y celeste.'),
        foto('ar-store', '05', 'Tipografía secundaria', 'At Pinko para textos y números.',
          'Espécimen de la tipografía At Pinko sobre fondo crema.'),
        foto('ar-store', '07', 'Cuaderno', 'Monograma en relieve sobre celeste.',
          'Cuaderno celeste con el monograma «AR» en relieve sobre una repisa de madera.'),
      ],
    },
    resultado: {
      titulo: 'Un sistema completo y fácil de reconocer, del empaque a la señalética.',
      texto:
        'AR Store cuenta con logotipo y monograma, paleta, dos tipografías y un patrón propio que se aplican en empaques, papelería, credenciales y señalética. Con la misma identidad se prepararon después el perfil y las publicaciones de la tienda en redes.',
      entregables: [
        'Logotipo y monograma «AR»',
        'Paleta de color y tipografías',
        'Patrón gráfico',
        'Caja, cinta de embalaje y cuaderno',
        'Tarjetas, credencial y letrero luminoso',
        'Perfil y plantillas para redes',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  muppet: {
    categoria: 'Identidad visual',
    lectura: '3 min',
    lede: 'Identidad visual para una marca de ropa de segunda mano que fusiona moda consciente y creatividad audaz.',
    metaDescription:
      'Muppet: identidad visual para una marca de ropa de segunda mano, con mascota y patrones gráficos. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/muppet.jpg',
      width: 1800,
      height: 1408,
      alt: 'Bolsa de tela verde con la mascota de Muppet sostenida en un campo de maíz.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Muppet · Ropa de segunda mano' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Logotipo, mascota, paleta, patrones gráficos y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo: 'Muppet da una nueva vida a prendas cuidadosamente seleccionadas: es para quienes buscan algo más que ropa.',
      texto:
        'Es una marca de ropa de segunda mano que fusiona moda consciente con creatividad audaz. Sus clientes buscan identidad, autenticidad y un impacto positivo, y la marca tenía que hablarles con ese mismo carácter.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Ropa de segunda mano' },
        { etiqueta: 'Tono', valor: 'Fresco y con carácter' },
        { etiqueta: 'Uso', valor: 'Etiquetas, bolsas y redes' },
      ],
      imagen: lamina('muppet', '08', {
        alt: 'Etiqueta colgante verde con la mascota y el logotipo de Muppet, iluminada por una luz cálida.',
      }),
    },
    reto: {
      titulo: 'Había que alejar la ropa usada de la idea de “vieja” y presentarla como algo nuevo, fresco y lleno de carácter.',
      claves: [
        { etiqueta: 'Problema', valor: 'La ropa de segunda mano suele asociarse con lo viejo o lo descuidado.' },
        { etiqueta: 'Objetivo', valor: 'Una identidad alegre y consciente que haga atractiva la moda circular.' },
        { etiqueta: 'Público', valor: 'Personas que buscan identidad, autenticidad y un impacto positivo al vestirse.' },
      ],
    },
    solucion: {
      imagen: lamina('muppet', '01', {
        alt: 'Mascota de Muppet, una palta con carita y pico, junto al logotipo sobre fondo verde salvia con la palabra Muppet repetida.',
      }),
      etiqueta: 'Idea central',
      titulo: '«Transformar lo viejo en algo nuevo»: una mascota que brota con dos hojas.',
      texto:
        'La mascota es una palta con carita y pico de la que brotan dos hojas, un guiño a lo que crece y se renueva. La acompaña un logotipo de letras gruesas y redondas, y patrones orgánicos de aire artesanal que visten etiquetas, bolsas y prendas.',
      cita: '“Algo más que ropa: identidad, autenticidad y un impacto positivo.”',
      decisiones: [
        { etiqueta: 'Mascota', valor: 'Palta con carita que brota' },
        { etiqueta: 'Logotipo', valor: 'Letras gruesas y redondas' },
        { etiqueta: 'Color', valor: 'Verdes naturales + acentos cálidos' },
      ],
      paleta: [
        { nombre: 'Verde bosque', hex: '#12372A' },
        { nombre: 'Verde hoja', hex: '#436850' },
        { nombre: 'Salvia', hex: '#ADBC9F' },
        { nombre: 'Crema', hex: '#FBFADA', borde: true },
        { nombre: 'Mostaza', hex: '#F2A50A' },
        { nombre: 'Naranja', hex: '#E87E1D' },
        { nombre: 'Óxido', hex: '#994E2B' },
      ],
    },
    galeria: {
      titulo: 'Una marca con carácter, lista para vestir etiquetas, bolsas y prendas.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('muppet', '09', 'Polera estampada', 'Logotipo sobre patrón en una prenda.',
          'Polera verde salvia con el logotipo de Muppet sobre un patrón crema, colgada en un perchero.', { rejilla: true, posicion: '50% 55%' }),
        foto('muppet', '07', 'Stickers', 'Mascota, logotipo y patrones en stickers circulares.',
          'Cuatro stickers circulares de Muppet en naranja, verdes y óxido sobre fondo claro.', { rejilla: true }),
        foto('muppet', '08', 'Etiqueta colgante', 'La mascota sobre un patrón orgánico.',
          'Etiqueta colgante verde con la mascota y el logotipo de Muppet sobre un fondo cálido.', { rejilla: true }),
        foto('muppet', '01', 'Mascota y logotipo', 'Una palta con carita que brota con dos hojas.',
          'Mascota de Muppet con el logotipo sobre fondo salvia con la palabra Muppet repetida.', { rejilla: true, grande: true }),
        foto('muppet', '06', 'Patrones gráficos', 'Formas orgánicas de aire artesanal.',
          'Tres patrones orgánicos en crema sobre fondo verde hoja.', { rejilla: true }),
        foto('muppet', 10, 'Bolsa de tela', 'La mascota sobre un patrón de manchas en verdes.',
          'Bolsa de tela verde con la mascota de Muppet sostenida en un campo de maíz.', { rejilla: true, posicion: '50% 62%' }),
        foto('muppet', '04', 'Versiones en verdes', 'Mascota y logotipo sobre la familia de verdes.',
          'Cuadrícula con la mascota y el logotipo de Muppet sobre fondos salvia, verde bosque y verde hoja.'),
        foto('muppet', '05', 'Versiones en tonos cálidos', 'Una segunda familia de color: mostaza, naranja y óxido.',
          'Cuadrícula con el logotipo y la mascota de Muppet sobre fondos mostaza, naranja y óxido.'),
        foto('muppet', '02', 'Logotipo', 'Letras gruesas y redondas, legibles a cualquier tamaño.',
          'Logotipo de Muppet en crema sobre fondo verde bosque.'),
        foto('muppet', '03', 'Paleta de color', 'Siete colores con sus valores RGB y HEX.',
          'Paleta de Muppet: verde bosque, verde hoja, salvia, crema, mostaza, naranja y óxido.'),
      ],
    },
    resultado: {
      titulo: 'Una identidad que transforma lo viejo en algo nuevo, fresco y lleno de carácter.',
      texto:
        'Muppet tiene una mascota memorable, un logotipo legible a cualquier tamaño y dos familias de color —verdes naturales y tonos cálidos— que le dan variedad sin perder coherencia.',
      entregables: [
        'Logotipo y mascota',
        'Paleta de color',
        'Versiones de color',
        'Patrones gráficos',
        'Stickers, etiqueta colgante, polera y bolsa de tela',
      ],
    },
  },

  /* ------------------------------------------------------------------------ */
  'hecho-en-cochabamba': {
    categoria: 'Identidad visual',
    lectura: '4 min',
    lede: 'Identidad visual para un sello que pone en valor los productos hechos en Cochabamba.',
    metaDescription:
      'Hecho en Cochabamba: identidad visual para un sello que pone en valor los productos de la región. Caso de estudio de Jhers Creative.',
    portada: {
      src: 'img/proyectos/hecho-en-cochabamba.jpg',
      width: 1800,
      height: 1198,
      alt: 'Taza enlozada con el sello de Hecho en Cochabamba sobre la arena.',
    },
    ficha: [
      { etiqueta: 'Cliente', valor: 'Hecho en Cochabamba · Sello de origen' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Isotipo, isologo, versiones, paleta y aplicaciones' },
    ],
    capitulos: CAPITULOS,
    marca: {
      titulo:
        'Hecho en Cochabamba es un sello que acompaña a los productos creados en la región y refleja la identidad, la autenticidad y el orgullo de Cochabamba.',
      texto:
        'Busca resaltar la autenticidad de lo que se produce en Cochabamba, garantizar confianza y una conexión directa con su origen, y rendir homenaje a las raíces culturales y artesanales de la región.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Sello de origen' },
        { etiqueta: 'Tono', valor: 'Orgulloso y cercano' },
        { etiqueta: 'Uso', valor: 'Productos, señalética y campañas' },
      ],
      imagen: lamina('hecho-en-cochabamba', 17, {
        alt: 'Mano sosteniendo una lata marrón con el isologo circular de Hecho en Cochabamba en color crema.',
      }),
    },
    reto: {
      titulo:
        'Un producto local tenía que reconocerse como tal de un vistazo: el sello debía transmitir calidad, exclusividad y el orgullo de una región.',
      claves: [
        { etiqueta: 'Problema', valor: 'Hacía falta un distintivo común que conectara cada producto con su origen.' },
        { etiqueta: 'Objetivo', valor: 'Un emblema versátil, para formatos físicos y digitales, que invite a valorar lo auténtico y local.' },
        { etiqueta: 'Público', valor: 'Quienes producen en Cochabamba y quienes buscan productos auténticos de la región.' },
      ],
    },
    solucion: {
      imagen: lamina('hecho-en-cochabamba', '01', {
        alt: 'Isologo de Hecho en Cochabamba en crema sobre una fotografía del Cristo de la Concordia en tonos tierra.',
      }),
      etiqueta: 'Idea central',
      titulo: 'Una espiral hecha con la «C» y la «O»: dinamismo y crecimiento constante.',
      texto:
        'El isotipo se construye a partir de las letras C y O, que forman una espiral: simboliza dinamismo y crecimiento constante, en alusión a la evolución y la riqueza de la región, y su forma orgánica destaca lo artesanal. El círculo representa la continuidad y el vínculo con las raíces culturales, y la paleta, sobria y elegante, comunica calidad.',
      cita: '“No es solo un símbolo: es un emblema que invita a valorar lo auténtico y local.”',
      decisiones: [
        { etiqueta: 'Isotipo', valor: 'Espiral de la «C» y la «O»' },
        { etiqueta: 'Versiones', valor: 'Isotipo, isologo, horizontal y vertical' },
        { etiqueta: 'Color', valor: 'Tierras, cuero y vino' },
      ],
      paleta: [
        { nombre: 'Trigo', hex: '#F1DA9F', borde: true },
        { nombre: 'Café', hex: '#432819' },
        { nombre: 'Cuero', hex: '#99592A' },
        { nombre: 'Ocre', hex: '#BC9556' },
        { nombre: 'Vino', hex: '#6F1C1B' },
      ],
    },
    galeria: {
      titulo: 'Un sello que se lleva con orgullo: en un empaque, una tienda o una valla.',
      nota: GALERIA_NOTA,
      notaMovil: GALERIA_NOTA_MOVIL,
      items: [
        foto('hecho-en-cochabamba', 19, 'Toldo de tienda', 'El isotipo en gran formato en una fachada.',
          'Toldo color trigo con el isotipo en espiral y el texto Hecho en Cochabamba sobre la entrada de una tienda.', { rejilla: true }),
        foto('hecho-en-cochabamba', 22, 'Isologo en relieve', 'El sello estampado sobre papel.',
          'Isologo de Hecho en Cochabamba en relieve sobre una hoja de papel texturado.', { rejilla: true }),
        foto('hecho-en-cochabamba', 23, 'Sello de goma', 'El isologo como sello sobre papel.',
          'Sello de goma de madera junto a una hoja con el isologo de Hecho en Cochabamba estampado.', { rejilla: true }),
        foto('hecho-en-cochabamba', '08', 'Isologo sobre la ciudad', 'La versión horizontal sobre fotografías de Cochabamba.',
          'Tres fotografías de Cochabamba con la versión horizontal del logotipo en crema.', { rejilla: true, grande: true }),
        foto('hecho-en-cochabamba', 14, 'Letrero', 'El isologo circular en señalética exterior.',
          'Letrero circular blanco con el isologo café de Hecho en Cochabamba sobre una columna dorada y cielo azul.', { rejilla: true }),
        foto('hecho-en-cochabamba', 20, 'Afiche en vía pública', '«¡El producto que estabas esperando ya está aquí!»',
          'Afiche en un mupi urbano con un empaque de fideos y el isotipo de Hecho en Cochabamba.', { rejilla: true }),
        foto('hecho-en-cochabamba', '01', 'Isologo sobre el Cristo de la Concordia', 'El sello sobre un símbolo de la ciudad.',
          'Isologo de Hecho en Cochabamba en crema sobre el Cristo de la Concordia en tonos tierra.'),
        foto('hecho-en-cochabamba', '03', 'Construcción del isotipo', 'Letra C + letra O = isotipo.',
          'Esquema letra C + letra O = isotipo en espiral, en café sobre ocre.'),
        foto('hecho-en-cochabamba', '05', 'Paleta de color', 'Cinco colores con sus valores RGB, CMYK y HEX.',
          'Paleta de Hecho en Cochabamba: trigo, café, cuero, ocre y vino.'),
        foto('hecho-en-cochabamba', '09', 'Versiones horizontal y vertical', 'El isotipo junto al nombre en dos disposiciones.',
          'Versiones horizontal y vertical del logotipo de Hecho en Cochabamba en café sobre trigo.'),
        foto('hecho-en-cochabamba', 12, 'Isotipo e isologo', 'El símbolo solo y dentro del sello circular.',
          'Isotipo e isologo de Hecho en Cochabamba en vino sobre fondo trigo.'),
        foto('hecho-en-cochabamba', 13, 'Historia para redes', '«Innovación que inspira».',
          'Manos sosteniendo un celular con una historia de Hecho en Cochabamba sobre espigas de trigo.'),
        foto('hecho-en-cochabamba', 16, 'Bolígrafo y estuche', 'Papelería en tonos de la paleta.',
          'Bolígrafo café y estuche kraft con el logotipo de Hecho en Cochabamba sobre fondo arena.'),
        foto('hecho-en-cochabamba', 17, 'Lata de bebida', 'El isologo en crema sobre un envase.',
          'Mano sosteniendo una lata marrón con el isologo de Hecho en Cochabamba.'),
        foto('hecho-en-cochabamba', 18, 'Valla publicitaria', '«Gran feria artesanal».',
          'Valla publicitaria de la Gran Feria Artesanal con el isologo de Hecho en Cochabamba bajo un cielo azul.'),
        foto('hecho-en-cochabamba', 21, 'Hoja membretada', 'Papelería institucional del sello.',
          'Hoja membretada con el logotipo de Hecho en Cochabamba sobre fondo marrón.'),
        foto('hecho-en-cochabamba', 15, 'Taza enlozada', 'El isologo en vino sobre un objeto cotidiano.',
          'Taza enlozada blanca con el isologo de Hecho en Cochabamba en vino, apoyada en la arena.'),
      ],
    },
    resultado: {
      titulo: 'Un sello reconocible que se adapta a formatos físicos y digitales sin perder su esencia.',
      texto:
        'El sistema incluye isotipo, isologo, versiones horizontal y vertical, y una paleta de cinco tonos. Sus líneas limpias funcionan en una lata, una taza o un sello de goma, y también en la señalética y las campañas.',
      entregables: [
        'Isotipo e isologo',
        'Versiones horizontal y vertical',
        'Paleta de color',
        'Papelería: hoja membretada, sello y bolígrafo',
        'Señalética, valla, afiche y toldo',
        'Aplicaciones en producto y redes',
      ],
    },
  },
});

// Portadas de respaldo para proyectos sin `portada` en proyectos.js (tarjetas anterior/siguiente y versión resumida).
const P = 'img/proyectos';

// Casos breves (hallazgo H18 del informe de optimización): proyectos que aún no tienen caso completo
// pero sí piezas finales. Se muestran en 3 capítulos (marca, sistema visual y entregables) en lugar
// del aviso "Caso en preparación". Los colores se tomaron de las piezas finales publicadas.
// Desde que Pekeko Kids y Margie tienen caso completo (arriba), `casos` tiene prioridad y estas
// entradas quedan solo como respaldo.
const breves = {
  'pekeko-kids': {
    lede: 'Identidad visual para una marca de moda infantil: tierna, juguetona y fácil de reconocer.',
    metaDescription:
      'Pekeko Kids: identidad visual para una marca de moda infantil con un patrón de íconos dibujados a mano. Proyecto de Jhers Creative.',
    ficha: [
      { etiqueta: 'Cliente', valor: 'Pekeko Kids · Moda infantil' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Logotipo, paleta, patrón gráfico y aplicaciones' },
    ],
    marca: {
      titulo: 'Pekeko Kids viste a los más pequeños, y su identidad tenía que sentirse como un juego.',
      texto:
        'Creamos un sistema de trazos dibujados a mano —coronas, nubes, flores y ramitas— que convierte cada etiqueta y cada papel de envoltura en una pieza alegre, sin perder la calma de una paleta suave.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Moda infantil' },
        { etiqueta: 'Tono', valor: 'Tierno y juguetón' },
        { etiqueta: 'Uso', valor: 'Etiquetas y empaques' },
      ],
      imagen: {
        src: `${P}/pekeko-kids.jpg`,
        width: 1400,
        height: 933,
        posicion: '48% 45%',
        alt: 'Detalle de la etiqueta celeste de Pekeko Kids con su logotipo y el patrón de nubes y flores.',
      },
    },
    sistema: {
      etiqueta: 'Idea central',
      titulo: 'Un mundo dibujado a mano, como los garabatos de un niño.',
      texto:
        'El logotipo usa letras redondeadas en minúscula y el patrón repite íconos de trazo libre. Juntos crean una marca cercana que funciona igual en una etiqueta que en un papel de regalo.',
      decisiones: [
        { etiqueta: 'Logotipo', valor: 'Minúsculas redondeadas con «KIDS» en pequeño' },
        { etiqueta: 'Patrón', valor: 'Coronas, nubes, flores y ramitas a mano alzada' },
        { etiqueta: 'Color', valor: 'Azul cielo, salvia y verde hoja sobre marfil' },
      ],
      paleta: [
        { nombre: 'Azul cielo', hex: '#8D9DB6' },
        { nombre: 'Salvia', hex: '#B1BFB0' },
        { nombre: 'Verde hoja', hex: '#4A6144' },
        { nombre: 'Marfil', hex: '#E6DDD4', borde: true },
      ],
    },
    entregables: {
      titulo: 'Una marca lista para acompañar cada prenda, desde la etiqueta hasta el empaque.',
      lista: ['Logotipo', 'Paleta de color', 'Patrón de íconos dibujados a mano', 'Etiquetas para prendas', 'Papel de envoltura'],
    },
  },

  margie: {
    lede: 'Identidad visual para una marca de fundas para iPhone: personal, cálida y con un toque de cuidado.',
    metaDescription:
      'Margie: monograma e identidad visual para una marca de fundas para iPhone. Proyecto de Jhers Creative.',
    ficha: [
      { etiqueta: 'Cliente', valor: 'Margie · Fundas para iPhone' },
      { etiqueta: 'Año', valor: '2024' },
      { etiqueta: 'Categoría', valor: 'Identidad visual' },
      { etiqueta: 'Servicios', valor: 'Monograma, símbolo y paleta de color' },
    ],
    marca: {
      titulo: 'Margie vende fundas para iPhone, y su marca tenía que sentirse tan personal como una firma.',
      texto:
        'Diseñamos un monograma «Mg» de trazo continuo, como escrito a mano, con un pequeño escudo con corazón que cuenta lo que hace una funda: proteger lo que quieres.',
      claves: [
        { etiqueta: 'Rubro', valor: 'Fundas para iPhone' },
        { etiqueta: 'Tono', valor: 'Cálido y cercano' },
        { etiqueta: 'Uso', valor: 'Producto y redes' },
      ],
      imagen: {
        src: `${P}/margie.jpg`,
        width: 1800,
        height: 852,
        posicion: '50% 50%',
        alt: 'Monograma «Mg» de Margie en coral sobre fondo durazno, con un escudo y un corazón dentro de la «g».',
      },
    },
    sistema: {
      etiqueta: 'Idea central',
      titulo: 'Una firma que protege: el monograma se escribe de un solo trazo y guarda un corazón.',
      texto:
        'El trazo grueso y redondeado se lee bien en tamaños pequeños, desde el reverso de una funda hasta la foto de perfil en redes. El coral sobre durazno mantiene la marca cálida y alegre.',
      decisiones: [
        { etiqueta: 'Monograma', valor: '«Mg» caligráfico de trazo continuo' },
        { etiqueta: 'Símbolo', valor: 'Escudo con corazón dentro de la «g»' },
        { etiqueta: 'Color', valor: 'Coral sobre durazno' },
      ],
      paleta: [
        { nombre: 'Coral', hex: '#FB817C' },
        { nombre: 'Durazno', hex: '#FFE2C0', borde: true },
      ],
    },
    entregables: {
      titulo: 'Un monograma simple y reconocible, pensado para vivir en un objeto que se lleva todos los días.',
      lista: ['Monograma «Mg»', 'Símbolo de escudo con corazón', 'Paleta de color'],
    },
  },
};

const getBreve = (slug) => breves[slug];
const portadas = {
  'selected-works': { src: `${P}/selected-works.jpg`, width: 1800, height: 1012 },
  'pekeko-kids': { src: `${P}/pekeko-kids.jpg`, width: 1400, height: 933 },
  margie: { src: `${P}/margie.jpg`, width: 1800, height: 852 },
  'mil-deseos': { src: `${IMG}/portada.jpg`, width: 2400, height: 1400 },
  'union-norte': { src: `${P}/union-norte.jpg`, width: 1800, height: 1079 },
  'union-norte-panaderia': { src: `${P}/union-norte-panaderia.jpg`, width: 1800, height: 1192 },
  'just-4u': { src: `${P}/just-4u.jpg`, width: 1800, height: 1125 },
  'ar-store': { src: `${P}/ar-store.jpg`, width: 1800, height: 1350 },
  muppet: { src: `${P}/muppet.jpg`, width: 1800, height: 1408 },
  'hecho-en-cochabamba': { src: `${P}/hecho-en-cochabamba.jpg`, width: 1800, height: 1198 },
};

const getCaso = (slug) => casos[slug];

/** Portada de un proyecto: la de proyectos.js si existe; si no, la de respaldo. */
function getPortada(proyecto) {
  if (!proyecto) return null;
  if (proyecto.portada) return { src: proyecto.portada, width: 1600, height: 1000 };
  return portadas[proyecto.slug] || null;
}

  Object.assign(window.JC, { casos, portadas, breves, getCaso, getBreve, getPortada });
})();
