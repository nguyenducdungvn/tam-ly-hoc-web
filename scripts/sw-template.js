/* Service worker của tamlyhoc.fyi. Được scripts/postbuild.mjs điền danh sách và phiên bản.
   - Cài đặt: lưu sẵn các trang và tệp tĩnh chính (PRECACHE).
   - Điều hướng: ưu tiên mạng, lỗi thì dùng bản đã lưu, cuối cùng là /offline/.
   - Tệp tĩnh cùng nguồn: dùng bản đã lưu trước, chưa có thì tải và lưu.
   - /api/* và /dien-dan/*: không bao giờ lưu (diễn đàn cần đăng nhập và cần mạng).
   Không gửi dữ liệu người dùng đi đâu cả. */
const VERSION = '__VERSION__'; // thay khi build
const CACHE = 'tlh-' + VERSION;
const PRECACHE = /*__PRECACHE__*/ [];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(PRECACHE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tlh-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return; // bộ đếm, diễn đàn: luôn đi mạng, không lưu

  // Diễn đàn (cần đăng nhập Cloudflare Access): chỉ đi mạng, KHÔNG lưu và KHÔNG phục vụ từ bộ nhớ đệm.
  // Mất mạng thì hiện trang /offline/ ("Bạn đang ngoại tuyến... kết nối mạng rồi thử lại").
  if (url.pathname === '/dien-dan' || url.pathname.startsWith('/dien-dan/')) {
    if (req.mode === 'navigate') event.respondWith(fetch(req).catch(async () => (await caches.match('/offline/')) || Response.error()));
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || (await caches.match('/offline/'))),
    );
    return;
  }

  // Tệp tĩnh: bỏ phần ?query khi tra cứu (Pagefind gắn ?ts=... vào pagefind-entry.json).
  const key = url.origin + url.pathname;
  event.respondWith(
    caches.match(key).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(key, copy));
          }
          return res;
        }),
    ),
  );
});
