// La portada: una semana con Visionara. De lunes a domingo, cada sección lleva el
// paisaje de papel que la app pinta ese día.
import {
  INK,
  MOOD_PAPER,
  TAPES,
  face,
  flower,
  inkCheck,
  inkProgress,
  moodSvg,
  plant,
  scene,
  sceneTones,
  tape,
  yearLine,
} from '../art/draw.mjs';
import { dot, hill, sparkle } from '../art/kit.mjs';
import { qr } from '../art/qr.mjs';
import { asset, img, gold } from '../lib.mjs';
import { layout, storeButtons } from './layout.mjs';

/** Los ánimos de esta semana, de lunes a domingo. El martes lo elige quien visita. */
export const WEEK = ['excited', 'happy', 'tired', 'calm', 'excited', 'happy', 'calm'];
const DAY_CLASS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
/** Día de la semana como lo cuenta la app: 0 es domingo. */
const COVER = [1, 2, 3, 4, 5, 6, 0];

const PIECES = {
  0: [-0.0225, 0.1517, 0.6233], 1: [0.4858, 0.1575, 0.4875], 2: [0.49, 0.47, 0.4992], 3: [0.0275, 0.5517, 0.4842],
  4: [-0.005, 0.85, 0.5492], 5: [0.4683, 0.8292, 0.5325], 6: [0.0275, 1.245, 0.5042], 7: [0.4442, 1.185, 0.5708],
  8: [0.1842, 0.0625, 0.6325], 9: [0.2492, 0.675, 0.5008], 10: [0.3275, 1.615, 0.3442], 11: [0.7958, 0.1058, 0.175],
  12: [0.0142, 1.185, 0.1525], 13: [0.8133, 1.555, 0.1525],
};
/** Cuándo cae cada pieza y de dónde viene: los de la película de la app. */
const LAND = [0, 0.5, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.75, 3, 3.25, 3.5, 2.5, 3.5];
const FROM = [
  [-0.9, -0.5, -22], [1.1, -0.5, 20], [1.1, 0.1, 24], [-1.1, 0.1, -20], [-1.1, 0.3, -24], [1.1, 0.4, 18], [-0.9, 0.9, -20],
  [0.9, 0.9, 22], [0, -1, 0], [0.2, 1.2, 14], [0, 1, 0], [0.9, -0.7, 40], [-1, 0.2, -30], [0.9, 0.7, -40],
];

const pc = n => `${Math.round(n * 1e4) / 100}%`;

function editor(t) {
  const own = t.lang === 'es' ? [8, 9, 10] : [];
  const pieces = Object.entries(PIECES)
    .map(([i, [x, y, w]]) => {
      const [fx, fy, turn] = FROM[i];
      const src = `board/${own.includes(+i) ? 'es/' : ''}p${i}.webp`;
      return img(src, '', {
        cls: 'pc',
        eager: true,
        style: `left:${pc(x)};top:${pc((y * 9) / 16)};width:${pc(w)};--fx:${fx};--fy:${fy};--fr:${turn};--t:${LAND[i]}`,
      });
    })
    .join('');
  return (
    img(`${t.lang}/ed-top.webp`, '', { cls: 'ed-top', eager: true }) +
    `<div class="board">${img('board/kraft.webp', '', { cls: 'kraft', eager: true })}${pieces}</div>` +
    img(`${t.lang}/ed-bottom.webp`, '', { cls: 'ed-bottom', eager: true })
  );
}

const phone = (cls, label, inside) =>
  `<div class="prop phone ${cls}" role="img" aria-label="${label}"><div class="screen">${inside}<i class="isle"></i></div></div>`;

const print = (cls, photo, label, color) =>
  `<figure class="prop print ${cls}">${img(`photo/${photo}.webp`, '', { eager: true })}<figcaption>${label}</figcaption>${tape(color)}</figure>`;

const props = inside => `<div class="scene props"><div class="land">${inside}</div></div>`;

