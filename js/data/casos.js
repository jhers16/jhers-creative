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

// Portadas de respaldo para proyectos sin `portada` en proyectos.js (tarjetas anterior/siguiente y versión resumida).
const P = 'img/proyectos';

// Casos breves (hallazgo H18 del informe de optimización): proyectos que aún no tienen caso completo
// pero sí piezas finales. Se muestran en 3 capítulos (marca, sistema visual y entregables) en lugar
// del aviso "Caso en preparación". Los colores se tomaron de las piezas finales publicadas.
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
