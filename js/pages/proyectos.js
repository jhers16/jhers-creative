window.JC = window.JC || {};
(() => {
  'use strict';
// Página Proyectos: filtros por categoría (sincronizados con ?categoria=),
// vista Cuadrícula / Lista, contadores, estado vacío y transiciones.
const { proyectos, CATEGORIAS, getProyecto } = window.JC;
const { gridHTML, listHTML, suggestionsHTML, pad2 } = window.JC;
const { initPreview } = window.JC;

const root = document.querySelector('[data-proyectos]');

if (root) {
  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => [...root.querySelectorAll(sel)];

  const els = {
    pills: $$('[data-filtro]'),
    clear: $('[data-quitar-filtro]'),
    scroller: $('[data-filtros-scroll]'),
    count: $('[data-total]'),
    resultMobile: $('[data-resultado-mobile]'),
    live: $('[data-live]'),
    views: $$('input[name="vista"]'),
    results: $('[data-resultados]'),
    resultTitle: $('[data-resultado-titulo]'),
    stage: $('[data-escenario]'),
    grid: $('[data-rejilla]'),
    list: $('[data-lista]'),
    progressText: $('[data-progreso-texto]'),
    progressBar: $('[data-progreso-barra]'),
    behance: $('[data-behance]'),
    empty: $('[data-vacio]'),
    emptyEyebrow: $('[data-vacio-eyebrow]'),
    emptyTitle: $('[data-vacio-titulo]'),
    emptyCategory: $$('[data-vacio-categoria]'),
    suggestions: $('[data-sugeridos]'),
    suggestionsList: $('[data-sugeridos-lista]'),
    resetButtons: $$('[data-ver-todos]'),
  };
  const behanceIcon = els.behance.querySelector('img');

  const desktop = window.matchMedia('(min-width: 1024px)');
  const TOTAL = proyectos.length;
  const STORAGE_KEY = 'jhers:proyectos-vista';
  // Proyectos sugeridos cuando una categoría está vacía (selección del prototipo).
  const SUGERIDOS = ['selected-works', 'mil-deseos', 'pekeko-kids'];

  const readCategoria = () => {
    const value = new URLSearchParams(window.location.search).get('categoria');
    return value && Object.hasOwn(CATEGORIAS, value) ? value : 'todos';
  };
  const readVista = () => {
    try { return localStorage.getItem(STORAGE_KEY) === 'lista' ? 'lista' : 'cuadricula'; } catch { return 'cuadricula'; }
  };
  const saveVista = (value) => {
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* almacenamiento no disponible */ }
  };

  const state = { categoria: readCategoria(), vista: readVista() };
  // Lo que hay pintado ahora: el HTML inicial ya trae la rejilla "Todos" de desktop.
  let paintedKey = 'todos|cuadricula|desktop';
  let swapTimer = 0;

  const label = (cat) => (cat === 'todos' ? 'Todos' : CATEGORIAS[cat]);
  const proyectosTxt = (n) => `${n} ${n === 1 ? 'proyecto' : 'proyectos'}`;
  const filtrar = (cat) => (cat === 'todos' ? proyectos : proyectos.filter((p) => p.categoria === cat));

  // El número de cada pastilla sale de los datos.
  els.pills.forEach((pill) => {
    const count = pill.querySelector('[data-filtro-n]');
    if (count) count.textContent = filtrar(pill.dataset.filtro).length;
  });

  function render({ animate = false, focusEmpty = false } = {}) {
    const { categoria } = state;
    const items = filtrar(categoria);
    const n = items.length;
    const todos = categoria === 'todos';
    const mode = desktop.matches ? 'desktop' : 'mobile';
    const vista = mode === 'desktop' ? state.vista : 'cuadricula';
    const isList = vista === 'lista';
    const nombre = label(categoria);
    const empty = n === 0;

    // Controles
    els.pills.forEach((pill) => pill.setAttribute('aria-pressed', String(pill.dataset.filtro === categoria)));
    els.clear.hidden = !empty;
    els.views.forEach((input) => { input.checked = input.value === state.vista; });

    // Textos de conteo
    els.count.textContent = `(${pad2(n)})`;
    els.resultMobile.textContent = `${proyectosTxt(n)} · ${nombre}`;
    els.resultTitle.textContent = `Mostrando ${proyectosTxt(n)} · ${nombre}${isList ? ' · vista Lista' : ''}`;
    els.progressText.textContent = todos
      ? `Mostrando ${n} de ${TOTAL} proyectos · ya los viste todos`
      : `Mostrando ${n} de ${proyectosTxt(n)}`;
    els.progressBar.style.setProperty('--progreso', String(todos ? n / TOTAL : 1));
    els.live.textContent = empty ? `No hay proyectos en ${nombre}.` : `Mostrando ${proyectosTxt(n)} · ${nombre}.`;

    // Estado vacío
    els.results.hidden = empty;
    els.empty.hidden = !empty;
    els.suggestions.hidden = !empty;
    if (empty) {
      els.emptyEyebrow.textContent = `${nombre} · 0 proyectos`;
      els.emptyCategory.forEach((el) => { el.textContent = nombre; });
      if (!els.suggestionsList.childElementCount) {
        els.suggestionsList.innerHTML = suggestionsHTML(SUGERIDOS.map(getProyecto).filter(Boolean));
      }
      if (focusEmpty) els.emptyTitle.focus({ preventScroll: true });
      paintedKey = `${categoria}|vacio`;
      return;
    }

    // Vista: Lista usa el tema claro
    els.results.dataset.vista = vista;
    els.results.classList.toggle('on-dark', !isList);
    els.behance.classList.toggle('btn-outline-light', !isList);
    els.behance.classList.toggle('btn-outline-dark', isList);
    behanceIcon.src = `img/icons/external-${isList ? 'dark' : 'light'}.svg`;

    const key = `${categoria}|${vista}|${mode}`;
    if (key === paintedKey) return;
    paintedKey = key;

    const paint = () => {
      if (isList) {
        els.list.innerHTML = listHTML(items, { animate });
        els.grid.replaceChildren();
      } else {
        els.grid.innerHTML = gridHTML(items, { mode, todos, animate });
        els.list.replaceChildren();
      }
      els.grid.hidden = isList;
      els.list.hidden = !isList;
      els.stage.classList.remove('is-leaving');
    };

    window.clearTimeout(swapTimer);
    if (animate) {
      els.stage.classList.add('is-leaving');
      swapTimer = window.setTimeout(paint, 180);
    } else {
      paint();
    }
  }

  function setCategoria(cat, { focusEmpty = false } = {}) {
    if (cat === state.categoria) return;
    state.categoria = cat;
    const url = new URL(window.location.href);
    if (cat === 'todos') url.searchParams.delete('categoria');
    else url.searchParams.set('categoria', cat);
    window.history.pushState({ categoria: cat }, '', url);
    render({ animate: true, focusEmpty });
  }

  els.pills.forEach((pill) => {
    pill.addEventListener('click', () => setCategoria(pill.dataset.filtro, { focusEmpty: true }));
  });

  // "Quitar filtro" y "Ver todos los proyectos": vuelven a Todos y devuelven el foco a esa pastilla.
  const resetToTodos = () => {
    setCategoria('todos');
    els.pills.find((p) => p.dataset.filtro === 'todos')?.focus({ preventScroll: true });
  };
  els.clear.addEventListener('click', resetToTodos);
  els.resetButtons.forEach((btn) => btn.addEventListener('click', resetToTodos));

  els.views.forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.vista = input.value;
      saveVista(state.vista);
      render({ animate: true });
    });
  });

  window.addEventListener('popstate', () => {
    state.categoria = readCategoria();
    render({ animate: true });
  });

  desktop.addEventListener('change', () => render());

  initPreview(els.list);
  render();

  // Mobile: deja visible la pastilla activa dentro del carrusel de filtros.
  const active = els.pills.find((p) => p.dataset.filtro === state.categoria);
  if (active && els.scroller && state.categoria !== 'todos') {
    els.scroller.scrollLeft = active.offsetLeft - 20;
  }
}
})();
