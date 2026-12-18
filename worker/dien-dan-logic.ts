// Logic thuần của diễn đàn (SPEC §16): kiểm dữ liệu, quyền, Origin, cấu hình. Không phụ thuộc Cloudflare.
import { chuanHoaTeamDomain } from './access.ts';

export const GIOI_HAN = {
  tieuDe: 120, // ký tự
  noiDung: 5000,
  bietDanh: 40,
  body: 16 * 1024, // byte
  nhipSoBai: 10, // tối đa 10 bài (tạo hoặc sửa) ...
  nhipCuaSoMs: 10 * 60 * 1000, // ... trong 10 phút, theo email
  moiTrang: 20, // chủ đề mỗi trang
  traLoiToiDa: 300, // trả lời tối đa mỗi chủ đề
} as const;

export const ORIGIN_CHO_PHEP: ReadonlySet<string> = new Set(['https://tamlyhoc.fyi', 'https://www.tamlyhoc.fyi']);
const HOST_DEV = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * Kiểm Origin cho request ghi (chống CSRF). Bắt buộc có Origin.
 * Cho phép localhost chỉ khi chính request cũng tới localhost (đang chạy wrangler dev), không bao giờ trên tên miền thật.
 */
export function originHopLe(origin: string | null, requestUrl: URL): boolean {
  if (!origin) return false;
  if (ORIGIN_CHO_PHEP.has(origin)) return true;
  if (!HOST_DEV.has(requestUrl.hostname)) return false;
  try {
    const o = new URL(origin);
    return (o.protocol === 'http:' || o.protocol === 'https:') && HOST_DEV.has(o.hostname) && o.origin === origin;
  } catch {
    return false;
  }
}

export interface CauHinh {
  teamDomain: string;
  aud: string;
  admins: ReadonlySet<string>;
}

/** Đọc cấu hình từ biến môi trường. Thiếu hoặc sai dạng TEAM_DOMAIN/POLICY_AUD → null (API trả 503, không cho qua). */
export function docCauHinh(env: { TEAM_DOMAIN?: unknown; POLICY_AUD?: unknown; ADMIN_EMAILS?: unknown }): CauHinh | null {
  const teamDomain = chuanHoaTeamDomain(env.TEAM_DOMAIN);
  const aud = typeof env.POLICY_AUD === 'string' ? env.POLICY_AUD.trim() : '';
  if (!teamDomain || !aud || aud.length > 200) return null;
  return { teamDomain, aud, admins: danhSachQuanTri(env.ADMIN_EMAILS) };
}

/** ADMIN_EMAILS: các email cách nhau bởi dấu phẩy, chấm phẩy hoặc khoảng trắng; so sánh không phân biệt hoa thường. */
export function danhSachQuanTri(v: unknown): Set<string> {
  if (typeof v !== 'string') return new Set();
  return new Set(
    v
      .split(/[\s,;]+/)
      .map((s) => s.trim().toLowerCase())
      .filter((s) => /^[^\s@]+@[^\s@]+$/.test(s)),
  );
}

const DIEU_KHIEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const soKyTu = (s: string) => [...s].length;

/** Văn bản nhiều dòng: chuẩn hóa NFC, \r\n → \n, bỏ ký tự điều khiển và ký tự định hướng ẩn, cắt khoảng trắng hai đầu. */
export function lamSachNhieuDong(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  return v.normalize('NFC').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').replace(DIEU_KHIEN, '').replace(/\n{4,}/g, '\n\n\n').trim();
}

/** Văn bản một dòng: như trên, gộp mọi khoảng trắng (kể cả xuống dòng) thành một dấu cách. */
export function lamSachMotDong(v: unknown): string | null {
  const s = lamSachNhieuDong(v);
  return s === null ? null : s.replace(/\s+/g, ' ');
}

export type KiemTra<T> = { ok: true; v: T } | { ok: false; truong: string; loi: 'thieu' | 'qua-dai' | 'sai' };

export function kiemBietDanh(v: unknown): KiemTra<string> {
  const s = lamSachMotDong(v);
  if (s === null) return { ok: false, truong: 'bietDanh', loi: 'sai' };
  if (!s) return { ok: false, truong: 'bietDanh', loi: 'thieu' };
  if (soKyTu(s) > GIOI_HAN.bietDanh) return { ok: false, truong: 'bietDanh', loi: 'qua-dai' };
  // Không nhận "@" để tránh vô tình dùng email làm tên hiển thị (email không bao giờ hiện cho người khác).
  if (s.includes('@')) return { ok: false, truong: 'bietDanh', loi: 'sai' };
  return { ok: true, v: s };
}

export function kiemTieuDe(v: unknown): KiemTra<string> {
  const s = lamSachMotDong(v);
  if (s === null) return { ok: false, truong: 'tieuDe', loi: 'sai' };
  if (!s) return { ok: false, truong: 'tieuDe', loi: 'thieu' };
  if (soKyTu(s) > GIOI_HAN.tieuDe) return { ok: false, truong: 'tieuDe', loi: 'qua-dai' };
  return { ok: true, v: s };
}

export function kiemNoiDung(v: unknown): KiemTra<string> {
  const s = lamSachNhieuDong(v);
  if (s === null) return { ok: false, truong: 'noiDung', loi: 'sai' };
  if (!s) return { ok: false, truong: 'noiDung', loi: 'thieu' };
  if (soKyTu(s) > GIOI_HAN.noiDung) return { ok: false, truong: 'noiDung', loi: 'qua-dai' };
  return { ok: true, v: s };
}

/** Khóa so trùng biệt danh: không phân biệt hoa thường và dấu cách thừa. */
export const khoaBietDanh = (s: string) => s.normalize('NFC').toLocaleLowerCase('vi').replace(/\s+/g, ' ').trim();

export interface NguoiDung {
  email: string; // chữ thường
  quanTri: boolean;
}

/** Chỉ tác giả được sửa bài của mình (kể cả quản trị cũng không sửa bài người khác). */
export const duocSua = (tacGiaEmail: string, n: NguoiDung) => tacGiaEmail === n.email;
/** Tác giả hoặc quản trị được xóa. */
export const duocXoa = (tacGiaEmail: string, n: NguoiDung) => tacGiaEmail === n.email || n.quanTri;

/** Mã số bài hợp lệ: số nguyên dương nhỏ hơn 2^31, dạng thập phân không có số 0 đầu. */
export function docId(s: string | undefined): number | null {
  if (!s || !/^[1-9][0-9]{0,9}$/.test(s)) return null;
  const n = Number(s);
  return n <= 2147483647 ? n : null;
}

/** Số trang (?trang=), mặc định 1, tối đa 100000. */
export function docTrang(s: string | null): number | null {
  if (s === null || s === '') return 1;
  const n = docId(s);
  return n !== null && n <= 100000 ? n : null;
}
