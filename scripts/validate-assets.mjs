// Проверка: все ссылки на файлы из public, встречающиеся в src, ведут на существующие файлы.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let blob = '';
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx|css)$/.test(e.name)) blob += fs.readFileSync(p, 'utf8');
  }
})(path.join(root, 'src'));

const re = /['"`](\/(?:images|videos|documents|fonts)\/[^'"`$\s]+)['"`]/g;
const refs = new Set();
let m;
while ((m = re.exec(blob))) refs.add(m[1]);

const missing = [...refs].filter((r) => !fs.existsSync(path.join(root, 'public', r)));
console.log(`Ссылок: ${refs.size}, отсутствует: ${missing.length}`);
missing.forEach((r) => console.log('MISSING', r));
process.exitCode = missing.length ? 1 : 0;