// Lưu "đã học xong bài" (khóa "tlh:bai") và trạng thái mời cà phê (khóa "tlh:cafe") TRONG TRÌNH DUYỆT.
// Dùng khóa riêng, không đụng "tlh:v1". Không gửi gì lên máy chủ. clearAll() trong store.ts xóa mọi khóa "tlh:".
export const KEY_BAI = 'tlh:bai';
export const KEY_CAFE = 'tlh:cafe';
export interface Cafe {
  rating: number; // 0 = chưa chấm, 1..5
  later: number; // mốc thời gian (ms) hết ẩn "Để sau"; 0 = không
  never: boolean;
}
const mem: Record<string, string> = {};
function rd(k: string): string | null {
  try {
    return localStorage.getItem(k);
  } catch {
    return mem[k] ?? null;
  }
}
function wr(k: string, v: string): void {
  try {
    localStorage.setItem(k, v);
  } catch {
    mem[k] = v;
  }
}
export function readBai(): string[] {
  try {
    const j = JSON.parse(rd(KEY_BAI) || '[]');
    if (!Array.isArray(j)) return [];
    return [...new Set(j.filter((x): x is string => typeof x === 'string' && /^(nm|pt)\/[a-z0-9-]{1,80}$/.test(x)))].slice(0, 200);
  } catch {
    return [];
  }
}
export function writeBai(list: string[]): void {
  wr(KEY_BAI, JSON.stringify(list));
}
export function readCafe(): Cafe {
  const c: Cafe = { rating: 0, later: 0, never: false };
  try {
    const j = JSON.parse(rd(KEY_CAFE) || '{}');
    if (j && typeof j === 'object') {
      if (Number.isInteger(j.rating) && j.rating >= 1 && j.rating <= 5) c.rating = j.rating;
      if (typeof j.later === 'number' && Number.isFinite(j.later)) c.later = j.later;
      c.never = j.never === true;
    }
  } catch {
    /* dùng mặc định */
  }
  return c;
}
export function writeCafe(c: Cafe): void {
  wr(KEY_CAFE, JSON.stringify(c));
}
