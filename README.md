# Portfolio site

## Preview locally (fetch() needs a server, so double-clicking index.html won't work)

    python -m http.server 8000

Then open http://localhost:8000

## Publish on GitHub Pages

This site appears at https://cameronwehr.github.io.

## To add a section

1. Add a `<section id="x">` in `index.html`.
2. Add data to `content.json`.
3. Add a function to the `renderers` list in `script.js`.
