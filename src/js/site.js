// Lo que se puede tocar en la web. Sin JavaScript se lee todo igual.
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const root = document.documentElement;
  const locale = root.lang === 'es' ? 'es-ES' : 'en-US';

  // El idioma elegido a mano manda sobre el del navegador.
  for (const a of $$('[data-lang]'))
    a.addEventListener('click', () => {
      try {
        localStorage.setItem('visionara-lang', a.dataset.lang);
      } catch {}
    });

  // Cada móvil, a su tienda.
  const ua = navigator.userAgent;
  const os = /android/i.test(ua)
    ? 'android'
    : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
      ? 'ios'
      : '';
  if (os) root.dataset.os = os;
  const store = os && $(`.stores .${os}`);
  for (const a of $$('[data-get]')) {
    if (store) a.href = store.href;
    else {
      const target = $('.download');
      if (target) a.href = `#${target.id}`;
    }
  }
  if (document.body.dataset.go !== undefined && store) location.replace(store.href);

  const days = $$('.day');
  if (!days.length) return;

  // ───────── la barra de la semana
  const bar = $('.bar');
  const beads = $$('[data-bead]');
  let current = -1;
  const mark = i => {
    if (i === current) return;
    current = i;
    beads.forEach((a, n) => {
      a.parentElement.classList.toggle('seen', n <= i);
      if (n === Math.min(i, 6) && i < 7) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  const place = () => {
    const line = innerHeight * 0.55;
    let i = 0;
    days.forEach((d, n) => {
      if (d.getBoundingClientRect().top < line) i = n;
    });
    if (days[6].getBoundingClientRect().bottom < line) i = 7;
    mark(i);
    if (bar) {
      const buttons = $('.mon .stores').getBoundingClientRect().bottom;
      const end = $('.download').getBoundingClientRect().top;
      bar.classList.toggle('away', buttons > 40 || end < innerHeight * 0.75);
    }
  };
  let asked = false;
  const onScroll = () => {
    if (asked) return;
    asked = true;
    requestAnimationFrame(() => {
      asked = false;
      place();
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  place();

  // Fuera de la pantalla no se mueve nada.
  const live = new IntersectionObserver(
    list => list.forEach(e => e.target.classList.toggle('live', e.isIntersecting)),
    { rootMargin: '80px' }
  );
  days.forEach(d => live.observe(d));
  const garden = $('.sun');
  const grow = new IntersectionObserver(
    list => {
      if (!list.some(e => e.isIntersecting)) return;
      garden.classList.add('grown');
      grow.disconnect();
    },
    { threshold: 0.45 }
  );
  grow.observe(garden);

  // ───────── martes: el ánimo de hoy
  const reply = $('.reply');
  const faces = $$('.mood');
  const paintPetal = (petal, color) => {
    const p = $('.p', petal);
    petal.classList.remove('waiting', 'opened');
    p.setAttribute('fill', color);
    for (const a of ['fill-opacity', 'stroke', 'stroke-dasharray', 'stroke-width']) p.removeAttribute(a);
    void petal.getBoundingClientRect();
    petal.classList.add('opened');
  };
  for (const button of faces)
    button.addEventListener('click', () => {
      faces.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      reply.textContent = button.dataset.reply;
      const face = $('.face', button);
      const color = $('circle', face).getAttribute('fill');
      const lines = [...face.children].slice(1).map(n => n.outerHTML).join('');
      for (const flower of $$('.tue .flower')) {
        paintPetal($('[data-petal="1"]', flower), color);
        $('.mark', flower).innerHTML = lines;
      }
      const mine = $$('.mine .petal')[1];
      if (mine) $('.p', mine).setAttribute('fill', color);
      const bead = beads[1];
      $('.disc', bead).setAttribute('fill', color);
      $('.marks', bead).innerHTML = lines;
    });

  // ───────── miércoles: la hora de verdad
  const clock = $('[data-clock]');
  const tick = () => {
    const now = new Date();
    clock.textContent = `${locale === 'en-US' ? now.getHours() % 12 || 12 : now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    $('[data-date]').textContent = new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  };
  tick();
  setInterval(tick, 15000);

  // ───────── jueves: de la voz al papel
  const turn = $('.turn');
  turn.addEventListener('click', () => {
    turn.closest('.write').classList.add('turned');
    turn.textContent = turn.dataset.done;
    turn.disabled = true;
  });

  // ───────── viernes: lo de hoy, y a la cima
  const friday = $('.fri');
  const goals = $$('.goal');
  const left = $('.left');
  for (const goal of goals)
    goal.addEventListener('click', () => {
      const done = goal.getAttribute('aria-pressed') !== 'true';
      goal.setAttribute('aria-pressed', String(done));
      $('small', goal).textContent = done ? goal.dataset.after : goal.dataset.before;
      const line = $('.drawn', goal);
      if (line) {
        line.dataset.from ??= line.style.getPropertyValue('--part');
        line.style.setProperty('--part', done ? goal.dataset.to : line.dataset.from);
      }
      const n = goals.filter(g => g.getAttribute('aria-pressed') === 'true').length;
      friday.style.setProperty('--walk', n ? 14 + (n * 86) / goals.length : 14);
      friday.classList.toggle('arrived', n === goals.length);
      const rest = goals.length - n;
      left.textContent = !rest ? left.dataset.all : rest === 1 ? left.dataset.one : left.dataset.left.replace('{n}', rest);
    });

  // ───────── el año: por dónde vamos
  const now = new Date();
  const start = Date.UTC(now.getFullYear(), 0, 1);
  const total = (Date.UTC(now.getFullYear() + 1, 0, 1) - start) / 864e5;
  const today = (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - start) / 864e5 + 1;
  const words = $('[data-today]');
  words.textContent = words.dataset.today.replace('{n}', today).replace('{total}', total);
  for (const svg of $$('.year-line')) {
    const part = today / total;
    svg.style.setProperty('--now', part * 1000);
    const path = $('.drawn', svg);
    const at = path.getPointAtLength(path.getTotalLength() * part);
    $$('.dots circle', svg).forEach((c, i) => c.classList.toggle('past', i / 12 <= part));
    const pencil = $('.pencil', svg);
    pencil.setAttribute('transform', `translate(${at.x} ${at.y})`);
    pencil.setAttribute('opacity', 1);
  }

  // ───────── el vídeo, solo si se pide
  for (const a of $$('[data-film]'))
    a.addEventListener('click', event => {
      event.preventDefault();
      const frame = $('.film-frame');
      if ($('iframe', frame.parentElement)) return;
      const video = document.createElement('iframe');
      video.src = `https://www.youtube-nocookie.com/embed/${a.dataset.film}?autoplay=1&rel=0&playsinline=1`;
      video.title = a.dataset.title;
      video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      const box = document.createElement('div');
      box.className = 'film-frame';
      box.append(video);
      frame.replaceWith(box);
      box.scrollIntoView({ block: 'center', behavior: 'smooth' });
      video.focus();
    });
})();
