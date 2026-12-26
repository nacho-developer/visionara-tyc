// Construye la web en `public/`: `npm run build`. Node a secas, sin dependencias.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { OUT, SRC, publish } from './src/lib.mjs';
import en from './src/content/en.mjs';
import es from './src/content/es.mjs';
import { landing } from './src/pages/landing.mjs';
import { extras } from './src/pages/extras.mjs';

const ORIGIN = 'https://visionara.web.app';
const LANGS = { en, es };
const PATHS = {
  en: { home: '/', help: '/support', privacy: '/privacy', terms: '/terms', get: '/get' },
  es: { home: '/es', help: '/es/ayuda', privacy: '/es/privacidad', terms: '/es/terminos', get: '/es/descargar' },
};
const IOS = 'https://apps.apple.com/app/id6755433504';
const ANDROID = 'https://play.google.com/store/apps/details?id=com.nachodev130.visionara&referrer=utm_source%3Dvisionara_web%26utm_medium%3Dwebsite';

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const read = path => readFileSync(join(SRC, path));
const fonts = {};
for (const file of readdirSync(join(SRC, 'fonts')).filter(f => f.endsWith('.woff2')))
  fonts[file] = publish(file, read(`fonts/${file}`));
const css = publish(
  'site.css',
  read('css/site.css')
    .toString()
    .replace(/url\('fonts\/([^']+)'\)/g, (_, file) => `url('${fonts[file]}')`)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\s*([{};,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim()
);
const js = { lang: publish('lang.js', read('js/lang.js')), site: publish('site.js', read('js/site.js')) };

const write = (url, html) => {
  const path = join(OUT, url === '/' ? 'index.html' : url === '/es' ? 'es.html' : `${url}.html`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
};

const index = [];
for (const [lang, content] of Object.entries(LANGS)) {
  const t = {
    ...content,
    origin: ORIGIN,
    canonical: `${ORIGIN}${PATHS[lang].home}`,
    url: PATHS[lang],
    otherUrl: PATHS[lang === 'es' ? 'en' : 'es'],
    other: LANGS[lang === 'es' ? 'en' : 'es'],
    stores: { ios: IOS, android: ANDROID },
    email: 'visionara.app@gmail.com',
    copyright: 2026,
    css,
    js,
    fonts: { title: fonts['dm-serif.woff2'] },
  };
  write(t.url.home, landing(t));
  for (const [page, html] of Object.entries(extras(t))) write(t.url[page] ?? `/${page}`, html);
  index.push(...['home', 'help', 'privacy', 'terms'].map(page => ({ page, lang })));
}

const line = ({ page, lang }) =>
  `<url><loc>${ORIGIN}${PATHS[lang][page]}</loc>` +
  ['en', 'es'].map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${ORIGIN}${PATHS[l][page]}"/>`).join('') +
  `</url>`;
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${index.map(line).join('\n')}\n</urlset>\n`
);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
cpSync(join(SRC, '../github-pages/app-ads.txt'), join(OUT, 'app-ads.txt'));
cpSync(join(SRC, 'fonts/OFL.txt'), join(OUT, 'a/fonts-license.txt'));
cpSync(join(SRC, 'img/icon-32.png'), join(OUT, 'favicon.ico'));
console.log(`public/ lista: ${index.length} páginas en el mapa`);