function day(i, t, { art = '', front = '', inside, next, cls = '', title }) {
  const id = t.ids[i];
  return (
    `<section class="day ${DAY_CLASS[i]} ${cls}" id="${id}" data-day="${i}" style="--next:var(--${next})" aria-labelledby="${id}-t">` +
    art +
    `<div class="in"><header class="say"><p class="date">${t.days[i]}</p>` +
    (i === 0 ? `<h1 id="${id}-t">${gold(title)}</h1>` : `<h2 id="${id}-t">${gold(title)}</h2>`) +
    inside +
    `</div>` +
    front +
    `<svg class="tear" aria-hidden="true"><use href="#tear"/></svg></section>`
  );
}

/** El mismo paisaje para pantallas anchas y estrechas. */
function art(dayIndex, wide, tall, options = {}) {
  const a = scene(COVER[dayIndex], wide, { cls: 'wide', ...options, ...options.wide });
  const b = scene(COVER[dayIndex], tall, { cls: 'tall', ...options, ...options.tall });
  return { back: a.back + b.back, front: a.front + b.front };
}

/** Una capa suelta de un paisaje, dibujada con las medidas de su escena. */
const loose = (w, h, inside, cls = '') =>
  `<div class="ly ${cls}" style="inset:0;--d:.3"><svg viewBox="0 0 ${w} ${h}">${inside}</svg></div>`;

// ───────── lunes
function monday(t) {
  const h = t.hero;
  const a = art(0, { w: 1000, h: 625, x: 742, y: 300, r: 104 }, { w: 440, h: 760, x: 220, y: 432, r: 88 });
  return day(0, t, {
    title: h.title,
    next: 'tue',
    art:
      a.back +
      props(
        phone('editor', h.phone, editor(t)) +
          print('one', 'santorini-wide', h.prints[0], TAPES.sun) +
          print('two', 'keys', h.prints[1], TAPES.pink) +
          print('three', 'convertible-wide', h.prints[2], TAPES.sky)
      ),
    inside:
      `<p class="lead">${h.text}</p>${storeButtons(t)}<p class="note">${h.note}</p></header>` +
      `<p class="hand cue"><a href="#${t.ids[1]}">${h.cue}<svg viewBox="0 0 26 34" aria-hidden="true"><path d="M14 2 C10 12 17 20 12 31 M3.5 22.5 C6.5 25 9.5 28 12 31.5 C14.5 28 18 25.5 22.5 24"/></svg></a></p><div class="room"></div>`,
  });
}

// ───────── martes
function tuesday(t) {
  const s = t.tuesday;
  const aboard = (x, y, r) => {
    const size = r * 2.24;
    return flower([WEEK[0], null, null, null, null, null, null], { mood: null, waiting: 1, days: true, cls: 'week' }).replace(
      '<svg ',
      `<svg x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" `
    );
  };
  const wide = { w: 1000, h: 625, x: 606, y: 430, r: 70 };
  const tall = { w: 440, h: 700, x: 338, y: 474, r: 64 };
  const a = art(1, wide, tall, {
    front: [3, 4],
    lift: { 0: 24, 2: 24 },
    wide: { into: { 2: aboard(wide.x, wide.y, wide.r) } },
    tall: { into: { 2: aboard(tall.x, tall.y, tall.r) } },
  });
  const moods = Object.entries(s.moods)
    .map(
      ([mood, [name, reply]]) =>
        `<button type="button" class="mood" data-mood="${mood}" data-reply="${reply}" aria-pressed="false">${moodSvg(mood)}<span>${name}</span></button>`
    )
    .join('');
  return day(1, t, {
    title: s.title,
    next: 'wed',
    art: a.back + props(phone('home', s.phone, img(`${t.lang}/home.webp`, ''))),
    front: a.front,
    inside:
      `<p class="lead">${s.text}</p></header>` +
      `<div class="ask"><p class="q" id="ask">${s.question} <span class="hand">${s.hint}</span></p>` +
      `<div class="moods" role="group" aria-labelledby="ask">${moods}</div><p class="reply" role="status"></p></div><div class="room"></div>`,
  });
}

