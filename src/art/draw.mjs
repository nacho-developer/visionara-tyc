// Los dibujos de la web. Salen del código de la propia app (`kit.mjs`): los mismos
// paisajes, pétalos y caras, convertidos aquí a SVG.
import {
  EDGE_HEIGHT,
  FACES,
  MOOD_PAPER,
  dayCover,
  lowerPath,
  mix,
  petalPath,
  round,
  sceneTones,
  strokeY,
} from './kit.mjs';

export { MOOD_PAPER, mix, sceneTones };
export const INK = '#2A2238';

/** La sombra del papel: trazos muy tenues bajo cada recorte, sin filtros. */
const SHADOW = ['s1', 's2', 's3'];

function shape({ d, circle, fill, stroke, strokeWidth, opacity, at, flat }) {
  const place = at ? ` transform="translate(${at[0]} ${at[1]})${at[2] ? ` rotate(${at[2]})` : ''}"` : '';
  const body = attrs =>
    circle
      ? `<circle cx="${circle[0]}" cy="${circle[1]}" r="${circle[2]}"${attrs}/>`
      : `<path d="${d}"${attrs}/>`;
  const paint =
    (fill ? ` fill="${fill}"` : ' fill="none"') +
    (stroke ? ` stroke="${stroke}" stroke-width="${round(strokeWidth ?? 1)}"` : '') +
    (opacity == null ? '' : ` opacity="${opacity}"`);
  const shadow = flat || stroke ? '' : SHADOW.map(s => body(` class="${s}"`)).join('');
  const inside = shadow + body(paint);
  return place ? `<g${place}>${inside}</g>` : inside;
}

const pct = n => `${round(n * 1000) / 10}%`;

/**
 * Un paisaje de la app por capas. Cada capa es un SVG suelto para que moverla
 * no obligue a repintar las demás. `front`, las capas que van por delante de lo
 * que haya en la escena (las olas que tapan el móvil). `into` mete algo en una
 * capa, detrás de sus recortes, y `after` lo pone justo encima de ella; `lift` la sube.
 */
export function scene(day, { w, h, x, y, r }, { cls, skip = [], front = [], extra = '', into = {}, after = {}, lift = {} } = {}) {
  const art = dayCover(day, false, { width: w, height: h, focus: { x, y }, r });
  const layer = ({ box, shapes, depth, idle = 'none', reach = 0, phase = 0, pivot }, i) => {
    const [bx, by, bw, bh] = box;
    const up = lift[i] ?? 0;
    const origin = pivot
      ? `;transform-origin:${pct((pivot[0] - bx) / bw)} ${pct((pivot[1] - by) / bh)}`
      : '';
    // La marea va y vuelve por su propio ancho de ola: en partes de la capa.
    const go = idle === 'drift' ? pct(reach / bw) : reach;
    return (
      `<div class="ly" style="left:${pct(bx / w)};top:${pct((by - up) / h)};width:${pct(bw / w)};height:${pct(bh / h)};--d:${round(depth * 100) / 100}">` +
      `<svg viewBox="${box.map(round).join(' ')}" class="${idle}" style="--go:${go};--at:${-round(phase * 10) / 10}${origin}">${into[i] ?? ''}${shapes.map(shape).join('')}</svg></div>${after[i] ?? ''}`
    );
  };
  const pick = test => art.layers.map((l, i) => (skip.includes(i) || !test(i) ? '' : layer(l, i))).join('');
  const wrap = (inside, extraCls = '') =>
    `<div class="scene ${cls}${extraCls}" aria-hidden="true" style="--w:${w};--h:${h}"><div class="land">${inside}</div></div>`;
  return {
    back: wrap(pick(i => !front.includes(i)) + extra),
    front: front.length ? wrap(pick(i => front.includes(i)), ' front') : '',
  };
}

/** El borde rasgado, una vez para toda la página: se reutiliza con `<use>`. */
export function tearSymbol(width = 2880) {
  return (
    `<symbol id="tear" viewBox="0 0 ${width} ${EDGE_HEIGHT}" preserveAspectRatio="xMidYMax slice">` +
    [-11, -8, -5.5]
      .map(up => `<path d="${lowerPath(width, up)}" fill="#140C28" fill-opacity=".05"/>`)
      .join('') +
    `<path d="${lowerPath(width, -3.4)}" fill="#fff" fill-opacity="var(--fibre,.92)"/>` +
    `<path d="${lowerPath(width)}" fill="currentColor"/></symbol>`
  );
}

