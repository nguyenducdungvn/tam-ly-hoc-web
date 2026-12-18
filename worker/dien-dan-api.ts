// Bộ xử lý API diễn đàn /api/dien-dan/* (SPEC §16). Thuần: nhận kho và hàm lấy khóa qua tham số,
// nên kiểm thử được trong Node (worker/dien-dan.test.ts) mà không cần Cloudflare.
// Thứ tự: cấu hình (thiếu → 503) → JWT Access (thiếu → 401, sai → 403) → đường dẫn/phương thức →
// với request ghi: Origin → chỉ JSON → body ≤ 16 KB → kiểm dữ liệu → kho (quyền, biệt danh, nhịp).
// Không ghi log, không đọc IP hay User-Agent. Phản hồi không bao giờ chứa email.
import { JWT_HEADER, kiemTraJwt, type LayKhoa } from './access.ts';
import { GIOI_HAN, docCauHinh, docId, docTrang, kiemBietDanh, kiemNoiDung, kiemTieuDe, originHopLe, type NguoiDung } from './dien-dan-logic.ts';
import { readBody } from './http.ts';
import type { KetQua, KhoDienDan } from './kho-dien-dan.ts';

type HuaHen<T> = T | Promise<T>;
/** Các thao tác của kho; Durable Object DienDan cung cấp đúng các hàm này qua RPC. */
type KhoNoiBo = Omit<KhoDienDan, 'donNhip' | 'hanDonNhip'>; // hai hàm dọn bảng nhịp chỉ dùng bên trong Durable Object
export type KhoApi = { [K in keyof KhoNoiBo]: KhoNoiBo[K] extends (...a: infer A) => infer R ? (...a: A) => HuaHen<R> : never };

export interface PhuThuoc {
  env: { TEAM_DOMAIN?: unknown; POLICY_AUD?: unknown; ADMIN_EMAILS?: unknown };
  kho: () => KhoApi;
  layKhoa: (teamDomain: string) => LayKhoa;
  now?: () => number;
}

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};
const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });
export const loiRa = (status: number, loi: string, extra?: Record<string, string>, truong?: string) =>
  json(truong ? { loi, truong } : { loi }, status, extra);

function traKetQua<T>(r: KetQua<T>, status = 200): Response {
  if (r.ok) return json(r.data, status);
  return loiRa(r.status, r.loi, r.retryAfter !== undefined ? { 'Retry-After': String(r.retryAfter) } : undefined);
}

async function docThan(req: Request): Promise<Record<string, unknown> | Response> {
  if (!(req.headers.get('content-type') ?? '').toLowerCase().startsWith('application/json')) return loiRa(415, 'chi-nhan-json');
  const text = await readBody(req, GIOI_HAN.body);
  if (text === null) return loiRa(413, 'qua-lon');
  try {
    const v: unknown = JSON.parse(text);
    if (typeof v !== 'object' || v === null || Array.isArray(v)) return loiRa(400, 'json');
    return v as Record<string, unknown>;
  } catch {
    return loiRa(400, 'json');
  }
}

const sai = (truong: string, loi: string) => loiRa(400, 'du-lieu-' + loi, undefined, truong);

