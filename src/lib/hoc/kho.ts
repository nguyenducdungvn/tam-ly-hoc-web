// Kiểu dữ liệu, giới hạn và hàm làm sạch cho công cụ học (tự kiểm tra, thẻ ghi nhớ, nhật ký, bài đã học xong).
// Mã thuần (không đụng DOM, không import gì) để chạy được cả trong trình duyệt lẫn trong kiểm thử Node.
// Mọi dữ liệu này CHỈ lưu trong localStorage của trình duyệt, không gửi lên máy chủ.
//
// Khi thêm học phần mới: không cần sửa tệp này. Danh sách courseId hợp lệ lấy từ src/data/curriculum.ts
// (allCourses, đã có đủ 22 học phần) và được truyền vào qua tham số `courseIds`.

export const KEY_QUIZ = 'tlh:quiz';
export const KEY_THE = 'tlh:the';
export const KEY_NHATKY = 'tlh:nhatky';
export const KEY_BAI = 'tlh:bai';

export const GIOI_HAN = {
  /** Nhật ký: số ký tự tối đa của tiêu đề, nội dung, nhãn hoạt động; số mục tối đa. */
  nkTieuDe: 120,
  nkNoiDung: 20000,
  nkNhan: 150,
  nkSoMuc: 500,
  /** Số câu đã làm tối đa lưu cho mỗi học phần; số thẻ tối đa mỗi học phần; số bài đã học xong. */
  cauMoiHp: 500,
  theMoiHp: 3000,
  bai: 500,
} as const;

export type Ids = ReadonlySet<string>;

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
/** Mã câu hỏi, mã thẻ: bắt đầu bằng chữ hoặc số (chặn "__proto__"), tối đa 60 ký tự. */
const MA = /^[A-Za-z0-9][A-Za-z0-9_-]{0,59}$/;
/** Slug bài học. */
export const SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;
/** Hoạt động gia đình: "gia-dinh/<slug>". */
export const HOAT_DONG = /^gia-dinh\/[a-z0-9][a-z0-9-]{0,79}$/;
const NGAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const ID_NK = /^[a-z0-9]{6,32}$/;

/** Ngày dạng YYYY-MM-DD có thật (không nhận 2026-02-31). */
export function laNgay(x: unknown): x is string {
  if (typeof x !== 'string') return false;
  const m = NGAY.exec(x);
  if (!m) return false;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.getFullYear() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]);
}
/** Ngày theo giờ máy người dùng, dạng YYYY-MM-DD. */
export function ngayCua(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function homNay(): string {
  return ngayCua(new Date());
}
export function congNgay(ngay: string, n: number): string {
  const m = NGAY.exec(ngay);
  if (!m) return ngay;
  return ngayCua(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + n));
}
/** "2026-12-18" -> "18/12/2026". */
export function ngayVN(ngay: string): string {
  const m = NGAY.exec(ngay.slice(0, 10));
  return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
}
const laThoiDiem = (x: unknown): x is string =>
  typeof x === 'string' && x.length <= 40 && /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(x) && !Number.isNaN(Date.parse(x));
const soNguyen = (x: unknown, min: number, max: number): x is number =>
  typeof x === 'number' && Number.isInteger(x) && x >= min && x <= max;
/** Bỏ ký tự điều khiển (trừ xuống dòng, tab). */
const sachChu = (s: string, max: number) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max);

// ---------- Tự kiểm tra (tlh:quiz) ----------
export interface QuizLan {
  /** Phần trăm đúng trên tổng số câu, 0-100. */
  pct: number;
  right: number;
  total: number;
  /** Ngày làm xong, YYYY-MM-DD. */
  at: string;
}
export interface QuizHp {
  /** Mã câu -> chỉ số phương án đã chọn (0 = A). */
  a: Record<string, number>;
  /** Tổng số câu của học phần lúc lưu (để trang Hồ sơ tóm tắt). */
  n: number;
  /** Lần làm trọn (trả lời hết mọi câu) gần nhất. */
  last: QuizLan | null;
}
export type QuizData = Record<string, QuizHp>;

export function lamSachQuiz(raw: unknown, courseIds: Ids): QuizData {
  const out: QuizData = {};
  if (!isObj(raw)) return out;
  for (const [cid, v] of Object.entries(raw)) {
    if (!courseIds.has(cid) || !isObj(v)) continue;
    const hp: QuizHp = { a: {}, n: soNguyen(v.n, 0, 1000) ? v.n : 0, last: null };
    if (isObj(v.a)) {
      let k = 0;
      for (const [qid, o] of Object.entries(v.a)) {
        if (k >= GIOI_HAN.cauMoiHp) break;
        if (MA.test(qid) && soNguyen(o, 0, 9)) { hp.a[qid] = o; k++; }
      }
    }
    const l = v.last;
    if (isObj(l) && soNguyen(l.total, 1, 1000) && soNguyen(l.right, 0, l.total) && soNguyen(l.pct, 0, 100) && laNgay(l.at)) {
      hp.last = { pct: l.pct, right: l.right, total: l.total, at: l.at };
    }
    if (Object.keys(hp.a).length || hp.last) out[cid] = hp;
  }
  return out;
}

