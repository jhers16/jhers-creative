# Jhers Creative — Sitio web

Sitio del estudio creativo **Jhers Creative**, construido a partir del prototipo de alta fidelidad en Figma.

## Tecnologías
- **HTML5 semántico**: 6 páginas (`index`, `servicios`, `proyectos`, `proyecto`, `nosotros`, `contacto`).
- **CSS + Tailwind CSS v4**: los tokens de la marca están en `css/input.css` (`@theme`) y el layout propio usa Flexbox y Grid (`css/layout.css`, `css/pages/`). El resultado compilado y minificado es `css/styles.css`.
- **JavaScript** sin frameworks ni empaquetador (`js/`).
- No hace falta Vite ni ningún paso de build para ver el sitio.

## Estructura
```
index.html … contacto.html   páginas (header, menú, CTA y footer incluidos en cada una)
css/input.css                Tailwind: @import "tailwindcss" + tokens (@theme) + componentes
css/layout.css, css/pages/   CSS propio, importado desde input.css
css/styles.css               CSS final compilado y minificado (el que enlazan las páginas)
js/main.js                   comportamiento común: menú, volver arriba, copiar correo
js/modules/                  funciones de cada interacción
js/pages/                    script de cada página
js/data/                     datos de los proyectos y casos de estudio
img/                         logo, elementos de marca, iconos, fotos y showreel
```

Los scripts son clásicos (`<script defer>`) y comparten funciones mediante `window.JC`. Así el sitio funciona también abriendo `index.html` con doble clic, sin servidor.

## Ver el sitio
- Abre `index.html` en el navegador, o usa la extensión **Live Server** de VS Code.

## Recompilar Tailwind (solo si cambias clases o CSS)
Con Node.js:
```bash
npm install
npm run css          # genera css/styles.css minificado
npm run css:watch    # recompila al guardar
```
Sin Node.js, con el ejecutable oficial de Tailwind (github.com/tailwindlabs/tailwindcss/releases):
```bash
./tailwindcss -i css/input.css -o css/styles.css --minify
```

## Publicación
Vercel o GitHub Pages sirven la carpeta tal cual, porque `css/styles.css` ya está compilado. `vercel.json` activa las URLs limpias en Vercel.
