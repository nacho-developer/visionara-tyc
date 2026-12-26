// Lo que comparten las páginas: ficheros con huella en el nombre, imágenes con su
// medida y el texto en dorado.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const SRC = dirname(fileURLToPath(import.meta.url));
export const OUT = join(SRC, '../public');

const cache = new Map();

/** Publica un fichero en `/a/` con la huella de lo que contiene y devuelve su dirección. */
export function publish(name, content) {
  const ext = extname(name);
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 8);
  const url = `/a/${name.slice(0, -ext.length)}.${hash}${ext}`;
  mkdirSync(dirname(join(OUT, url)), { recursive: true });
  writeFileSync(join(OUT, url), content);
  return url;
}

/** Una imagen de `src/img`. */
export function asset(name) {
  if (!cache.has(name)) cache.set(name, publish(name, readFileSync(join(SRC, 'img', name))));
  return cache.get(name);
}

const sizes = new Map();
/** Ancho y alto de un WebP, sin abrirlo entero: así la página no baila al cargar. */
function size(name) {
  if (sizes.has(name)) return sizes.get(name);
  const b = readFileSync(join(SRC, 'img', name));
  const kind = b.toString('latin1', 12, 16);
  let box;
  if (kind === 'VP8X') box = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  else if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21);
    box = [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)];
  } else box = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  sizes.set(name, box);
  return box;
}

export function img(name, alt, { cls, style, eager = false } = {}) {
  const [w, h] = size(name);
  return (
    `<img src="${asset(name)}" alt="${alt}" width="${w}" height="${h}"` +
    (cls ? ` class="${cls}"` : '') +
    (style ? ` style="${style}"` : '') +
    (eager ? '' : ' loading="lazy"') +
    ' decoding="async">'
  );
}

/** `*así*` va en dorado. */
export const gold = text => text.replace(/\*(.+?)\*/g, '<em>$1</em>');
export const plain = text => text.replace(/\*/g, '');
export const attr = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