// ---------- Thẻ ghi nhớ (tlh:the) ----------
export interface TheTrangThai {
  /** Hộp Leitner 1-5. */
  b: number;
  /** Ngày đến hạn ôn, YYYY-MM-DD. */
  d: string;
}
export type TheData = Record<string, Record<string, TheTrangThai>>;

export function lamSachThe(raw: unknown, courseIds: Ids): TheData {
  const out: TheData = {};
  if (!isObj(raw)) return out;
  for (const [cid, v] of Object.entries(raw)) {
    if (!courseIds.has(cid) || !isObj(v)) continue;
    const hp: Record<string, TheTrangThai> = {};
    let k = 0;
    for (const [id, s] of Object.entries(v)) {
      if (k >= GIOI_HAN.theMoiHp) break;
      if (MA.test(id) && isObj(s) && soNguyen(s.b, 1, 5) && laNgay(s.d)) { hp[id] = { b: s.b, d: s.d }; k++; }
    }
    if (k) out[cid] = hp;
  }
  return out;
}

// ---------- Nhật ký (tlh:nhatky) ----------
export interface MucNhatKy {
  id: string;
  /** Tiêu đề (tùy chọn). */
  t: string;
  /** Nội dung. */
  c: string;
  /** courseId hoặc "". */
  k: string;
  /** Slug bài trong học phần k, hoặc "". */
  b: string;
  /** Hoạt động gia đình "gia-dinh/<slug>", hoặc "". */
  h: string;
  /** Tên hiển thị của hoạt động (chỉ khi có h). */
  hn: string;
  /** Thời điểm tạo, thời điểm sửa lần cuối (ISO, giờ UTC). */
  tao: string;
  sua: string;
}

export function lamSachMucNhatKy(m: unknown, courseIds: Ids): MucNhatKy | null {
  if (!isObj(m) || typeof m.id !== 'string' || !ID_NK.test(m.id) || typeof m.c !== 'string' || !laThoiDiem(m.tao)) return null;
  const c = sachChu(m.c, GIOI_HAN.nkNoiDung);
  if (!c.trim()) return null;
  const k = typeof m.k === 'string' && courseIds.has(m.k) ? m.k : '';
  const h = typeof m.h === 'string' && HOAT_DONG.test(m.h) ? m.h : '';
  return {
    id: m.id,
    t: typeof m.t === 'string' ? sachChu(m.t, GIOI_HAN.nkTieuDe).replace(/[\r\n\t]+/g, ' ') : '',
    c,
    k,
    b: k && typeof m.b === 'string' && SLUG.test(m.b) ? m.b : '',
    h,
    hn: h && typeof m.hn === 'string' ? sachChu(m.hn, GIOI_HAN.nkNhan).replace(/[\r\n\t]+/g, ' ') : '',
    tao: m.tao,
    sua: laThoiDiem(m.sua) ? m.sua : '',
  };
}

/** Danh sách mục nhật ký, mới nhất trước, không trùng mã, tối đa GIOI_HAN.nkSoMuc mục. */
export function lamSachNhatKy(raw: unknown, courseIds: Ids): MucNhatKy[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: MucNhatKy[] = [];
  for (const x of raw.slice(0, GIOI_HAN.nkSoMuc * 2)) {
    const m = lamSachMucNhatKy(x, courseIds);
    if (m && !seen.has(m.id)) { seen.add(m.id); out.push(m); }
  }
  return sapXepNhatKy(out).slice(0, GIOI_HAN.nkSoMuc);
}
export function sapXepNhatKy(list: MucNhatKy[]): MucNhatKy[] {
  return [...list].sort((a, b) => (a.tao < b.tao ? 1 : a.tao > b.tao ? -1 : 0));
}

// ---------- Bài đã học xong (tlh:bai) ----------
/**
 * Mỗi mục dạng "<tiền tố>/<slug bài>". Tiền tố: "nm" (bài chuyên sâu Học phần 1), "pt" (bài phổ thông),
 * hoặc một courseId bất kỳ (ví dụ "phat-trien/<slug>" cho bài chuyên sâu Học phần 2 và các học phần sau).
 */
export function lamSachBai(raw: unknown, courseIds: Ids): string[] {
  if (!Array.isArray(raw)) return [];
  const out = new Set<string>();
  for (const x of raw) {
    if (out.size >= GIOI_HAN.bai) break;
    if (typeof x !== 'string' || x.length > 120) continue;
    const i = x.indexOf('/');
    if (i < 1) continue;
    const pre = x.slice(0, i);
    if ((pre === 'nm' || pre === 'pt' || courseIds.has(pre)) && SLUG.test(x.slice(i + 1))) out.add(x);
  }
  return [...out];
}