// ───────── miércoles
function wednesday(t) {
  const s = t.wednesday;
  const tones = sceneTones(3, false);
  const stars = (w, h, list) =>
    list
      .map(([x, y, size, big]) => {
        const one = big ? sparkle(x * w, y * h, size, tones.ink) : dot(x * w, y * h, size, tones.glow);
        return one.circle
          ? `<circle cx="${one.circle[0]}" cy="${one.circle[1]}" r="${one.circle[2]}" fill="${one.fill}"/>`
          : `<path d="${one.d}" transform="translate(${one.at[0]} ${one.at[1]})" fill="${one.fill}"/>`;
      })
      .join('');
  const W = [
    [0.05, 0.42, 1.6], [0.09, 0.2, 5, 1], [0.13, 0.55, 1.8], [0.19, 0.3, 1.5], [0.24, 0.62, 4, 1], [0.3, 0.44, 1.7], [0.35, 0.24, 1.4],
    [0.66, 0.3, 1.6], [0.7, 0.5, 4.5, 1], [0.76, 0.42, 1.6], [0.93, 0.46, 1.8], [0.96, 0.22, 5, 1], [0.9, 0.62, 1.5], [0.62, 0.2, 1.8], [0.42, 0.14, 3.5, 1],
  ];
  const T = [
    [0.06, 0.1, 1.6], [0.93, 0.19, 5, 1], [0.05, 0.3, 4.5, 1], [0.95, 0.42, 1.7], [0.08, 0.5, 1.5], [0.9, 0.56, 4, 1], [0.1, 0.62, 3.5, 1], [0.3, 0.04, 1.5], [0.7, 0.08, 1.6],
  ];
  const a = art(
    2,
    { w: 1000, h: 625, x: 868, y: 172, r: 54 },
    { w: 440, h: 760, x: 394, y: 300, r: 29 },
    {
      skip: [0, 1],
      wide: { extra: loose(1000, 625, stars(1000, 625, W), 'stars') },
      tall: { extra: loose(440, 760, stars(440, 760, T), 'stars') },
    }
  );
  const board = img(`${t.lang}/board.webp`, '');
  const lock =
    img(`${t.lang}/board-blur.webp`, '', { cls: 'blur' }) +
    `<div class="lock"><p class="lock-date" data-date>${new Intl.DateTimeFormat(t.date, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(2027, 0, 1, 12))}</p><p class="lock-clock" data-clock>9:41</p>${board}</div>`;
  return day(2, t, {
    title: s.title,
    next: 'thu',
    cls: 'mid',
    art:
      a.back +
      props(
        phone('locked', s.phone, lock) +
          `<div class="prop widget w-vision"><div class="w-photo">${img(`${t.lang}/board.webp`, '')}</div><div class="w-text"><p>${s.widget}</p><b>5/8</b><i class="meter"><i></i></i></div></div>` +
          `<div class="prop widget w-streak"><div><p><b>18</b> ${s.streak}</p><p>${s.streakNote}<small>${s.best}</small></p></div>${flower(Array(7).fill('happy'), { mood: null, cls: 'plain', color: '#6355C9' })}</div>` +
          `<div class="prop widget w-quote"><p>${s.quote}</p>${flower(Array(7).fill(null), { mood: null, cls: 'ghost' })}</div>`
      ),
    front: a.front,
    inside: `<p class="lead">${s.text}</p></header><div class="room"></div>`,
  });
}

