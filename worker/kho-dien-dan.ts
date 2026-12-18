// Kho dữ liệu diễn đàn trên SQLite (SPEC §16). Dùng trong Durable Object DienDan (worker/dien-dan.ts);
// nhận một đối tượng SQL tối giản nên cũng chạy được với node:sqlite khi kiểm thử.
// Lưu: email (chỉ để nhận ra tác giả, không bao giờ trả ra ngoài), biệt danh, nội dung, thời điểm. Không lưu IP, User-Agent.
// Xóa là xóa thật (DELETE), xóa chủ đề thì xóa luôn các trả lời của nó.
import { GIOI_HAN, duocSua, duocXoa, khoaBietDanh, type NguoiDung } from './dien-dan-logic.ts';

export type GiaTriSql = string | number | null;
export interface Sql {
  exec(query: string, ...bindings: GiaTriSql[]): { toArray(): unknown[] };
}

export const LUOC_DO = [
  `CREATE TABLE IF NOT EXISTS ho_so (
     email TEXT PRIMARY KEY,
     biet_danh TEXT NOT NULL,
     khoa TEXT NOT NULL UNIQUE,
     tao INTEGER NOT NULL,
     sua INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS chu_de (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     email TEXT NOT NULL,
     tieu_de TEXT NOT NULL,
     noi_dung TEXT NOT NULL,
     tao INTEGER NOT NULL,
     sua INTEGER,
     so_tra_loi INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS tra_loi (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     chu_de INTEGER NOT NULL,
     email TEXT NOT NULL,
     noi_dung TEXT NOT NULL,
     tao INTEGER NOT NULL,
     sua INTEGER)`,
  `CREATE INDEX IF NOT EXISTS tra_loi_chu_de ON tra_loi (chu_de, id)`,
  `CREATE TABLE IF NOT EXISTS nhip (email TEXT NOT NULL, luc INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS nhip_email ON nhip (email, luc)`,
];

/** Dạng trả ra ngoài: KHÔNG có email, chỉ có cờ cuaToi. */
export interface ChuDeTomTat {
  id: number;
  tieuDe: string;
  tacGia: string | null;
  tao: number;
  sua: number | null;
  soTraLoi: number;
  cuaToi: boolean;
}
export interface ChuDeDayDu extends ChuDeTomTat {
  noiDung: string;
}
export interface TraLoi {
  id: number;
  noiDung: string;
  tacGia: string | null;
  tao: number;
  sua: number | null;
  cuaToi: boolean;
}

export type KetQua<T> = { ok: true; data: T } | { ok: false; status: number; loi: string; retryAfter?: number };
const ok = <T>(data: T): KetQua<T> => ({ ok: true, data });
const loi = (status: number, l: string, retryAfter?: number): KetQua<never> =>
  retryAfter === undefined ? { ok: false, status, loi: l } : { ok: false, status, loi: l, retryAfter };

interface HangChuDe {
  id: number;
  email: string;
  tieu_de: string;
  noi_dung: string;
  tao: number;
  sua: number | null;
  so_tra_loi: number;
  biet_danh: string | null;
}
interface HangTraLoi {
  id: number;
  chu_de: number;
  email: string;
  noi_dung: string;
  tao: number;
  sua: number | null;
  biet_danh: string | null;
}

export class KhoDienDan {
  private sql: Sql;
  constructor(sql: Sql) {
    this.sql = sql;
    for (const q of LUOC_DO) sql.exec(q);
  }

  private rows<T>(q: string, ...b: GiaTriSql[]): T[] {
    return this.sql.exec(q, ...b).toArray() as T[];
  }
  private one<T>(q: string, ...b: GiaTriSql[]): T | undefined {
    return this.rows<T>(q, ...b)[0];
  }

  private bietDanhCua(email: string): string | null {
    return this.one<{ biet_danh: string }>('SELECT biet_danh FROM ho_so WHERE email = ?', email)?.biet_danh ?? null;
  }

