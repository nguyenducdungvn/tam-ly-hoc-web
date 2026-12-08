// Vẽ mã QR (SVG/PNG) từ chuỗi, dùng thư viện qrcode-generator (MIT), mức sửa lỗi M, vùng yên tĩnh 4 ô, nền trắng.
import qrcode from 'qrcode-generator';

const QUIET = 4;
function matrix(text: string): boolean[][] {
  const q = qrcode(0, 'M');
  q.addData(text, 'Byte');
  q.make();
  const n = q.getModuleCount();
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => q.isDark(r, c)));
}

export function toSvg(text: string): string {
  const m = matrix(text);
  const size = m.length + QUIET * 2;
  let d = '';
  m.forEach((row, r) => row.forEach((on, c) => { if (on) d += `M${c + QUIET} ${r + QUIET}h1v1h-1z`; }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" aria-hidden="true"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

export function toPngBlob(text: string, scale = 8): Promise<Blob | null> {
  const m = matrix(text);
  const size = (m.length + QUIET * 2) * scale;
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  if (!g) return Promise.resolve(null);
  g.fillStyle = '#fff';
  g.fillRect(0, 0, size, size);
  g.fillStyle = '#000';
  m.forEach((row, r) => row.forEach((on, c) => { if (on) g.fillRect((c + QUIET) * scale, (r + QUIET) * scale, scale, scale); }));
  return new Promise((res) => cv.toBlob(res, 'image/png'));
}
