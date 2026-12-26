# visionara.web.app

La web de Visionara: portada, ayuda, privacidad y términos, en inglés (`/`) y en español (`/es`). Se construye con Node 24, sin dependencias, y se publica en Firebase Hosting.

```sh
npm run dev      # vista previa en http://localhost:4173, se actualiza al recargar
npm run deploy   # construye y publica (la primera vez: npx firebase-tools login)
```

| Qué | Dónde |
| --- | --- |
| Textos de la portada | `src/content/en.mjs` y `es.mjs` |
| Ayuda, privacidad y términos | `src/content/{en,es}/*.md`; al cambiarlos, pon la fecha nueva en `date` |
| Diseño | `src/css/site.css` y `src/pages/` |
| Dibujos | `src/art/`; `kit.mjs` se saca del código de la app con `tools/kit.mjs` |
| Capturas de la app | `src/img/{en,es}/` |
| Imagen al compartir un enlace | `src/img/og-{en,es}.jpg` |
| Direcciones, enlaces a las tiendas y año del pie | `build.mjs` |
| Redirecciones, seguridad y caché | `firebase.json` |

Para pasar de año, cambia `2027` en los dos ficheros de textos y rehaz las capturas y las imágenes de compartir.

## La dirección antigua

GitHub Pages solo publica `github-pages/`, que lleva cada página de `nacho-developer.github.io/visionara-tyc` a la suya en la web nueva. Las versiones de la app ya instaladas enlazan allí: no la quites.
