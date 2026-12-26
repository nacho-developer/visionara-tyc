// La ayuda, la privacidad y los términos (sus textos están en `src/content/*/*.md`),
// la página que lleva a cada móvil a su tienda y la de «no encontrado».
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INK, TAPES, flower, scene, tape } from '../art/draw.mjs';
import { qr } from '../art/qr.mjs';
import { SRC, gold, plain } from '../lib.mjs';
import { parse } from '../md.mjs';
import { WEEK } from './landing.mjs';
import { layout, storeButtons } from './layout.mjs';

/** El paisaje de cada portada: el día de la app que lo pinta y el color de su cielo. */
const COVERS = {
  help: { day: 1, sky: 'mon', tint: '#5646BD', wide: [812, 142, 70], tall: [366, 96, 49] },
  privacy: { day: 3, sky: 'wed', tint: '#27406F', wide: [812, 142, 34], tall: [394, 92, 22] },
  terms: { day: 4, sky: 'thu', tint: '#2F6B57', wide: [812, 142, 50], tall: [398, 214, 25], bloom: true },
};

function cover({ day, wide, tall, bloom }) {
  const at = (cls, w, [x, y, size]) => {
    const art = scene(day, { w, h: 330, x, y, r: size }, { cls, skip: bloom ? [0] : [] }).back;
    if (!bloom) return art;
    const pct = n => `${(n * 100).toFixed(2)}%`;
    const head = `<div class="ly" style="left:${pct((x - size) / w)};top:${pct((y - size) / 330)};width:${pct((size * 2) / w)};aspect-ratio:1">${flower(WEEK, { mood: 'calm' })}</div>`;
    return art.replace(/<\/div><\/div>$/, `${head}</div></div>`);
  };
  return at('wide', 1000, wide) + at('tall', 440, tall);
}

function doc(t, page) {
  const text = parse(readFileSync(join(SRC, `content/${t.lang}/${page}.md`), 'utf8'), {
    email: t.email,
    help: t.url.help,
    privacy: t.url.privacy,
  });
  const { sky, tint } = COVERS[page];
  const date =
    text.date &&
    new Intl.DateTimeFormat(t.date, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${text.date}T00:00:00Z`));
  const main =
    `<header class="cover" style="--sky:var(--${sky})">${cover(COVERS[page])}<div class="in"><h1>${gold(text.heading)}</h1><p class="lead">${text.lead}</p>` +
    (date ? `<p class="note"><time datetime="${text.date}">${t.pages.updated.replace('{date}', date)}</time></p>` : '') +
    `</div><svg class="tear" aria-hidden="true"><use href="#tear"/></svg></header>` +
    `<div class="in prose"><nav class="toc" aria-labelledby="toc"><p id="toc">${t.pages.contents}</p><ul>${text.toc.map(([name, id]) => `<li><a href="#${id}">${name}</a></li>`).join('')}</ul></nav>` +
    `<div class="body">${text.note ? `<aside class="short">${text.note}${tape(TAPES.pink)}</aside>` : ''}${text.body}</div></div>`;
  return layout(t, { page, title: `${text.title} · Visionara`, description: text.description, main, cls: `doc ${page}`, tint });
}

/** El barco de papel del martes, sin nadie a bordo. */
function adrift() {
  const boat = (x, y, r) =>
    flower([null, null, null, null, null, null, null], { mood: 'neutral', days: true, cls: 'week' }).replace(
      '<svg ',
      `<svg x="${x - r * 1.12}" y="${y - r * 1.12}" width="${r * 2.24}" height="${r * 2.24}" `
    );
  const wide = { w: 1000, h: 625, x: 728, y: 390, r: 92 };
  const tall = { w: 440, h: 700, x: 236, y: 452, r: 84 };
  const at = (box, cls) => scene(2, box, { cls, front: [3, 4], lift: { 0: 26, 2: 26 }, into: { 2: boat(box.x, box.y, box.r) } });
  const [a, b] = [at(wide, 'wide'), at(tall, 'tall')];
  return { back: a.back + b.back, front: a.front + b.front };
}

/** Sale con cualquier dirección que no exista, así que habla los dos idiomas. */
function notFound(t) {
  const art = adrift();
  const say = (s, lang, home, tag) =>
    `<div lang="${lang}"><${tag}>${gold(s.title)}</${tag}><p class="lead">${s.text}</p><p><a class="button" href="${home}">${s.back}</a></p></div>`;
  const main =
    `<section class="lost">${art.back}<div class="in">${say(t.notFound, 'en', t.url.home, 'h1')}${say(t.other.notFound, 'es', t.otherUrl.home, 'h2')}</div>${art.front}</section>`;
  return layout(t, { page: '404', title: `${plain(t.notFound.title)} · Visionara`, description: t.notFound.text, main, cls: 'plain', tint: '#1F6A78', index: false });
}

/** Adonde lleva el código QR: abre la tienda del móvil que lo lee. */
function get(t) {
  const art = scene(1, { w: 1000, h: 625, x: 742, y: 300, r: 104 }, { cls: 'wide' }).back + scene(1, { w: 440, h: 760, x: 220, y: 470, r: 88 }, { cls: 'tall' }).back;
  const main =
    `<section class="lost get">${art}<div class="in"><h1>${gold(t.get.title)}</h1><p class="lead">${t.get.text}</p>${storeButtons(t)}</div>` +
    `<figure class="qr"><svg viewBox="-2 -2 ${qr.size + 4} ${qr.size + 4}" role="img" aria-label="${t.download.qr}" shape-rendering="crispEdges"><path d="${qr.d}" fill="${INK}"/></svg><figcaption class="hand">${t.download.scan}</figcaption>${tape(TAPES.pink)}</figure></section>`;
  return layout(t, { page: 'get', title: t.get.page, description: t.description, main, cls: 'plain', tint: '#5646BD', index: false, go: true });
}

export const extras = t => ({
  help: doc(t, 'help'),
  privacy: doc(t, 'privacy'),
  terms: doc(t, 'terms'),
  get: get(t),
  ...(t.lang === 'en' && { 404: notFound(t) }),
});