/** Los trazos de la cara de cada ánimo, en un cuadro de 100. */
export function face(mood, weight = 6) {
  const { lines, solid, accent } = FACES[mood];
  return (
    (lines ? `<path d="${lines}" fill="none" stroke="${INK}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
    (solid ? `<path d="${solid}" fill="${INK}"/>` : '') +
    (accent ? `<path d="${accent.d}" fill="${accent.color}"/>` : '')
  );
}

/** Una cara entera, sobre su papel. */
export const moodSvg = (mood, cls = '') =>
  `<svg viewBox="0 0 100 100" class="face ${cls}" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="${MOOD_PAPER[mood]}"/>${face(mood)}</svg>`;

const PETAL = petalPath(11.8, 37, 26.2);

/** La flor de la semana. `moods`: siete ánimos, `null` si ese día está por llegar. */
export function flower(moods, { mood = 'happy', cls = '', ink = '#FFFBF4', waiting = -1, days = false, color } = {}) {
  const petals = moods
    .map((m, i) => {
      const turn = round((i * 360) / moods.length);
      const isWaiting = i === waiting;
      const fill = m ? (color ?? MOOD_PAPER[m]) : ink;
      const look = m
        ? `fill="${fill}"`
        : isWaiting
          ? `fill="${ink}" fill-opacity=".26" stroke="${ink}" stroke-width="1.1" stroke-dasharray="2.6 2.6"`
          : `fill="${ink}" fill-opacity=".18"`;
      return (
        `<g transform="rotate(${turn})"><g class="petal${isWaiting ? ' waiting' : ''}"${days ? ` data-petal="${i}"` : ''} style="--i:${i}">` +
        (m ? SHADOW.map(s => `<path d="${PETAL}" class="${s}"/>`).join('') : '') +
        `<path d="${PETAL}" class="p" ${look}/></g></g>`
      );
    })
    .join('');
  return (
    `<svg viewBox="-56 -56 112 112" class="flower ${cls}" aria-hidden="true">${petals}` +
    `<circle cy=".8" r="17.6" fill="#000" opacity=".1"/><circle r="15.8" fill="#E3A93B" class="heart"/>` +
    `<g class="mark" transform="translate(-15.8 -15.8) scale(.316)">${mood ? face(mood, 7) : ''}</g></svg>`
  );
}

const leafPath = long =>
  `M0 0 C${round(long * 0.36)} ${round(-long * 0.2)} ${round(long * 0.32)} ${round(-long * 0.76)} 0 ${round(-long)} ` +
  `C${round(-long * 0.32)} ${round(-long * 0.76)} ${round(-long * 0.36)} ${round(-long * 0.2)} 0 0 Z`;

/**
 * Una planta del jardín: el tallo, dos hojas y la flor. Mide `tall` de la
 * tierra al centro de la flor, en unidades del jardín.
 */
export function plant({ moods, mood, head, tall, lean = 1, tones, cls = '', ink }) {
  const w = head * 1.24;
  const h = tall + head * 0.62;
  const cx = w / 2;
  const top = head * 0.62;
  const bend = Math.min(9, tall * 0.07) * lean;
  const long = Math.max(17, Math.min(tall * 0.3, head * 0.42));
  const stem = mix(tones.light, tones.ink, 0.36);
  const leaf = mix(tones.light, tones.ink, 0.22);
  const leaves = [
    [h - tall * 0.36, -56 * lean, long],
    [h - tall * 0.2, 52 * lean, long * 1.1],
  ]
    .map(
      ([y, turn, size]) =>
        `<g transform="translate(${cx} ${round(y)}) rotate(${turn})"><path d="${leafPath(size)}" class="s2"/><path d="${leafPath(size)}" fill="${leaf}"/><path d="M0 -2 V${round(-size * 0.72)}" stroke="${stem}" stroke-width="1.3"/></g>`
    )
    .join('');
  return (
    `<div class="plant ${cls}" style="--w:${round(w)};--h:${round(h)};--lean:${lean}"><svg viewBox="0 0 ${round(w)} ${round(h)}" class="stem" aria-hidden="true">${leaves}` +
    `<path d="M${cx} ${top} C${round(cx + bend)} ${round(top + tall * 0.35)} ${round(cx - bend)} ${round(top + tall * 0.7)} ${cx} ${round(h)}" stroke="${stem}" stroke-width="${round(Math.max(3, head * 0.046))}" stroke-linecap="round" fill="none"/></svg>` +
    `<div class="bloom" style="width:${pct(head / w)}">${flower(moods, { mood, ink })}</div></div>`
  );
}

/** Un trozo de cinta washi, con los extremos en zigzag. */
export function tape(color, w = 92, h = 28) {
  const bite = h * 0.2;
  const teeth = [0, 1, 2, 3, 4].map(i => [i % 2 ? bite : 0, (i * h) / 4]);
  const d =
    `M${teeth.map(([a, y]) => `${round(a)} ${y}`).join(' L')} ` +
    `L${[...teeth].reverse().map(([a, y]) => `${round(w - a)} ${y}`).join(' L')} Z`;
  const stripes = Array.from({ length: Math.round(w / h) + 1 }, (_, i) => {
    const x = (i + 0.6) * h * 0.86;
    return x < w - 4 ? `M${round(x)} 0 L${round(x - h * 0.4)} ${h}` : '';
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" class="tape" aria-hidden="true"><path d="${d}" fill="${color}" opacity=".88"/><path d="${stripes}" stroke="#fff" stroke-width="${round(h * 0.11)}" opacity=".4"/></svg>`;
}
export const TAPES = { sun: '#FFE08A', mint: '#A9DCC6', pink: '#F7B6C6', sky: '#B9C8F5', peach: '#F9C59B' };

/** Una raya a pulso, con una onda larga: no parece hecha con regla. */
export function handLine(width, height = 12) {
  let d = `M2 ${height / 2}`;
  let up = true;
  for (let x = 2; x < width - 2; x += 34) {
    const to = Math.min(width - 2, x + 34);
    d += ` Q${round((x + to) / 2)} ${height / 2 + (up ? -2.2 : 2.2)} ${round(to)} ${height / 2}`;
    up = !up;
  }
  return d;
}

/** El progreso de una meta: puntos por hacer y, encima, el trazo de lápiz. */
export const inkProgress = (part, color, width = 300) =>
  `<svg viewBox="0 0 ${width} 12" class="ink-line" preserveAspectRatio="none" aria-hidden="true"><path d="${handLine(width)}" stroke="var(--rule)" stroke-width="2" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/>` +
  `<path d="${handLine(width)}" pathLength="100" class="drawn" style="--part:${part}" stroke="${color}" stroke-width="3.6" stroke-linecap="round" fill="none"/></svg>`;

/** Una casilla hecha a mano, y su visto. */
export const inkCheck = (color, tally = 0) => {
  const TALLY = ['M8.6 9.6 L8 18.8', 'M12.4 9.4 L12 18.6', 'M16.2 9.6 L15.8 18.8', 'M20 9.4 L19.4 18.6'];
  return (
    `<svg viewBox="0 0 28 28" class="ink-check" style="--c:${color}" aria-hidden="true"><path class="box" d="M5.4 6.6 C9 4.4 18.6 4.2 22 5.6 C23.9 9.4 23.8 18.4 22.3 22 C18 23.8 9.2 23.7 5.9 22.3 C4 18.2 4 10.4 5.4 6.6 Z"/>` +
    (tally ? `<path class="tally" d="${TALLY.slice(0, tally).join(' ')}"/>` : '') +
    `<path class="tick" pathLength="30" d="M8.6 14.4 L13 19 L25 4.6"/></svg>`
  );
};

/** El matasellos de la afirmación del día. */
export const postmark = (day, month) =>
  `<svg viewBox="0 0 93 64" class="postmark" aria-hidden="true"><path d="${[22, 32, 42].map(y => `M2 ${y} q5 -5 10 0 t10 0 t10 0 t10 0`).join(' ')}" class="l"/><circle cx="61" cy="32" r="29" class="l"/><circle cx="61" cy="32" r="23.5" class="l in"/><text x="61" y="36" data-day>${day}</text><text x="61" y="46.5" class="m" data-month>${month}</text></svg>`;

/** La línea del año: un trazo a lápiz con un punto por mes. */
export function yearLine(width = 1000) {
  let d = `M4 ${round(strokeY(4, width))}`;
  for (let x = 14; x <= width - 4; x += 10) d += ` L${x} ${round(strokeY(x, width))}`;
  const dots = Array.from({ length: 13 }, (_, i) => {
    const x = 4 + ((width - 8) * i) / 12;
    return `<circle cx="${round(x)}" cy="${round(strokeY(x, width))}" r="4.5"/>`;
  }).join('');
  return { d, dots, at: part => strokeY(4 + (width - 8) * part, width) };
}
