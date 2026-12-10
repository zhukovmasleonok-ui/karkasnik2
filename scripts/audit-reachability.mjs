// Достижимость файлов от точек входа Next.js (src/app/**) по локальным импортам.
// Показывает неиспользуемые файлы и реально нужные npm-пакеты.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'src');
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
const external = new Map();

function resolveBare(dir, spec) {
  // CSS-импорт без префикса @/ (например ../../public/...)
  return resolveFile(dir, spec);
}

function visit(file) {
  if (reachable.has(file)) return;
  reachable.add(file);
  if (!/\.(ts|tsx|css)$/.test(file)) return;
  const text = fs.readFileSync(file, 'utf8');
  let m;
  importRe.lastIndex = 0;
  while ((m = importRe.exec(text))) {
    const spec = m[1] || m[2] || m[3] || m[4];
    if (!spec) continue;
    if (spec.startsWith('.') || spec.startsWith('@/')) {
      const r = resolveFile(file, spec);
      if (r) visit(r);
    } else if (spec.startsWith('node:')) {
      // пропуск
    } else {
      const name = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0];
      if (!external.has(name)) external.set(name, new Set());
      external.get(name).add(path.relative(root, file));
    }
  }
}

// Точки входа: всё в src/app (страницы, layout, sitemap)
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

const unused = all.filter((f) => !reachable.has(f)).map((f) => path.relative(root, f)).sort();
console.log(`Файлов в src: ${all.length}, достижимо: ${all.length - unused.length}, не используется: ${unused.length}`);
unused.forEach((f) => console.log('  ' + f));
console.log('\n=== Нужные npm-пакеты (по достижимым файлам) ===');
console.log([...external.keys()].sort().join('\n'));