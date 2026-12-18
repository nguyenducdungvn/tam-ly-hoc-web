// Kiểm tra SEO trên dist (chạy sau build): node scripts/check-seo.mjs
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const errs = [];
const bad = (m) => errs.push(m);
async function walk(d) {
  const o = [];
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    e.isDirectory() ? o.push(...(await walk(p))) : o.push(p);
  }
  return o;
}
const rel = (p) => path.relative(dist, p).split(path.sep).join('/');
const attr = (html, re) => html.match(re)?.[1];
const noindex = (h) => /<meta[^>]+name="robots"[^>]*noindex/i.test(h);

const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8');
if (!/Disallow: \/api\//.test(robots) || !/Sitemap: https:\/\/tamlyhoc\.fyi\/sitemap\.xml/.test(robots)) bad('robots.txt');
// Không chặn /gia-dinh/ trong robots.txt (tránh lộ đường dẫn; dùng noindex thay thế).
if (/Disallow:\s*\/gia-dinh/i.test(robots)) bad('robots.txt không được chặn /gia-dinh/');
// Diễn đàn (SPEC §16, ACCEPTANCE L5): robots chặn, không trong service worker, không trong worker/paths.json.
if (!/^Disallow: \/dien-dan\/$/m.test(robots)) bad('robots.txt thiếu Disallow: /dien-dan/');
// Khu gia đình phải có trong service worker để đọc offline.
{
  const sw = await readFile(path.join(dist, 'sw.js'), 'utf8');
  for (const u of ['"/gia-dinh/"']) if (!sw.includes(u)) bad('sw.js thiếu ' + u);
  if (sw.includes('"/dien-dan/"')) bad('sw.js không được lưu sẵn /dien-dan/');
  if (!sw.includes("url.pathname.startsWith('/dien-dan/')")) bad('sw.js thiếu nhánh bỏ qua bộ nhớ đệm cho /dien-dan/');
  const paths = JSON.parse(await readFile(path.join(dist, '..', 'worker', 'paths.json'), 'utf8'));
  if (paths.includes('/dien-dan/')) bad('worker/paths.json không được có /dien-dan/');
  const dd = await readFile(path.join(dist, 'dien-dan', 'index.html'), 'utf8');
  if (/data-pagefind-body/.test(dd)) bad('/dien-dan/ không được có data-pagefind-body');
  if (!dd.includes('data-pagefind-ignore="all"')) bad('/dien-dan/ thiếu data-pagefind-ignore="all"');
  if (!dd.includes('Không ghi tên thật, chuyện riêng của người thân')) bad('/dien-dan/ thiếu lời nhắc E5 ở ô viết');
}

const xml = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const inMap = new Set(locs);
if (inMap.size !== locs.length) bad('sitemap có URL trùng');
for (const u of locs) {
  if (!u.startsWith('https://tamlyhoc.fyi/')) bad('URL không tuyệt đối: ' + u);
  const f = u.slice('https://tamlyhoc.fyi/'.length);
  const file = path.join(dist, f === '' || f.endsWith('/') ? f + 'index.html' : f);
  if (!(await stat(file).catch(() => null))) bad('không có tệp cho ' + u);
  else if (noindex(await readFile(file, 'utf8'))) bad('noindex trong sitemap: ' + u);
}

const titles = new Map(), descs = new Map();
let pages = 0;
for (const f of (await walk(dist)).map(rel).filter((x) => x.endsWith('.html') && !x.startsWith('pagefind/'))) {
  const h = await readFile(path.join(dist, f), 'utf8');
  const url = 'https://tamlyhoc.fyi/' + f.replace(/(^|\/)index\.html$/, '$1');
  const ni = noindex(h);
  // Mọi trang (kể cả noindex) phải có mô tả riêng, dài không quá 160 ký tự (tính sau khi giải mã thực thể HTML).
  {
    const raw = attr(h, /<meta name="description" content="([^"]*)"/);
    const dd = raw?.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    if (!dd) bad('thiếu description: ' + f);
    else if ([...dd].length > 160) bad(`description ${[...dd].length} ký tự (> 160): ${f}`);
  }
  // Khu thực hành gia đình (/gia-dinh/ và mọi hoạt động) công khai nhưng noindex, không vào sitemap (SPEC §15).
  const shouldNoindex = ['404.html', 'offline/index.html', 'ho-so/index.html', 'tim-kiem/index.html', 'nhat-ky/index.html', 'dien-dan/index.html'].includes(f) || f.startsWith('gia-dinh/');
  if (ni !== shouldNoindex) bad(`noindex sai: ${f} (noindex=${ni})`);
  if (ni) { if (inMap.has(url)) bad('noindex nhưng có trong sitemap ' + f); continue; }
  pages++;
  if (!inMap.has(url)) bad('thiếu trong sitemap: ' + url);
  if (attr(h, /<link rel="canonical" href="([^"]+)"/) !== url) bad('canonical sai: ' + f);
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image']) if (!h.includes(`property="${p}"`)) bad(`thiếu ${p}: ${f}`);
  if (!h.includes('name="twitter:card" content="summary_large_image"')) bad('thiếu twitter:card: ' + f);
  if (attr(h, /property="og:url" content="([^"]+)"/) !== url) bad('og:url sai: ' + f);
  const t = attr(h, /<title>([^<]*)<\/title>/), d = attr(h, /<meta name="description" content="([^"]*)"/);
  if (!t || !d) bad('thiếu title/description: ' + f);
  titles.set(t, [...(titles.get(t) ?? []), f]);
  descs.set(d, [...(descs.get(d) ?? []), f]);
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); if (j.author || j.datePublished) bad('JSON-LD có author/date: ' + f); } catch { bad('JSON-LD không hợp lệ: ' + f); }
  }
}
{
  const og = await readFile(path.join(dist, 'og.png'));
  const w = og.readUInt32BE(16), hgt = og.readUInt32BE(20);
  if (w !== 1200 || hgt !== 630) bad(`og.png ${w}x${hgt}, cần 1200x630`);
  if (og.length >= 150 * 1024) bad(`og.png ${og.length} byte, cần < 150 KB`);
}
for (const [k, v] of [...titles, ...descs]) if (v.length > 1) bad(`trùng: "${k}" ở ${v.join(', ')}`);
console.log(`Trang index: ${pages}, sitemap: ${locs.length}`);
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('SEO check: OK');