  /** Ghi nhận một lần viết; vượt GIOI_HAN.nhipSoBai trong cửa sổ thì từ chối (trả số giây phải chờ). */
  private nhip(email: string, now: number): number | null {
    const tu = now - GIOI_HAN.nhipCuaSoMs;
    this.sql.exec('DELETE FROM nhip WHERE luc <= ?', tu);
    const r = this.one<{ n: number; cu: number | null }>('SELECT COUNT(*) AS n, MIN(luc) AS cu FROM nhip WHERE email = ? AND luc > ?', email, tu);
    if (r && r.n >= GIOI_HAN.nhipSoBai) return Math.max(1, Math.ceil(((r.cu ?? now) + GIOI_HAN.nhipCuaSoMs - now) / 1000));
    this.sql.exec('INSERT INTO nhip (email, luc) VALUES (?, ?)', email, now);
    return null;
  }

  /** Điều kiện chung trước khi viết: có biệt danh, chưa vượt nhịp. */
  private truocKhiViet(n: NguoiDung, now: number): KetQua<never> | null {
    if (!this.bietDanhCua(n.email)) return loi(409, 'can-biet-danh');
    const cho = this.nhip(n.email, now);
    return cho === null ? null : loi(429, 'qua-nhanh', cho);
  }

  private chuDe(h: HangChuDe, n: NguoiDung): ChuDeDayDu {
    return { id: h.id, tieuDe: h.tieu_de, noiDung: h.noi_dung, tacGia: h.biet_danh, tao: h.tao, sua: h.sua, soTraLoi: h.so_tra_loi, cuaToi: h.email === n.email };
  }
  private traLoiRa(h: HangTraLoi, n: NguoiDung): TraLoi {
    return { id: h.id, noiDung: h.noi_dung, tacGia: h.biet_danh, tao: h.tao, sua: h.sua, cuaToi: h.email === n.email };
  }
  private hangChuDe(id: number): HangChuDe | undefined {
    return this.one<HangChuDe>(
      'SELECT c.*, h.biet_danh AS biet_danh FROM chu_de c LEFT JOIN ho_so h ON h.email = c.email WHERE c.id = ?',
      id,
    );
  }
  private hangTraLoi(id: number): HangTraLoi | undefined {
    return this.one<HangTraLoi>('SELECT * FROM tra_loi WHERE id = ?', id);
  }

  toi(n: NguoiDung): KetQua<{ bietDanh: string | null; laQuanTri: boolean }> {
    return ok({ bietDanh: this.bietDanhCua(n.email), laQuanTri: n.quanTri });
  }

  datBietDanh(n: NguoiDung, bietDanh: string, now: number): KetQua<{ bietDanh: string; laQuanTri: boolean }> {
    const khoa = khoaBietDanh(bietDanh);
    const trung = this.one<{ email: string }>('SELECT email FROM ho_so WHERE khoa = ?', khoa);
    if (trung && trung.email !== n.email) return loi(409, 'biet-danh-trung');
    this.sql.exec(
      `INSERT INTO ho_so (email, biet_danh, khoa, tao, sua) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET biet_danh = excluded.biet_danh, khoa = excluded.khoa, sua = excluded.sua`,
      n.email,
      bietDanh,
      khoa,
      now,
      now,
    );
    return ok({ bietDanh, laQuanTri: n.quanTri });
  }

  danhSach(n: NguoiDung, trang: number): KetQua<{ chuDe: ChuDeTomTat[]; trang: number; soTrang: number; tong: number }> {
    const tong = this.one<{ n: number }>('SELECT COUNT(*) AS n FROM chu_de')?.n ?? 0;
    const soTrang = Math.max(1, Math.ceil(tong / GIOI_HAN.moiTrang));
    const rows = this.rows<HangChuDe>(
      `SELECT c.id, c.email, c.tieu_de, '' AS noi_dung, c.tao, c.sua, c.so_tra_loi, h.biet_danh AS biet_danh
       FROM chu_de c LEFT JOIN ho_so h ON h.email = c.email ORDER BY c.id DESC LIMIT ? OFFSET ?`,
      GIOI_HAN.moiTrang,
      (trang - 1) * GIOI_HAN.moiTrang,
    );
    const chuDe = rows.map((h) => {
      const { noiDung: _bo, ...tt } = this.chuDe(h, n);
      return tt;
    });
    return ok({ chuDe, trang, soTrang, tong });
  }

