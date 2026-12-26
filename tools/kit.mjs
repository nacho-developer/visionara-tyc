// Vuelve a sacar los dibujos de la app a `src/art/kit.mjs`. Solo hace falta si cambian allí:
//   npm i --no-save esbuild@0.28.2 && node tools/kit.mjs
// Busca la app en ../Visionara; si está en otro sitio: APP=/ruta node tools/kit.mjs
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const { build } = createRequire(import.meta.url)('esbuild');
const root = join(import.meta.dirname, '..');
const app = process.env.APP ?? join(root, '../Visionara');

await build({
  stdin: {
    contents: `
      export { dayCover } from '@/components/home/stage/day-covers';
      export { sceneTones, hill, waves, peak, sparkle, cypress, dot, corona, round } from '@/components/art/paper-scene';
      export { petalPath, mix, MOOD_PAPER, coverTones } from '@/components/art/paper-art';
      export { gardenBack, gardenFront } from '@/components/you/garden-scene';
      export { EDGE_HEIGHT, lowerPath, strokePath, strokeY } from '@/core/boot/tear';
      export { FACES } from '@/components/shared/MoodFace';`,
    resolveDir: root,
  },
  absWorkingDir: root,
  outfile: join(root, 'src/art/kit.mjs'),
  bundle: true,
  format: 'esm',
  target: 'node20',
  legalComments: 'none',
  plugins: [
    {
      name: 'app',
      setup(b) {
        b.onResolve({ filter: /^@\// }, a => {
          const base = join(app, 'src', a.path.slice(2));
          for (const ext of ['', '.ts', '.tsx', '/index.ts']) {
            try {
              readFileSync(base + ext);
              return { path: base + ext };
            } catch {}
          }
          return { path: a.path, namespace: 'empty' };
        });
        // De la cara solo interesan los trazos: el resto es React Native.
        b.onLoad({ filter: /MoodFace\.tsx$/ }, a => {
          const s = readFileSync(a.path, 'utf8');
          const faces = s.slice(s.indexOf('interface Face'), s.indexOf('/**\n * Solo los trazos'));
          return { loader: 'ts', contents: faces.replace('const FACES', 'export const FACES') };
        });
        b.onResolve({ filter: /^(react|expo|lucide)/ }, a => ({ path: a.path, namespace: 'empty' }));
        b.onLoad({ filter: /.*/, namespace: 'empty' }, () => ({ contents: 'module.exports = {}' }));
      },
    },
  ],
});
console.log('src/art/kit.mjs listo');
