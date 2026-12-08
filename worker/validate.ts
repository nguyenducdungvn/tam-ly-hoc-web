// Hàm kiểm tra đầu vào, thuần túy (không phụ thuộc Cloudflare) để dễ kiểm thử.

export const MAX_BODY = 512;
export const TAB_RE = /^[A-Za-z0-9_-]{16,64}$/;

/** Chuẩn hóa đường dẫn: bắt đầu bằng "/", kết thúc bằng "/". Trả null nếu không hợp lệ về hình thức. */
export function normalizePath(p: unknown): string | null {
  if (typeof p !== 'string' || p.length === 0 || p.length > 100) return null;
  if (p[0] !== '/' || p.includes('?') || p.includes('#') || p.includes('\\')) return null;
  return p.endsWith('/') ? p : p + '/';
}

/** Trả đường dẫn chuẩn hóa nếu nằm trong danh sách trang có thật, ngược lại null. */
export function validPath(p: unknown, allowed: ReadonlySet<string>): string | null {
  const n = normalizePath(p);
  return n !== null && allowed.has(n) ? n : null;
}

export function validTab(t: unknown): t is string {
  return typeof t === 'string' && TAB_RE.test(t);
}