  xem(n: NguoiDung, id: number): KetQua<{ chuDe: ChuDeDayDu; traLoi: TraLoi[] }> {
    const h = this.hangChuDe(id);
    if (!h) return loi(404, 'khong-co');
    const tl = this.rows<HangTraLoi>(
      'SELECT t.*, h.biet_danh AS biet_danh FROM tra_loi t LEFT JOIN ho_so h ON h.email = t.email WHERE t.chu_de = ? ORDER BY t.id ASC',
      id,
    );
    return ok({ chuDe: this.chuDe(h, n), traLoi: tl.map((t) => this.traLoiRa(t, n)) });
  }

  taoChuDe(n: NguoiDung, tieuDe: string, noiDung: string, now: number): KetQua<{ id: number }> {
    const chan = this.truocKhiViet(n, now);
    if (chan) return chan;
    const r = this.one<{ id: number }>(
      'INSERT INTO chu_de (email, tieu_de, noi_dung, tao) VALUES (?, ?, ?, ?) RETURNING id',
      n.email,
      tieuDe,
      noiDung,
      now,
    );
    return ok({ id: Number(r!.id) });
  }

  suaChuDe(n: NguoiDung, id: number, tieuDe: string, noiDung: string, now: number): KetQua<{ id: number }> {
    const h = this.hangChuDe(id);
    if (!h) return loi(404, 'khong-co');
    if (!duocSua(h.email, n)) return loi(403, 'khong-duoc-phep');
    const chan = this.truocKhiViet(n, now);
    if (chan) return chan;
    this.sql.exec('UPDATE chu_de SET tieu_de = ?, noi_dung = ?, sua = ? WHERE id = ?', tieuDe, noiDung, now, id);
    return ok({ id });
  }

  xoaChuDe(n: NguoiDung, id: number): KetQua<{ id: number }> {
    const h = this.hangChuDe(id);
    if (!h) return loi(404, 'khong-co');
    if (!duocXoa(h.email, n)) return loi(403, 'khong-duoc-phep');
    this.sql.exec('DELETE FROM tra_loi WHERE chu_de = ?', id);
    this.sql.exec('DELETE FROM chu_de WHERE id = ?', id);
    return ok({ id });
  }

  traLoi(n: NguoiDung, chuDeId: number, noiDung: string, now: number): KetQua<{ id: number }> {
    const h = this.hangChuDe(chuDeId);
    if (!h) return loi(404, 'khong-co');
    if (h.so_tra_loi >= GIOI_HAN.traLoiToiDa) return loi(409, 'chu-de-day');
    const chan = this.truocKhiViet(n, now);
    if (chan) return chan;
    const r = this.one<{ id: number }>(
      'INSERT INTO tra_loi (chu_de, email, noi_dung, tao) VALUES (?, ?, ?, ?) RETURNING id',
      chuDeId,
      n.email,
      noiDung,
      now,
    );
    this.sql.exec('UPDATE chu_de SET so_tra_loi = so_tra_loi + 1 WHERE id = ?', chuDeId);
    return ok({ id: Number(r!.id) });
  }

  suaTraLoi(n: NguoiDung, id: number, noiDung: string, now: number): KetQua<{ id: number; chuDe: number }> {
    const t = this.hangTraLoi(id);
    if (!t) return loi(404, 'khong-co');
    if (!duocSua(t.email, n)) return loi(403, 'khong-duoc-phep');
    const chan = this.truocKhiViet(n, now);
    if (chan) return chan;
    this.sql.exec('UPDATE tra_loi SET noi_dung = ?, sua = ? WHERE id = ?', noiDung, now, id);
    return ok({ id, chuDe: t.chu_de });
  }

  xoaTraLoi(n: NguoiDung, id: number): KetQua<{ id: number; chuDe: number }> {
    const t = this.hangTraLoi(id);
    if (!t) return loi(404, 'khong-co');
    if (!duocXoa(t.email, n)) return loi(403, 'khong-duoc-phep');
    this.sql.exec('DELETE FROM tra_loi WHERE id = ?', id);
    this.sql.exec('UPDATE chu_de SET so_tra_loi = MAX(0, so_tra_loi - 1) WHERE id = ?', t.chu_de);
    return ok({ id, chuDe: t.chu_de });
  }
}
