# portfolio-felipe

Portfolio personal: https://portfolio-felipe.bbiagetti0.workers.dev/

Página estática (HTML + CSS + un poco de JS), sin frameworks. Castellano e inglés en el mismo HTML: el botón ES/EN cambia de idioma, y `?lang=en` abre directamente en inglés.

## Estructura

- `index.html`: todo el contenido. Cada texto va en dos versiones: `data-l="es"` y `data-l="en"`.
- `public/css/site.css`: estilos (modo claro y oscuro).
- `public/js/site.js`: idioma, tema y visor de capturas.
- `public/img/`: capturas, `og.png` (imagen al compartir el enlace).
- `public/cv/`: CV en PDF (sin teléfono).
- `public/*.pdf`: apuntes del CPTS y writeups.

## Probar en local

```sh
npm install
npm run dev
```

## Publicar

`npm run build` genera `dist/`, que se despliega en Cloudflare Workers.
