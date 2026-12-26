// El idioma: quien entra por primera vez con el navegador en español va a la página
// en español. Si alguien lo cambia a mano, se recuerda. A los buscadores no se les toca.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const key = 'visionara-lang';
  const asked = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try {
    if (asked === 'es' || asked === 'en') localStorage.setItem(key, asked);
    saved = localStorage.getItem(key);
  } catch {}
  if (/bot|crawl|spider|slurp|preview|lighthouse|facebookexternalhit|whatsapp/i.test(navigator.userAgent)) return;
  const browser = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
  // Sin elección hecha solo se cambia al llegar de fuera: dentro de la web mandan los enlaces.
  const inside = document.referrer.startsWith(location.origin);
  const want = saved ?? (inside ? root.lang : browser);
  if (want === root.lang) return;
  const other = document.querySelector(`link[hreflang="${want}"]`);
  if (other) location.replace(new URL(other.href).pathname + location.hash);
})();
