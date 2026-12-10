// Отчёт о весе первой загрузки: JS из index.html (raw/gzip) и CSS.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = process.cwd();
const out = path.join(root, 'out');
const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');

const srcs = [...new Set([...html.matchAll(/src="([^"]+\.js)"/g)].map((m) => m[1]))];
let raw = 0;
let gz = 0;
for (const s of srcs) {
  const f = path.join(out, s.replace(/^\//, '').replace(/\//g, path.sep));
  if (!fs.existsSync(f)) continue;
  const buf = fs.readFileSync(f);
  raw += buf.length;
  gz += zlib.gzipSync(buf).length;
}
console.log(`Home first-load JS: ${srcs.length} файлов, ${(raw / 1024).toFixed(0)} KB raw, ${(gz / 1024).toFixed(0)} KB gzip`);

const staticDir = path.join(out, '_next', 'static');
const cssFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.css')) cssFiles.push(p);
  }
})(staticDir);
let cssRaw = 0;
let cssGz = 0;
for (const f of cssFiles) {
  const buf = fs.readFileSync(f);
  cssRaw += buf.length;
  cssGz += zlib.gzipSync(buf).length;
}
console.log(`CSS: ${cssFiles.length} файл(ов), ${(cssRaw / 1024).toFixed(0)} KB raw, ${(cssGz / 1024).toFixed(0)} KB gzip`);