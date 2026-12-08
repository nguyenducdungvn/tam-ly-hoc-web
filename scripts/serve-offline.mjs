// Máy chủ tĩnh tối giản để xem bản đã dựng (thư mục dist) khi KHÔNG có mạng.
// Không cần cài thư viện nào, chỉ cần Node.js. Dùng: node scripts/serve-offline.mjs [cổng]
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, normalize, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.argv[2]) || 4321;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream', '.pf_index': 'application/octet-stream', '.pf_fragment': 'application/octet-stream',
};

async function find(p) {
  const s = await stat(p).catch(() => null);
  if (s?.isFile()) return p;
  if (s?.isDirectory()) return find(join(p, 'index.html'));
  return null;
}

http.createServer(async (req, res) => {
  const url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (url.startsWith('/api/')) { res.writeHead(404, { 'Content-Type': 'application/json' }); return res.end('{}'); }
  const p = normalize(join(root, url));
  if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
  let file = await find(p);
  let code = 200;
  if (!file) { file = join(root, '404.html'); code = 404; }
  try {
    const body = await readFile(file);
    res.writeHead(code, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(500); res.end(); }
}).listen(port, '127.0.0.1', () => console.log(`Dang chay: http://localhost:${port}/  (dong cua so nay de tat)`));
