// Vista previa en http://localhost:4173: `npm run dev`. Reconstruye al recargar.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';

const root = join(import.meta.dirname, 'public');
const port = Number(process.env.PORT ?? 4173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.xml': 'application/xml', '.ico': 'image/png' };
const headers = JSON.parse(readFileSync(join(import.meta.dirname, 'firebase.json'))).hosting.headers.find(h => h.source === '**').headers;

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '') || '/index';
  if (!extname(path) && !process.env.STILL) execFileSync('node', [join(import.meta.dirname, 'build.mjs')]);
  const file = [path, `${path}.html`].map(p => join(root, p)).find(p => existsSync(p) && statSync(p).isFile());
  for (const { key, value } of headers) if (key !== 'Strict-Transport-Security') res.setHeader(key, value.replace(/;?\s*upgrade-insecure-requests/, ''));
  res.statusCode = file ? 200 : 404;
  const body = file ?? join(root, '404.html');
  res.setHeader('Content-Type', types[extname(body)] ?? 'application/octet-stream');
  res.end(existsSync(body) ? readFileSync(body) : 'No está');
}).listen(port, () => console.log(`http://localhost:${port}`));
