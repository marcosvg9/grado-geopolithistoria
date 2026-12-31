# Secciones

Cada carpeta es una sección de la web. `build.mjs` la incluye sola.

- `seccion.js`: llama a `seccion(id, opciones)`. Opciones: `menu` (nombre en el menú), `orden`, `necesita` (partes que hay que cargar antes), `pintar(ruta)`, y los añadidos `bloque(b)`, `ruta(i, nombre)` y `ficha(id)`, que devuelven HTML o nada.
- `datos/*.js` (opcional): llaman a `dato(id, valor)`. El código los lee en `datos`. Si un valor tiene `titulo`, sale en el buscador con la dirección `#seccion/id`.
- `estilo.css` (opcional).
- `capas/*.json` (opcional): mapas que se descargan solos cuando hacen falta.
- `comprobar.mjs` (opcional): exporta una función que usa `check.mjs`.
