// Tạo ảnh chia sẻ public/og.png (1200x630) từ SVG tự vẽ. Chạy: npm run og
// Chữ dùng phông hệ thống có hỗ trợ tiếng Việt (DejaVu Sans / Noto Sans); cần cài một trong hai.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const pub = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const font = "'Noto Sans', 'DejaVu Sans', sans-serif";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1f4e5f"/>
  <rect x="0" y="600" width="1200" height="30" fill="#e8a33d"/>
  <g transform="translate(90 135) scale(0.75)">
    <rect width="512" height="512" rx="112" fill="#fbfaf7"/>
    <path d="M152 188v78a104 104 0 0 0 208 0v-78M256 232v184" fill="none" stroke="#1f4e5f" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M256 238c-62-30-62-104 0-138 62 34 62 108 0 138z" fill="#e8a33d"/>
    <path d="M256 238v-110" fill="none" stroke="#9a5b0c" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g font-family="${font}" fill="#fbfaf7">
    <text x="530" y="270" font-size="68" font-weight="700">Tâm lý học</text>
    <text x="530" y="350" font-size="68" font-weight="700">tự học</text>
    <text x="530" y="425" font-size="32" fill="#e8a33d">Học tâm lý học bằng tiếng Việt</text>
    <text x="530" y="470" font-size="26" fill="#d9e4e8">Khung 66 tín chỉ · tamlyhoc.fyi</text>
  </g>
</svg>`;
const png = await sharp(Buffer.from(svg), { density: 72 }).png({ compressionLevel: 9, palette: true }).toBuffer();
await writeFile(path.join(pub, 'og.png'), png);
console.log('og.png 1200x630', png.length + ' bytes');
