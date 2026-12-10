// Аудит SEO по готовой сборке: title/description/OG/canonical/JSON-LD/robots/sitemap.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'out');

const pages = [
  'index.html',
  'about/index.html',
  'contacts/index.html',
  'technologies/index.html',
  'komplektacii/index.html',
  'projects/index.html',
  'portfolio/index.html',
  'sip-paneli-dlya-stroitelstva/index.html',
  'karkasnoe-stroitelstvo/index.html',
  'mortgage/index.html',
  'special/index.html',
  'selection/index.html',
];

const grab = (t, re) => (t.match(re)?.[1] ?? '—');

for (const p of pages) {
  const f = path.join(out, p);
  if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  const title = grab(t, /<title>([^<]*)<\/title>/);
  const desc = grab(t, /<meta name="description" content="([^"]*)"/);
  const canonical = grab(t, /rel="canonical" href="([^"]*)"/);
  const ogTitle = grab(t, /property="og:title" content="([^"]*)"/);
  const ogDesc = grab(t, /property="og:description" content="([^"]*)"/);
  const ogUrl = grab(t, /property="og:url" content="([^"]*)"/);
  const ld = (t.match(/application\/ld\+json/g) || []).length;
  console.log(`\n${p}`);
  console.log(`  title     (${title.length} симв.): ${title}`);
  console.log(`  desc      (${desc.length} симв.): ${desc.slice(0, 90)}${desc.length > 90 ? '…' : ''}`);
  console.log(`  canonical: ${canonical}`);
  console.log(`  og:title : ${ogTitle}`);
  console.log(`  og:desc  : ${ogDesc.slice(0, 70)}${ogDesc.length > 70 ? '…' : ''}`);
  console.log(`  og:url   : ${ogUrl}`);
  console.log(`  ld+json  : ${ld}`);
}

const robots = fs.readFileSync(path.join(out, 'robots.txt'), 'utf8');
console.log('\n=== robots.txt ===\n' + robots.trim());
const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`\n=== sitemap: ${locs.length} URL, пример ===`);
console.log(locs.slice(0, 3).join('\n'));
console.log('\nfavicon.ico: ' + (fs.existsSync(path.join(out, 'favicon.ico')) ? 'есть' : 'НЕТ'));
console.log('icon.svg/png в _next: ' + (fs.existsSync(path.join(out, 'icon.svg')) ? 'есть' : 'нет'));
for (const n of ['apple-icon.png', 'manifest.webmanifest', 'og-image.jpg']) {
  console.log(`${n}: ${fs.existsSync(path.join(out, n)) ? 'есть' : 'нет'}`);
}