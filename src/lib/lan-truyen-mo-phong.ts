// Phần tính toán (không đụng DOM) của minh họa "lan-truyen" (Học phần 6, bài 4). Dùng chung lúc build (frontmatter Astro,
// vẽ trạng thái ban đầu khi chưa có JS) và trong trình duyệt (src/scripts/minh-hoa/lan-truyen.ts).
// Đây là MÔ HÌNH GIẢ rất đơn giản để minh họa ý, không phải số liệu thật và không mô phỏng một mạng xã hội cụ thể nào.
// Mạng: 60 người, vị trí từ bộ số giả ngẫu nhiên có hạt (mulberry32, src/lib/gia-ngau-nhien.ts) trên lưới 10 × 6 có xê dịch;
// mỗi người nối với 3 người gần nhất (gộp hai chiều) và thêm vài mối quen ở xa.
// Lan truyền theo vòng: người mới nhận tin ở vòng trước, nếu quyết định chia sẻ (xác suất p), gửi tin cho mọi người quen;
// người nhận tin lần đầu vào vòng này. Người khởi đầu luôn chia sẻ. Mỗi người chỉ quyết định một lần.
import { taoNgauNhien } from './gia-ngau-nhien.ts';

export const SO_NGUOI = 60;
const COT = 10, HANG = 6, RONG = 400, CAO = 260, LE = 20;
export const KHUNG = { rong: RONG, cao: CAO };
/** Xác suất một người nhận tin rồi chia sẻ tiếp: bình thường và khi nhiều người dừng lại kiểm tra trước khi chia sẻ. */
export const XAC_SUAT = { thuong: 0.6, kiemTra: 0.25 };
export const SO_VONG_TOI_DA = 15;

export interface Mang { x: number[]; y: number[]; canh: [number, number][]; ke: number[][] }

/** Tạo mạng giả cố định theo hạt giống. */
export function taoMang(hat: number): Mang {
  const { rand } = taoNgauNhien(hat);
  const x: number[] = [], y: number[] = [];
  const dx = (RONG - 2 * LE) / (COT - 1), dy = (CAO - 2 * LE) / (HANG - 1);
  for (let h = 0; h < HANG; h++)
    for (let c = 0; c < COT; c++) {
      x.push(Math.round((LE + c * dx + (rand() - 0.5) * dx * 0.6) * 10) / 10);
      y.push(Math.round((LE + h * dy + (rand() - 0.5) * dy * 0.6) * 10) / 10);
    }
  const n = x.length;
  const co = new Set<string>();
  const canh: [number, number][] = [];
  const them = (a: number, b: number) => {
    if (a === b) return;
    const k = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (co.has(k)) return;
    co.add(k);
    canh.push(a < b ? [a, b] : [b, a]);
  };
  for (let i = 0; i < n; i++) {
    const gan = [...Array(n).keys()].filter((j) => j !== i).sort((a, b) => (x[a] - x[i]) ** 2 + (y[a] - y[i]) ** 2 - ((x[b] - x[i]) ** 2 + (y[b] - y[i]) ** 2));
    gan.slice(0, 3).forEach((j) => them(i, j));
  }
  for (let k = 0; k < 5; k++) them(Math.floor(rand() * n), Math.floor(rand() * n));
  const ke: number[][] = Array.from({ length: n }, () => []);
  canh.forEach(([a, b]) => { ke[a].push(b); ke[b].push(a); });
  return { x, y, canh, ke };
}

export interface KetQua {
  /** Vòng nhận tin của từng người (0 = người khởi đầu, -1 = không nhận). */
  vong: number[];
  /** Người có chia sẻ tiếp hay không. */
  chiaSe: boolean[];
  /** Số người đã nhận tin (cộng dồn) sau mỗi vòng, phần tử đầu là vòng 0 (một người). */
  congDon: number[];
}

/** Chạy một lần lan truyền trên mạng m, bắt đầu từ người `goc`, xác suất chia sẻ p. */
export function lanTruyen(m: Mang, hat: number, p: number, goc = 0): KetQua {
  const { rand } = taoNgauNhien(hat);
  const n = m.x.length;
  const vong = Array(n).fill(-1), chiaSe = Array(n).fill(false);
  vong[goc] = 0;
  chiaSe[goc] = true;
  let moi = [goc];
  const congDon = [1];
  for (let v = 1; v <= SO_VONG_TOI_DA && moi.length; v++) {
    const sau: number[] = [];
    for (const i of moi) {
      if (!chiaSe[i]) continue;
      for (const j of m.ke[i]) if (vong[j] < 0) { vong[j] = v; sau.push(j); }
    }
    // Mỗi người mới nhận tin quyết định một lần: chia sẻ tiếp hay không.
    for (const j of sau) chiaSe[j] = rand() < p;
    moi = sau;
    if (sau.length) congDon.push(congDon[congDon.length - 1] + sau.length);
  }
  return { vong, chiaSe, congDon };
}

/** Người ở gần giữa khung (làm người khởi đầu cho dễ nhìn). */
export const nguoiGiua = (m: Mang) => {
  let best = 0, d = Infinity;
  m.x.forEach((xi, i) => {
    const di = (xi - RONG / 2) ** 2 + (m.y[i] - CAO / 2) ** 2;
    if (di < d) { d = di; best = i; }
  });
  return best;
};

/** Trung bình số người nhận tin qua `lan` lần chạy (hạt 1..lan), dùng để ghi kết quả mô hình lúc build và để tự kiểm. */
export function trungBinhNhan(m: Mang, p: number, lan: number, goc: number): number {
  let s = 0;
  for (let h = 1; h <= lan; h++) {
    const k = lanTruyen(m, h * 7919, p, goc).congDon;
    s += k[k.length - 1];
  }
  return s / lan;
}
