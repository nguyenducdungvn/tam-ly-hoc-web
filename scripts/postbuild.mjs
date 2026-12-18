// Chạy sau `astro build`: (1) tạo chỉ mục Pagefind trong dist/pagefind, (2) tạo dist/sw.js.
// Tìm không dấu: Pagefind tự bỏ dấu (ă, â, ê, ô, ơ, ư, thanh điệu) nhưng KHÔNG đổi "đ" thành "d".
// Vì vậy với mỗi trang, ta thêm vào chỉ mục một đoạn ẩn chứa dạng không dấu của các từ có chữ đ.
import * as pagefind from 'pagefind';
import { createHash } from 'node:crypto';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const rel = (p) => path.relative(dist, p).split(path.sep).join('/');
// Diễn đàn (SPEC §16): cần đăng nhập, không lập chỉ mục tìm kiếm, không lưu vào service worker, không đếm.
const laDienDan = (r) => r === 'dien-dan/index.html' || r.startsWith('dien-dan/');

const fold = (w) => w.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');

function withFoldedD(html) {
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  const words = new Set((text.normalize('NFC').match(/[\p{L}]+/gu) || []).filter((w) => /[đĐ]/.test(w)).map(fold));
  if (!words.size) return html;
  // "~~" là dấu hiệu để giao diện tìm kiếm cắt phần này khỏi đoạn trích kết quả (xem tim-kiem.astro).
  const extra = `<div hidden aria-hidden="true">~~ ${[...words].join(' ')}</div>`;
  return html.replace(/<\/main>/, extra + '</main>');
}

// 1. Pagefind
const { index, errors } = await pagefind.createIndex({ forceLanguage: 'vi' });
if (errors?.length) throw new Error(errors.join('\n'));
let pages = 0;
for (const file of (await walk(dist)).filter((f) => f.endsWith('.html'))) {
  const r = rel(file);
  if (laDienDan(r)) continue;
  const html = withFoldedD(await readFile(file, 'utf8'));
  const res = await index.addHTMLFile({ sourcePath: r, content: html });
  if (res.errors?.length) throw new Error(r + ': ' + res.errors.join('\n'));
  pages++;
}
const w = await index.writeFiles({ outputPath: path.join(dist, 'pagefind') });
if (w.errors?.length) throw new Error(w.errors.join('\n'));
await pagefind.close();
// Bỏ các giao diện Pagefind không dùng (chỉ dùng pagefind-ui.js/css) để giảm dung lượng triển khai.
for (const f of ['pagefind-component-ui.css', 'pagefind-component-ui.js', 'pagefind-modular-ui.css', 'pagefind-modular-ui.js', 'pagefind-highlight.js']) {
  await rm(path.join(dist, 'pagefind', f), { force: true });
}
console.log(`Pagefind: đã lập chỉ mục ${pages} trang HTML vào dist/pagefind`);

// 2. Service worker
const all = (await walk(dist)).map(rel);
const precache = new Set(['/']);
for (const f of all) {
  if (laDienDan(f)) continue;
  if (f.endsWith('index.html')) precache.add('/' + f.replace(/index\.html$/, ''));
  else if (f === '404.html' || f === 'sw.js' || f === '_headers' || f === 'og.png') continue;
  else if (f.startsWith('pagefind/')) precache.add('/' + f); // cả chỉ mục, để tìm kiếm chạy được khi offline
  else if (/\.(css|js|woff2|svg|png|webmanifest)$/.test(f)) precache.add('/' + f);
}
precache.delete('/404/');
const list = [...precache].sort();
const hash = createHash('sha256');
for (const u of list) {
  hash.update(u);
  const f = u.endsWith('/') ? u + 'index.html' : u;
  hash.update(await readFile(path.join(dist, f.slice(1))));
}
const tpl = await readFile(path.join(root, 'scripts', 'sw-template.js'), 'utf8');
await writeFile(
  path.join(dist, 'sw.js'),
  tpl.replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('/*__PRECACHE__*/ []', JSON.stringify(list, null, 2)),
);
console.log(`Service worker: dist/sw.js, lưu sẵn ${list.length} tệp`);

// 3. Danh sách đường dẫn hợp lệ cho Worker bộ đếm (worker/paths.json): mọi trang nội dung có thật.
// Không đếm 404, offline và diễn đàn (trang diễn đàn không có bộ đếm).
const pagePaths = all
  .filter((f) => f.endsWith('index.html') && !f.startsWith('pagefind/') && !laDienDan(f))
  .map((f) => '/' + f.replace(/index\.html$/, ''))
  .filter((u) => u !== '/404/' && u !== '/offline/')
  .sort();
await writeFile(path.join(root, 'worker', 'paths.json'), JSON.stringify(pagePaths, null, 2) + '\n');
console.log(`Worker: worker/paths.json, ${pagePaths.length} đường dẫn hợp lệ`);

// 4. sitemap.xml: mọi trang HTML được phép lập chỉ mục (bỏ 404, offline, trang có meta robots noindex).
const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const f of all.filter((x) => x.endsWith('.html') && !x.startsWith('pagefind/'))) {
  if (f === '404.html' || f.startsWith('offline/')) continue;
  const html = await readFile(path.join(dist, f), 'utf8');
  if (/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html)) continue;
  urls.push('https://tamlyhoc.fyi/' + f.replace(/(^|\/)index\.html$/, '$1'));
}
urls.sort();
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
  '\n</urlset>\n';
await writeFile(path.join(dist, 'sitemap.xml'), xml);
console.log(`Sitemap: dist/sitemap.xml, ${urls.length} URL`);
