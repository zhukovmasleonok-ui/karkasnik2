// Оптимизация картинок для статического экспорта (GitHub Pages, images.unoptimized).
// Пережимает используемые в src изображения: ресайз до реальных размеров показа
// + mozjpeg/palette. Оригиналы не трогает, если результат не меньше (>= 95%).
//
// Запуск: node scripts/optimize-images.mjs [--dry]
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dry = process.argv.includes('--dry');
const root = process.cwd();
const srcRoot = path.join(root, 'src');
const imgRoot = path.join(root, 'public', 'images');

// Собираем весь исходный код в один текст, чтобы понять, какие картинки используются
let blob = '';
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx|css)$/.test(e.name)) blob += fs.readFileSync(p, 'utf8');
  }
})(srcRoot);

const files = [];
(function collect(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) collect(p);
    else if (/\.(jpe?g|png)$/i.test(e.name)) files.push(p);
  }
})(imgRoot);

// Правила по конкретным файлам
const WIDTH = { 'family2.jpg': 1400, 'founder.jpg': 1400, 'hero-poster.jpg': 1920, 'logo-ink.png': 800, 'logo-white.png': 800 };

let before = 0;
let after = 0;
let touched = 0;

for (const file of files) {
  const rel = '/images/' + path.relative(imgRoot, file).split(path.sep).join('/');
  if (!blob.includes(rel)) continue; // неиспользуемые пропускаем — их удаляем отдельно

  const st = fs.statSync(file);
  before += st.size;
  const ext = path.extname(file).toLowerCase();
  const base = path.basename(file).toLowerCase();
  const isScan = rel.includes('/certificates/');
  const maxW = WIDTH[base] ?? (isScan ? 1400 : 1600);

  let pipe = sharp(fs.readFileSync(file), { failOn: 'none' });
  const meta = await pipe.metadata();
  if (meta.width && meta.width > maxW) pipe = pipe.resize({ width: maxW, withoutEnlargement: true });

  if (ext === '.png') {
    pipe = pipe.png({ compressionLevel: 9, palette: !isScan, quality: 90, effort: 8 });
  } else {
    pipe = pipe.jpeg({ quality: isScan ? 85 : 80, mozjpeg: true, progressive: true });
  }

  const buf = await pipe.toBuffer();
  const kept = buf.length < st.size * 0.95;
  if (kept && !dry) fs.writeFileSync(file, buf);
  after += kept ? buf.length : st.size;
  if (kept) {
    touched++;
    console.log(
      `${String(Math.round(st.size / 1024)).padStart(6)} → ${String(Math.round(buf.length / 1024)).padStart(5)} KB  ` +
        `${meta.width}x${meta.height}${meta.width > maxW ? ` → ${maxW}px` : ''}  ${rel}`
    );
  }
}

console.log(
  `\nИспользованных: обработано ${touched} файлов. ` +
    `Всего картинок: ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(1)} MB` +
    (dry ? '  [DRY RUN]' : '')
);
