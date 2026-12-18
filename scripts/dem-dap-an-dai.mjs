// J7: đếm tỉ lệ câu tự kiểm tra có đáp án đúng là phương án dài nhất (tính cả trường hợp bằng nhau với phương án dài nhất).
// Dùng: node --experimental-strip-types scripts/dem-dap-an-dai.mjs [tệp-dữ-liệu.ts ...]
// Mặc định kiểm src/data/nhap-mon-cau-hoi.ts. Tệp phải export `questions` (mảng { id, options, answer }).
// Thoát với mã 1 nếu có học phần vượt 40%.
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const files = process.argv.slice(2);
if (!files.length) files.push('src/data/nhap-mon-cau-hoi.ts');
const LIMIT = 40;
let fail = false;
for (const f of files) {
  const mod = await import(pathToFileURL(path.resolve(root, f)).href);
  const qs = mod.questions;
  if (!Array.isArray(qs)) { console.error(`${f}: không có export "questions"`); fail = true; continue; }
  const len = (s) => [...String(s).normalize('NFC')].length;
  const longest = [];
  const pos = [0, 0, 0, 0, 0, 0];
  for (const q of qs) {
    const L = q.options.map(len);
    const max = Math.max(...L);
    if (L[q.answer] === max) longest.push(q.id);
    pos[q.answer]++;
  }
  const pct = qs.length ? Math.round((longest.length / qs.length) * 1000) / 10 : 0;
  console.log(`${f}: ${longest.length}/${qs.length} câu (${pct}%) có đáp án đúng là phương án dài nhất (ngưỡng ≤ ${LIMIT}%).`);
  console.log(`  Vị trí đáp án đúng: ${pos.slice(0, 4).map((n, i) => 'ABCD'[i] + '=' + n).join(', ')}`);
  if (longest.length) console.log(`  Các câu: ${longest.join(', ')}`);
  if (pct > LIMIT) fail = true;
}
process.exit(fail ? 1 : 0);
