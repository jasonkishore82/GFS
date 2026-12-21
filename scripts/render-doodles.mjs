// Renders every doodle to public/doodles/<id>.png (still frame, transparent background),
// so other tools, such as Google Docs, can use the pictures from the live site:
//   https://jasonkishore82.github.io/GFS/doodles/<id>.png
// Run with: npm run doodles
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { Resvg } from '@resvg/resvg-js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = join(root, 'node_modules', '.cache', 'gfs-doodles');
const out = join(root, 'public', 'doodles');

await build({
  root,
  logLevel: 'warn',
  build: { ssr: join(root, 'scripts', 'doodle-markup.jsx'), outDir: tmp, emptyOutDir: true },
});
const { doodleSvgs } = await import(pathToFileURL(join(tmp, 'doodle-markup.js')).href);

mkdirSync(out, { recursive: true });
const list = [];
for (const { id, svg } of doodleSvgs()) {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 240 } }).render().asPng();
  writeFileSync(join(out, `${id}.png`), png);
  list.push(id);
}
writeFileSync(join(out, 'index.json'), JSON.stringify(list, null, 2) + '\n');
rmSync(tmp, { recursive: true, force: true });
console.log(`Rendered ${list.length} doodles to public/doodles/.`);
