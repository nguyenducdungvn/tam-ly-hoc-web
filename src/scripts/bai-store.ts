// Lưu "đã học xong bài" (khóa "tlh:bai") TRONG TRÌNH DUYỆT.
// Dùng khóa riêng, không đụng "tlh:v1". Không gửi gì lên máy chủ. clearAll() trong store.ts xóa mọi khóa "tlh:".
export const KEY_BAI = 'tlh:bai';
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
