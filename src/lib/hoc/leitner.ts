// Lịch ôn thẻ ghi nhớ kiểu hộp Leitner, 5 hộp. Mã thuần, không đụng DOM.
// Hộp 1..5 ôn lại sau 0 / 1 / 3 / 7 / 14 ngày (quy ước của website, xem SPEC §14).
// - Thẻ mới (chưa ôn lần nào) coi như ở hộp 1 và đến hạn ngay.
// - "Nhớ": lên một hộp (tối đa hộp 5). "Chưa nhớ": về hộp 1, đến hạn ngay hôm nay, và quay lại trong phiên sau vài thẻ.
import { congNgay, type TheTrangThai } from './kho.ts';

export const KHOANG_NGAY = [0, 1, 3, 7, 14] as const;
/** Số thẻ chen giữa trước khi một thẻ "Chưa nhớ" quay lại trong phiên. */
export const CACH_QUAY_LAI = 3;

export type TrangThaiHp = Readonly<Record<string, TheTrangThai>>;

export function denHan(st: TheTrangThai | undefined, homNay: string): boolean {
  return !st || st.d <= homNay;
}

export function cham(st: TheTrangThai | undefined, nho: boolean, homNay: string): TheTrangThai {
  const tu = st?.b ?? 1;
  const b = nho ? Math.min(5, tu + 1) : 1;
  return { b, d: congNgay(homNay, KHOANG_NGAY[b - 1]) };
}

export interface ThongKe {
  /** Số thẻ đến hạn hôm nay (gồm cả thẻ mới). */
  denHan: number;
  /** Số thẻ mới (chưa ôn lần nào). */
  moi: number;
  /** Số thẻ ở hộp 1..5 (chỉ thẻ đã ôn ít nhất một lần). */
  hop: [number, number, number, number, number];
  /** Ngày đến hạn sớm nhất trong các thẻ chưa đến hạn, hoặc null. */
  ke: string | null;
}

export function thongKe(ids: readonly string[], tt: TrangThaiHp, homNay: string): ThongKe {
  const r: ThongKe = { denHan: 0, moi: 0, hop: [0, 0, 0, 0, 0], ke: null };
  for (const id of ids) {
    const st = tt[id];
    if (!st) { r.moi++; r.denHan++; continue; }
    r.hop[st.b - 1]++;
    if (st.d <= homNay) r.denHan++;
    else if (!r.ke || st.d < r.ke) r.ke = st.d;
  }
  return r;
}

/** Phiên ôn: chỉ gồm thẻ đến hạn. Thẻ đã ôn (hộp thấp trước, đến hạn sớm trước) rồi đến thẻ mới, giữ thứ tự gốc khi bằng nhau. */
export function taoPhien(ids: readonly string[], tt: TrangThaiHp, homNay: string): string[] {
  const cu: { id: string; b: number; d: string; i: number }[] = [];
  const moi: string[] = [];
  ids.forEach((id, i) => {
    const st = tt[id];
    if (!st) moi.push(id);
    else if (st.d <= homNay) cu.push({ id, b: st.b, d: st.d, i });
  });
  cu.sort((a, b) => a.b - b.b || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0) || a.i - b.i);
  return [...cu.map((x) => x.id), ...moi];
}

/** Đưa thẻ "Chưa nhớ" trở lại hàng đợi, sau `cach` thẻ khác (hoặc cuối hàng nếu ít thẻ hơn). */
export function chenLai(hang: readonly string[], id: string, cach = CACH_QUAY_LAI): string[] {
  const q = hang.filter((x) => x !== id);
  q.splice(Math.min(cach, q.length), 0, id);
  return q;
}