// ───────── jueves
function thursday(t) {
  const s = t.thursday;
  // En la punta de la rama, la flor de la semana: ya van cuatro pétalos.
  const spot = ({ w, h, x, y, r }) =>
    `<div class="ly tip" style="left:${pc((x - r) / w)};top:${pc((y - r) / h)};width:${pc((r * 2) / w)};aspect-ratio:1;--d:.2">${flower([...WEEK.slice(0, 4), null, null, null], { mood: 'calm' })}</div>`;
  const wide = { w: 1000, h: 625, x: 905, y: 74, r: 48 };
  const a = art(3, wide, { w: 440, h: 900, x: 404, y: 430, r: 46 }, { skip: [0], wide: { extra: spot(wide) } });
  const words = s.spoken
    .split(' ')
    .map((w, i) => `<span style="--i:${i}">${w}</span>`)
    .join(' ');
  const wave = [5, 9, 14, 8, 17, 22, 13, 9, 19, 26, 15, 10, 21, 28, 18, 11, 7, 16, 24, 14, 20, 27, 12, 8, 17, 23, 13, 6, 11, 18, 9, 5];
  const chat = s.chat
    .map(([who, text], i) => `<li class="${who}" style="--i:${i}">${text}</li>`)
    .join('');
  return day(3, t, {
    title: s.title,
    next: 'fri',
    art: a.back,
    inside:
      `<p class="lead">${s.text}</p></header>` +
      `<div class="write"><div class="sheet"><p class="sheet-top">${moodSvg('calm')}<b>${s.mood}</b><time>${s.saved}</time></p>` +
      `<div class="lines">${s.entry.map(p => `<p>${p}</p>`).join('')}<p class="spoken" id="spoken">${words}</p></div></div>` +
      `<div class="audio">${tape(TAPES.sun)}<p class="audio-top"><span class="dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11.5a6 6 0 0 0 12 0M12 17.5V21" /></svg></span><b>${s.audio}</b><span>0:12</span></p>` +
      `<svg class="wave" viewBox="0 0 ${wave.length * 8} 32" preserveAspectRatio="none" aria-hidden="true">${wave.map((v, i) => `<path d="M${i * 8 + 4} ${16 - v / 2}v${v}" style="--i:${i}"/>`).join('')}</svg>` +
      `<button type="button" class="turn" aria-controls="spoken" data-done="${s.turned}">${s.turn}</button></div></div>` +
      `<div class="talk"><h3>${s.chatTitle}</h3><p>${s.chatText}</p>` +
      `<div class="chat"><p class="chat-top"><span class="ai" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5c.8 4.6 2.9 6.7 7.5 7.5-4.6.8-6.7 2.9-7.5 7.5-.8-4.6-2.9-6.7-7.5-7.5 4.6-.8 6.7-2.9 7.5-7.5zM19 16.5c.3 1.7 1 2.4 2.5 2.7-1.5.3-2.2 1-2.5 2.7-.3-1.7-1-2.4-2.5-2.7 1.5-.3 2.2-1 2.5-2.7z"/></svg></span><b>${s.chatName}</b><small>${s.chatSub}</small></p><ul>${chat}</ul><p class="chat-note">${s.chatNote}</p></div></div>`,
  });
}

// ───────── viernes
function friday(t) {
  const s = t.friday;
  const climb = (w, h, d, [fx, fy], cls) =>
    `<div class="ly climb" style="inset:0;--d:.34"><svg viewBox="0 0 ${w} ${h}"><path d="${d}" pathLength="100" class="todo"/><path d="${d}" pathLength="100" class="walked"/>` +
    `<g class="flag" style="transform-origin:${fx}px ${fy}px"><path d="M${fx} ${fy + 3}V${fy - 40}" class="pole"/><path d="M${fx} ${fy - 39} c8 -5 16 5 29 -1 c-4 6 -3 12 1 18 c-13 5 -21 -4 -30 0z" class="cloth"/></g></svg></div>`;
  const extra = `<p class="prop hand summit">${s.summit}</p>`;
  const a = art(4, { w: 1000, h: 625, x: 706, y: 176, r: 66 }, { w: 440, h: 560, x: 316, y: 236, r: 48 }, {
    wide: {
      extra,
      after: {
        2: climb(1000, 625, 'M786 522 C 774 470 596 492 602 430 C 607 376 722 396 712 340 C 706 306 654 312 660 244', [660, 240]),
      },
    },
    tall: {
      extra,
      after: { 2: climb(440, 560, 'M388 480 C 376 430 236 452 246 398 C 254 356 318 372 312 332 C 308 312 288 312 290 286', [290.4, 283]) },
    },
  });
  const goals = s.goals
    .map((g, i) => {
      const mark =
        g.kind === 'check'
          ? inkCheck(g.color, g.tally)
          : `<svg viewBox="0 0 30 30" class="ink-plus" style="--c:${g.color}" aria-hidden="true"><circle cx="15" cy="15" r="13.5"/><path d="M15.2 8.8 C14.9 13 15.3 17 14.9 21.2 M8.8 15.2 C13 14.7 17 15.3 21.2 14.8"/></svg>`;
      return (
        `<li><button type="button" class="goal ${g.kind}" aria-pressed="false" data-before="${g.before}" data-after="${g.after}"${g.to ? ` data-to="${g.to}"` : ''}>${mark}` +
        `<span class="g-text"><b>${g.title}</b><small>${g.before}</small>${g.from ? inkProgress(g.from, g.color) : ''}</span></button></li>`
      );
    })
    .join('');
  return day(4, t, {
    title: s.title,
    next: 'sat',
    art: a.back,
    inside:
      `<p class="lead">${s.text}</p></header>` +
      `<div class="goals-card"><p class="g-top"><b>${s.board}</b><span class="left" role="status" data-left="${s.left[0]}" data-one="${s.left[1]}" data-all="${s.left[2]}">${s.left[0].replace('{n}', 3)}</span></p><ul>${goals}</ul><p class="hand">${s.hint}</p></div>` +
      `<div class="room"></div>`,
  });
}

