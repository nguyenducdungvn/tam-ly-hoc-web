// Phần tính toán (không đụng DOM) của các minh họa Học phần 5. Dùng chung cho lúc build (frontmatter Astro, vẽ trạng thái
// ban đầu khi chưa có JS) và trong trình duyệt (src/scripts/minh-hoa/*), nên hai nơi luôn ra cùng con số.
// Mọi số là dữ liệu giả để minh họa. Số giả ngẫu nhiên có hạt giống: src/lib/gia-ngau-nhien.ts (mulberry32).
import { taoNgauNhien } from './gia-ngau-nhien.ts';

/** Số kiểu Việt Nam: dấu phẩy thập phân, d chữ số sau dấu phẩy, dấu trừ thật. */
export const soTK = (x: number, d = 1) => {
  const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',');
  return /^-0(,0*)?$/.test(s) ? s.slice(1) : s.replace('-', '−');
};

export const trungBinh = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;

export const trungVi = (a: number[]) => {
  const b = [...a].sort((x, y) => x - y);
  const m = b.length >> 1;
  return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2;
};

/** Độ lệch chuẩn mẫu (chia n − 1). */
export const doLechChuanMau = (a: number[]) => {
  const m = trungBinh(a);
  return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1));
};

// ---------- Hồi quy về trung bình (bài 3) ----------
export interface KetQuaThi {
  lan1: number[];
  lan2: number[];
  /** Chỉ số 10 người điểm cao nhất lần 1. */
  nhom: number[];
  tb1Nhom: number;
  tb2Nhom: number;
  tb1Ca: number;
  tb2Ca: number;
}

/** 40 người: điểm = năng lực (quanh 65, độ lệch chuẩn 8, cố định) + may rủi (độ lệch chuẩn `sdMayRui`, mới mỗi lần thi).
 *  Làm tròn thành số nguyên, giữ trong 0..100. */
export function thiHaiLan(hat: number, soNguoi = 40, soChon = 10, sdMayRui = 8): KetQuaThi {
  const { chuan } = taoNgauNhien(hat);
  const kep = (v: number) => Math.max(0, Math.min(100, Math.round(v)));
  const nangLuc = Array.from({ length: soNguoi }, () => 65 + 8 * chuan());
  const lan1 = nangLuc.map((a) => kep(a + sdMayRui * chuan()));
  const lan2 = nangLuc.map((a) => kep(a + sdMayRui * chuan()));
  const nhom = lan1.map((_, i) => i).sort((p, q) => lan1[q] - lan1[p] || p - q).slice(0, soChon);
  return {
    lan1, lan2, nhom,
    tb1Nhom: trungBinh(nhom.map((i) => lan1[i])),
    tb2Nhom: trungBinh(nhom.map((i) => lan2[i])),
    tb1Ca: trungBinh(lan1),
    tb2Ca: trungBinh(lan2),
  };
}

// ---------- Lấy mẫu và khoảng tin cậy 95% (bài 4) ----------
/** Tổng thể giả: phân phối chuẩn, trung bình thật và độ lệch chuẩn biết trước. */
export const TONG_THE = { tb: 50, sd: 10 };
/** Giá trị t hai phía 95% theo bậc tự do n − 1 (bảng t chuẩn): n = 10 → 2,262; n = 100 → 1,984. */
export const GIA_TRI_T: Record<number, number> = { 10: 2.262, 100: 1.984 };

export interface KhoangTinCay { tb: number; duoi: number; tren: number; chua: boolean }

/** Một lượt bấm: `soMau` mẫu, mỗi mẫu `n` người, mỗi mẫu cho một khoảng tin cậy 95% dùng t và độ lệch chuẩn mẫu. */
export function layMau(hat: number, n: number, soMau = 20): KhoangTinCay[] {
  const { chuan } = taoNgauNhien(hat);
  const t = GIA_TRI_T[n] ?? 1.96;
  return Array.from({ length: soMau }, () => {
    const x = Array.from({ length: n }, () => TONG_THE.tb + TONG_THE.sd * chuan());
    const m = trungBinh(x);
    const nua = (t * doLechChuanMau(x)) / Math.sqrt(n);
    const duoi = m - nua, tren = m + nua;
    return { tb: m, duoi, tren, chua: duoi <= TONG_THE.tb && TONG_THE.tb <= tren };
  });
}

/** Tọa độ vẽ kết quả hai lần thi trong khung 400 × 300 (cột lần 1 ở x = 130, lần 2 ở x = 300; điểm 30..100 theo chiều dọc). */
export const Y_DIEM = (s: number) => 262 - (Math.max(30, Math.min(100, s)) - 30) * (236 / 70);
export const COT_THI = [130, 300] as const;
export function toaDoThi(kq: KetQuaThi) {
  const lech = (i: number) => ((i % 7) - 3) * 6;
  const laNhom = new Set(kq.nhom);
  const cot = (diem: number[], c: number) => diem.map((s, i) => ({ x: COT_THI[c] + lech(i), y: Y_DIEM(s), nhom: laNhom.has(i) }));
  return { c1: cot(kq.lan1, 0), c2: cot(kq.lan2, 1) };
}

/** Tọa độ khung 400 × 366 của minh họa lấy mẫu: trục ngang 35..65, hàng thứ i (0..19) của 20 khoảng. */
export const X_KTC = (v: number) => 44 + (Math.max(35, Math.min(65, v)) - 35) * (340 / 30);
export const Y_KTC = (i: number) => 44 + i * 14.5;