export async function xuLyDienDan(req: Request, url: URL, d: PhuThuoc): Promise<Response> {
  const now = (d.now ?? Date.now)();
  // 1. Cấu hình: thiếu thì đóng cửa, không bao giờ cho qua.
  const cfg = docCauHinh(d.env);
  if (!cfg) return loiRa(503, 'chua-cau-hinh');

  // 2. Xác thực JWT của Cloudflare Access trước mọi thứ khác.
  const token = req.headers.get(JWT_HEADER);
  if (!token) return loiRa(401, 'chua-dang-nhap');
  let kq;
  try {
    kq = await kiemTraJwt(token, cfg, d.layKhoa(cfg.teamDomain), now);
  } catch {
    return loiRa(503, 'tam-loi', { 'Retry-After': '60' }); // không tải được khóa công khai: từ chối, không cho qua
  }
  if (!kq.ok) return loiRa(403, 'jwt-khong-hop-le');
  const nguoi: NguoiDung = { email: kq.email, quanTri: cfg.admins.has(kq.email) };

  // 3. Đường dẫn và phương thức.
  const sub = url.pathname.replace(/^\/api\/dien-dan/, '').replace(/\/+$/, '');
  const m = req.method;
  let route: string;
  let id: number | null = null;
  let allow: string;
  if (sub === '/toi') [route, allow] = ['toi', 'GET, PUT, DELETE'];
  else if (sub === '/chu-de') [route, allow] = ['ds', 'GET, POST'];
  else if (/^\/chu-de\/[^/]+$/.test(sub)) [route, allow, id] = ['cd', 'GET, PATCH, DELETE', docId(sub.split('/')[2])];
  else if (/^\/chu-de\/[^/]+\/tra-loi$/.test(sub)) [route, allow, id] = ['tl-moi', 'POST', docId(sub.split('/')[2])];
  else if (/^\/tra-loi\/[^/]+$/.test(sub)) [route, allow, id] = ['tl', 'PATCH, DELETE', docId(sub.split('/')[2])];
  else return loiRa(404, 'khong-co');
  if (!allow.split(', ').includes(m)) return loiRa(405, 'phuong-thuc', { Allow: allow });
  if (route !== 'toi' && route !== 'ds' && id === null) return loiRa(404, 'khong-co');

  const kho = d.kho();
  // 4. Đọc
  if (m === 'GET') {
    if (route === 'toi') return traKetQua(await kho.toi(nguoi));
    if (route === 'ds') {
      const trang = docTrang(url.searchParams.get('trang'));
      if (trang === null) return sai('trang', 'sai');
      const r = await kho.danhSach(nguoi, trang);
      return r.ok ? json({ ...r.data, laQuanTri: nguoi.quanTri }) : traKetQua(r);
    }
    const r = await kho.xem(nguoi, id!);
    return r.ok ? json({ ...r.data, laQuanTri: nguoi.quanTri }) : traKetQua(r);
  }

  // 5. Ghi: kiểm Origin (chống CSRF).
  if (!originHopLe(req.headers.get('origin'), url)) return loiRa(403, 'origin');
  if (m === 'DELETE') {
    if (route === 'toi') {
      // Xóa hồ sơ của chính mình. ?xoaBai=1: xóa luôn mọi bài của mình (giao diện hỏi xác nhận trước).
      const xb = url.searchParams.get('xoaBai');
      if (xb !== null && xb !== '1') return sai('xoaBai', 'sai');
      return traKetQua(await kho.xoaHoSo(nguoi, xb === '1'));
    }
    return traKetQua(route === 'cd' ? await kho.xoaChuDe(nguoi, id!) : await kho.xoaTraLoi(nguoi, id!));
  }
  const body = await docThan(req);
  if (body instanceof Response) return body;

  if (route === 'toi') {
    const b = kiemBietDanh(body.bietDanh);
    if (!b.ok) return sai(b.truong, b.loi);
    return traKetQua(await kho.datBietDanh(nguoi, b.v, now));
  }
  if (route === 'ds' || route === 'cd') {
    const t = kiemTieuDe(body.tieuDe);
    if (!t.ok) return sai(t.truong, t.loi);
    const c = kiemNoiDung(body.noiDung);
    if (!c.ok) return sai(c.truong, c.loi);
    return route === 'ds' ? traKetQua(await kho.taoChuDe(nguoi, t.v, c.v, now), 201) : traKetQua(await kho.suaChuDe(nguoi, id!, t.v, c.v, now));
  }
  const c = kiemNoiDung(body.noiDung);
  if (!c.ok) return sai(c.truong, c.loi);
  return route === 'tl-moi' ? traKetQua(await kho.traLoi(nguoi, id!, c.v, now), 201) : traKetQua(await kho.suaTraLoi(nguoi, id!, c.v, now));
}