// ───────── sábado
function saturday(t) {
  const s = t.saturday;
  const a = art(5, { w: 1000, h: 625, x: 500, y: 372, r: 92 }, { w: 440, h: 760, x: 220, y: 420, r: 78 });
  const boards = Object.entries(s.boards)
    .map(
      ([theme, name], i) =>
        `<li style="--n:${i}"><figure>${img(`${t.lang}/t-${theme}.webp`, s.alt.replace('{theme}', name))}<figcaption class="strip">${name}</figcaption>${tape(Object.values(TAPES)[i])}</figure></li>`
    )
    .join('');
  return day(5, t, {
    title: s.title,
    next: 'sun',
    cls: 'mid',
    art: a.back,
    inside: `<p class="lead">${s.text}</p></header><ul class="wall" tabindex="0" aria-label="${s.title.replace(/\*/g, '')}">${boards}</ul>`,
  });
}

// ───────── domingo
function sunday(t) {
  const s = t.sunday;
  const tones = sceneTones(0, false);
  const soil = (w, h, top) => {
    const g = hill(w * 0.56, h - top, w * 2.1, tones.deep);
    return loose(w, h, `<circle cx="${g.circle[0]}" cy="${g.circle[1]}" r="${g.circle[2]}" fill="${g.fill}"/>`);
  };
  const a = art(6, { w: 1000, h: 625, x: 742, y: 232, r: 78 }, { w: 440, h: 620, x: 296, y: 306, r: 50 });
  const p = (cls, moods, mood, head, tall, lean) => plant({ moods, mood, head, tall, lean, tones, cls: `prop ${cls}` });
  const garden =
    p('p1', ['happy', 'calm', 'happy', null, 'tired', 'happy', 'excited'], 'happy', 84, 74, 1) +
    p('p2', ['calm', 'sad', 'calm', 'happy', 'neutral', 'calm', 'tired'], 'calm', 92, 116, -1) +
    p('p3', ['excited', 'happy', 'excited', 'calm', 'happy', null, 'happy'], 'excited', 88, 84, 1) +
    p('p4', ['happy', 'anxious', 'calm', 'happy', 'angry', 'happy', 'calm'], 'happy', 84, 98, -1) +
    `<div class="prop yours">${plant({ moods: WEEK, mood: WEEK[6], head: 150, tall: 168, lean: 1, tones, cls: 'mine' })}<p class="hand">${s.yours}</p></div>`;
  return day(6, t, {
    title: s.title,
    next: 'paper',
    art: a.back + props(garden),
    front: `<div class="scene wide front">${`<div class="land">${soil(1000, 625, 62)}</div>`}</div><div class="scene tall front"><div class="land">${soil(440, 620, 58)}</div></div>`,
    inside: `<p class="lead">${s.text}</p>${storeButtons(t)}</header><div class="room"></div>`,
  });
}

