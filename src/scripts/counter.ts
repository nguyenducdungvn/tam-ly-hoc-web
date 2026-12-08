// Bộ đếm ẩn danh (docs/SPEC.md mục 12). Chỉ gửi: đường dẫn trang, cờ "người mới" (đúng 1 lần), mã tab ngẫu nhiên tạm.
// Mọi lỗi (offline, 404 ở bản xem thử, 503 hết hạn mức) chỉ làm ẩn khối bộ đếm, không báo lỗi.
const box = document.querySelector<HTMLElement>('[data-counter]');

type Stats = { views?: number; visitors?: number; online?: number };

const PING_MS = 2 * 60 * 1000;
const COUNTED_KEY = 'tlh:counted'; // localStorage: cờ, không phải mã định danh
const TAB_KEY = 'tlh:tab'; // sessionStorage: mã tab tạm, mất khi đóng tab
const hitKey = (p: string) => 'tlh:hit:' + p; // sessionStorage: đã đếm trang này trong phiên

let dead = false;
let timer: number | undefined;

function hide() {
  dead = true;
  if (timer !== undefined) clearInterval(timer);
  timer = undefined;
  if (box) box.hidden = true;
}

function show(s: Stats) {
  if (!box || dead) return;
  const set = (k: keyof Stats) => {
    const el = box.querySelector<HTMLElement>(`[data-c="${k}"]`);
    const v = s[k];
    if (el && typeof v === 'number') el.textContent = v.toLocaleString('vi-VN');
  };
  set('views');
  set('visitors');
  set('online');
  box.style.visibility = 'visible';
}

async function call(url: string, body?: object): Promise<Stats> {
  const res = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    credentials: 'omit',
  });
  if (!res.ok || !(res.headers.get('content-type') || '').includes('application/json')) throw new Error('x');
  return (await res.json()) as Stats;
}

function tabId(): string {
  let t = sessionStorage.getItem(TAB_KEY);
  if (!t || !/^[A-Za-z0-9_-]{16,64}$/.test(t)) {
    const b = crypto.getRandomValues(new Uint8Array(16));
    t = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
    sessionStorage.setItem(TAB_KEY, t);
  }
  return t;
}

async function ping() {
  if (dead || document.visibilityState !== 'visible') return;
  if (!navigator.onLine) return hide();
  try {
    show(await call('/api/ping', { tab: tabId() }));
  } catch {
    hide();
  }
}

async function run() {
  const path = location.pathname.endsWith('/') ? location.pathname : location.pathname + '/';
  try {
    const counted = sessionStorage.getItem(hitKey(path)) === '1';
    let stats: Stats;
    if (counted) {
      stats = await call('/api/stats?path=' + encodeURIComponent(path));
    } else {
      const newVisitor = localStorage.getItem(COUNTED_KEY) !== '1';
      sessionStorage.setItem(hitKey(path), '1');
      if (newVisitor) localStorage.setItem(COUNTED_KEY, '1');
      try {
        stats = await call('/api/hit', { path, newVisitor });
      } catch (e) {
        sessionStorage.removeItem(hitKey(path));
        if (newVisitor) localStorage.removeItem(COUNTED_KEY);
        throw e;
      }
    }
    show(stats);
  } catch {
    return hide();
  }
  await ping();
  const start = () => {
    if (timer === undefined && !dead) timer = window.setInterval(ping, PING_MS);
  };
  const stop = () => {
    if (timer !== undefined) clearInterval(timer);
    timer = undefined;
  };
  if (document.visibilityState === 'visible') start();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void ping();
      start();
    } else stop();
  });
  addEventListener('offline', hide);
}

// Không chạy ở bản xem thử (astro preview/dev, cổng 4321/4322): không có /api ở đó.
const preview = ['localhost', '127.0.0.1'].includes(location.hostname) && ['4321', '4322'].includes(location.port);
if (box && !preview) {
  if (!navigator.onLine) hide();
  else void run().catch(hide);
} else if (box) {
  box.hidden = true;
}
