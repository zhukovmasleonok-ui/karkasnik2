// Перемещает файлы src, недостижимые от точек входа Next.js, в архивную папку.
// Использование: node scripts/archive-unused.mjs <абсолютный путь архива>
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'src');
const archiveRoot = process.argv[2];
if (!archiveRoot) {
  console.error('Укажите путь архива');
  process.exit(1);
}

const exts = ['', '.ts', '.tsx', '.js', '.jsx', '.css', '/index.ts', '/index.tsx'];
function resolveFile(fromFile, spec) {
  let base;
  if (spec.startsWith('@/')) base = path.join(src, spec.slice(2));
  else if (spec.startsWith('.')) base = path.resolve(path.dirname(fromFile), spec);
  else return null;
  for (const e of exts) {
    const p = base + e;
    if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  }
  return null;
}

const importRe =
  /(?:import|export)[^'"]*from\s*['"]([^'"]+)['"]|require\(\s*['"]([^'"]+)['"]\s*\)|import\(\s*['"]([^'"]+)['"]\s*\)|@import\s+['"]([^'"]+)['"]/g;

const reachable = new Set();
function visit(file) {
  if (reachable.has(file)) return;
  reachable.add(file);
  if (!/\.(ts|tsx|css)$/.test(file)) return;
  const text = fs.readFileSync(file, 'utf8');
  let m;
  importRe.lastIndex = 0;
  while ((m = importRe.exec(text))) {
    const spec = m[1] || m[2] || m[3] || m[4];
    if (!spec || !(spec.startsWith('.') || spec.startsWith('@/'))) continue;
    const r = resolveFile(file, spec);
    if (r) visit(r);
  }
}

(function entries(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) entries(p);
    else if (/\.(tsx|ts|css)$/.test(e.name)) visit(p);
  }
})(path.join(src, 'app'));

const all = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(e.name)) all.push(p);
  }
})(src);

let moved = 0;
for (const f of all) {
  if (reachable.has(f)) continue;
  const rel = path.relative(root, f);
  const dest = path.join(archiveRoot, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.renameSync(f, dest);
  moved++;
}
console.log(`Перенесено в архив: ${moved} файлов → ${archiveRoot}`);