// ───────── papel blanco
function year(t) {
  const s = t.year;
  const line = (width, cls) => {
    const { d, dots } = yearLine(width);
    return (
      `<svg class="year-line ${cls}" viewBox="0 0 ${width} 34" aria-hidden="true"><path d="${d}" pathLength="1000" class="todo"/><path d="${d}" pathLength="1000" class="drawn"/><g class="dots">${dots}</g>` +
      `<g class="pencil" opacity="0"><g transform="rotate(38)"><path d="M0 0l-4.5 -10h9z" fill="#F4D9B0"/><path d="M0 0l-1.7 -3.7h3.4z" fill="#2A2238"/><path d="M-4.5 -10h9v-26h-9z" fill="#E58B7B"/><path d="M-1.5 -10h3v-26h-3z" fill="#F2A797"/><path d="M-4.5 -36h9v-5h-9z" fill="#C9C2D6"/><path d="M-4.5 -41h9v-3a4 4 0 0 0 -9 0z" fill="#F7B6C6"/></g></g></svg>`
    );
  };
  return (
    `<section class="year paper" id="${t.lang === 'es' ? 'video' : 'film'}" aria-labelledby="year-t"><div class="in">` +
    line(1000, 'wide') +
    line(360, 'tall') +
    `<div class="year-text"><h2 id="year-t">${gold(s.title)}</h2><p class="lead"><span class="today" data-today="${s.today}"></span> ${s.text}</p>` +
    `<a class="button play" href="https://www.youtube.com/watch?v=${s.video}" data-film="${s.video}" data-title="${s.frame}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>${s.play}<span>${s.length}</span></a><p class="fine">${s.note}</p></div>` +
    `<div class="film"><a class="film-frame" href="https://www.youtube.com/watch?v=${s.video}" data-film="${s.video}" data-title="${s.frame}" tabindex="-1" aria-hidden="true">${img(`${t.lang}/film.webp`, '')}<i class="play-dot"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></i></a>${tape(TAPES.mint)}</div>` +
    `</div></section>`
  );
}

const FACT_ART = [
  // Una casa, un sí, una llave y una puerta: a pulso, como las marcas de la app.
  'M5.2 13.8 C9 10.4 12.5 6.8 16.2 3.8 C19.5 7 23 10.3 27 13.6 M8 12.5 C7.7 17 8 22 7.8 27 C13 27.5 19 27.3 24.3 26.9 C24.5 22 24.2 17.5 24.4 12.6 M13.5 27 C13.7 23.5 13.3 20.8 13.6 18.2 C15.2 17.8 17 17.8 18.7 18.1 C18.9 21 18.6 24 18.8 27',
  'M5 7.5 C11 5.7 21 5.8 27 7.3 C28.3 11.5 28.2 16.5 27.2 20.8 C22 22 17.5 22 13.5 21.6 C11.5 23.5 9.8 25.2 7.3 26.8 C7.8 24.8 7.9 23 7.7 21.2 C6 21 5 20.6 4.6 20 C3.7 15.8 3.9 11.5 5 7.5 Z M11 14 L14.8 17.6 L21.5 10.5',
  'M8.2 14.5 C13 13.6 19 13.6 24 14.3 C25 18.5 25 23 24.2 27.2 C19 28.2 13 28.2 8 27.3 C7 23 7.2 18.5 8.2 14.5 Z M11.2 14 C11 9.5 11.5 4.6 16.2 4.4 C20.8 4.5 21.2 9.3 21 13.8 M16 19 C15.9 20.5 16.2 22 16 23.5',
  'M7.5 28 C7.2 20.5 7.6 12.5 7.4 5 C12.5 4.2 19 4.3 24.5 4.9 C24.2 12.5 24.7 20.5 24.4 28 M4 28.2 C12 27.7 20 28.5 28 28 M20 16 C20.3 16.7 20.1 17.3 20.2 17.9',
];

