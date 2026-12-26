// Lo que rodea a todas las páginas: cabeza, cabecera y pie.
import { tearSymbol } from '../art/draw.mjs';
import { asset, attr } from '../lib.mjs';

const APPLE = 'M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2-1.1 2.8-2.3.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-.9-2.5-3.8zM14.1 5.9c.6-.8 1.1-1.9 1-2.9-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1.1.1 2.1-.5 2.7-1.3z';
const PLAY = [
  ['M4.2 2.9c-.3.3-.4.7-.4 1.3v15.6c0 .6.1 1 .4 1.3l8.5-8.8v-.6z', '#1E8E3E'],
  ['M15.6 15.2l-2.9-2.9v-.6l2.9-2.9 3.6 2c1 .6 1 1.7 0 2.3z', '#E8A200'],
  ['M15.6 15.2l-2.9-2.9-8.5 8.8c.4.4 1 .4 1.7.1z', '#D93025'],
  ['M15.6 8.8L5.9 2.8c-.7-.4-1.3-.3-1.7.1l8.5 8.8z', '#1A73E8'],
];

export function storeButtons(t) {
  return (
    `<p class="stores"><a class="button store ios" href="${t.stores.ios}" aria-label="${t.ui.appStoreLong}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${APPLE}"/></svg>${t.ui.appStore}</a>` +
    `<a class="button store android" href="${attr(t.stores.android)}" aria-label="${t.ui.googlePlayLong}"><svg viewBox="0 0 24 24" aria-hidden="true">${PLAY.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join('')}</svg>${t.ui.googlePlay}</a></p>`
  );
}

export function layout(t, { page, title, description, main, bar = '', cls = '', ld, tint, index = true, go = false }) {
  const here = t.url[page] ?? t.url.home;
  const there = t.otherUrl[page] ?? t.otherUrl.home;
  const other = t.lang === 'es' ? 'en' : 'es';
  const og = `${t.origin}${asset(`og-${t.lang}.jpg`)}`;
  const [en, es] = t.lang === 'es' ? [there, here] : [here, there];
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${attr(description)}">
${index ? '' : '<meta name="robots" content="noindex">\n'}${page === '404' ? '' : `<link rel="canonical" href="${t.origin}${here}">
<link rel="alternate" hreflang="en" href="${t.origin}${en}">
<link rel="alternate" hreflang="es" href="${t.origin}${es}">
<link rel="alternate" hreflang="x-default" href="${t.origin}${en}">`}
<script src="${t.js.lang}"></script>
<link rel="preload" href="${t.fonts.title}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${t.css}">
<link rel="icon" href="${asset('icon-32.png')}" sizes="32x32" type="image/png">
<link rel="icon" href="${asset('icon-192.png')}" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="${asset('icon-180.png')}">
<meta name="theme-color" content="${tint}">
<meta name="apple-itunes-app" content="app-id=6755433504">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Visionara">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${t.origin}${here}">
<meta property="og:locale" content="${t.locale}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` : ''}<script src="${t.js.site}" defer></script>
</head>
<body class="${cls}" style="background:${tint}"${go ? ' data-go' : ''}>
<a class="skip" href="#main">${t.ui.skip}</a>
<svg width="0" height="0" class="defs" aria-hidden="true">${tearSymbol()}</svg>
<header class="top"><a class="brand" href="${t.url.home}" aria-label="${t.ui.home}"><img src="${asset('icon-192.png')}" alt="" width="40" height="40">Visionara</a>
<nav aria-label="Visionara"><a href="${t.url.help}"${page === 'help' ? ' aria-current="page"' : ''}>${t.ui.help}</a><a href="${there}" hreflang="${other}" lang="${other}" data-lang="${other}">${t.ui.other}</a></nav></header>
${bar}
<main id="main">
${main}
</main>
<footer class="foot"><div class="in"><p class="brand"><img src="${asset('icon-192.png')}" alt="" width="40" height="40" loading="lazy">Visionara</p>
<ul><li><a href="${t.url.help}">${t.ui.help}</a></li><li><a href="${t.url.privacy}">${t.ui.privacy}</a></li><li><a href="${t.url.terms}">${t.ui.terms}</a></li><li><a href="mailto:${t.email}">${t.ui.contact}</a></li><li><a href="${there}" hreflang="${other}" lang="${other}" data-lang="${other}">${t.ui.other}</a></li></ul>
<p class="made">© ${t.copyright} SerenityTech. ${t.footer.made}</p></div></footer>
</body>
</html>
`;
}
