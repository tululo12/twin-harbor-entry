import { cpSync, mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
for (const d of ['game', 'screenshots']) cpSync(join(root, d), join(out, d), { recursive: true });
for (const f of ['shots.json', 'README.md', 'LICENSE'])
  cpSync(join(root, f), join(out, f));
function walk(dir: string, base = ''): string[] {
  return readdirSync(dir).sort().flatMap(n => {
    const p = join(dir, n), rel = base ? base + '/' + n : n;
    return statSync(p).isDirectory() ? walk(p, rel) : [rel];
  });
}
const files = walk(out).filter(f => f !== 'dossier.json');
writeFileSync(join(out, 'dossier.json'),
  JSON.stringify({ title: 'TWIN HARBOR', files }, null, 2) + '\n');
console.log('TWIN HARBOR dossier:', files.length, 'files');