function privacy(t) {
  const s = t.privacy;
  return (
    `<section class="yours-only paper" id="${t.lang === 'es' ? 'privacidad' : 'privacy'}" aria-labelledby="priv-t"><div class="in"><h2 id="priv-t">${gold(s.title)}</h2><ul class="facts">` +
    s.facts
      .map(
        ([title, text], i) =>
          `<li><svg viewBox="0 0 32 32" aria-hidden="true"><path d="${FACT_ART[i]}"/></svg><h3>${title}</h3><p>${text}</p></li>`
      )
      .join('') +
    `</ul><p class="honest">${s.honest} <a href="${t.url.privacy}">${s.link}</a></p></div></section>`
  );
}

function faq(t) {
  const s = t.faq;
  return (
    `<section class="faq paper" id="${t.lang === 'es' ? 'preguntas' : 'questions'}" aria-labelledby="faq-t"><div class="in"><h2 id="faq-t">${s.title}</h2><div class="qs">` +
    s.items
      .map(
        ([q, a]) =>
          `<details name="faq"><summary>${q}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8.2 1.8 C7.9 6 8.3 10 7.9 14.2" class="v"/><path d="M1.8 8.2 C6 7.7 10 8.3 14.2 7.8"/></svg></summary><p>${a}</p></details>`
      )
      .join('') +
    `<p><a class="more" href="${t.url.help}">${s.more}</a></p></div></div></section>`
  );
}

function download(t) {
  const s = t.download;
  return (
    `<section class="download" id="${t.lang === 'es' ? 'descargar' : 'download'}" aria-labelledby="dl-t"><svg class="tear up" aria-hidden="true"><use href="#tear"/></svg><div class="in">` +
    `<div><h2 id="dl-t">${gold(s.title)}</h2><p class="lead">${s.text}</p>${storeButtons(t)}</div>` +
    `<figure class="qr"><svg viewBox="-2 -2 ${qr.size + 4} ${qr.size + 4}" role="img" aria-label="${s.qr}" shape-rendering="crispEdges"><path d="${qr.d}" fill="${INK}"/></svg><figcaption class="hand">${s.scan}</figcaption>${tape(TAPES.pink)}</figure>` +
    `</div></section>`
  );
}

/** La barra de la semana: un pétalo… aquí, una cara por cada día que ya has pasado. */
function weekBar(t) {
  const beads = t.days
    .map(
      (name, i) =>
        `<li><a href="#${t.ids[i]}" data-bead="${i}" aria-label="${name}: ${t.topics[i]}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="wait"/><g class="on"><circle cx="50" cy="50" r="50" fill="${MOOD_PAPER[WEEK[i]]}" class="disc"/><g class="marks">${face(WEEK[i])}</g></g></svg><span aria-hidden="true">${t.letters[i]}</span></a></li>`
    )
    .join('');
  return `<nav class="bar" aria-label="${t.ui.week}"><ol>${beads}</ol><a class="button small" href="${t.url.get}" data-get>${t.ui.get}</a></nav>`;
}

export function landing(t) {
  const main =
    monday(t) + tuesday(t) + wednesday(t) + thursday(t) + friday(t) + saturday(t) + sunday(t) + year(t) + privacy(t) + faq(t) + download(t);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Visionara',
    description: t.description,
    url: t.canonical,
    image: `${t.origin}${asset('icon-512.png')}`,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'iOS 16.4, Android 7',
    inLanguage: ['en', 'es', 'ar', 'de', 'fr', 'hi', 'it', 'ja', 'ko', 'nl', 'pt', 'ro', 'ru', 'tr', 'zh'],
    offers: { '@type': 'Offer', price: '0', priceCurrency: t.lang === 'es' ? 'EUR' : 'USD' },
    author: { '@type': 'Organization', name: 'SerenityTech', email: 'visionara.app@gmail.com' },
    sameAs: [t.stores.ios, t.stores.android],
  };
  return layout(t, { page: 'home', title: t.title, description: t.description, main, bar: weekBar(t), cls: 'landing', ld, tint: '#5646BD' });
}
