// Tạo biểu tượng PNG từ hình vẽ SVG tự thiết kế (chữ Psi ôm mầm lá).
// Chạy: npm run icons   (dùng sharp, devDependency)
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

// Bản nền đặc, kín cạnh (maskable): hình nằm trong vùng an toàn 80% (hình tròn đường kính 80%).
// Hình gốc rộng ~236 x cao ~316 trên khung 512; thu 0.85 quanh tâm (256,258) để nằm gọn trong vòng tròn bán kính 40%.
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#1f4e5f"/>
  <g transform="translate(256 256) scale(0.85) translate(-256 -258)">
    <path d="M152 188v78a104 104 0 0 0 208 0v-78M256 232v184" fill="none" stroke="#fbfaf7" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M256 238c-62-30-62-104 0-138 62 34 62 108 0 138z" fill="#e8a33d"/>
  </g>
</svg>`;

const favicon = await readFile(path.join(pub, 'favicon.svg'));
const jobs = [
  ['icon-192.png', favicon, 192],
  ['icon-512.png', favicon, 512],
  ['icon-512-maskable.png', Buffer.from(maskable), 512],
  ['apple-touch-icon.png', Buffer.from(maskable), 180],
];
for (const [name, svg, size] of jobs) {
  const png = await sharp(svg, { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(path.join(pub, name), png);
  console.log(name, size + 'x' + size, png.length + ' bytes');
}
