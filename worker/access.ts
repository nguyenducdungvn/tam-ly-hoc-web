// Kiểm tra JWT của Cloudflare Access (header Cf-Access-Jwt-Assertion) bằng WebCrypto thuần, không thư viện.
// Thuần túy: không phụ thuộc Cloudflare, chạy được trong Node để kiểm thử (worker/access.test.ts).
// Theo tài liệu Cloudflare "Validate JWTs" (agent chủ đọc 18/12/2026, docs/SOURCES.md S-KT-08):
// - khóa công khai ở <TEAM_DOMAIN>/cdn-cgi/access/certs (JSON có mảng keys dạng JWK, chọn theo kid);
//   Access xoay khóa định kỳ nên không mã cứng: lưu đệm có hạn, gặp kid lạ thì tải lại;
// - kiểm aud chứa POLICY_AUD, iss = TEAM_DOMAIN, exp ở tương lai, nbf không ở tương lai; email ở claim "email".

export const JWT_HEADER = 'Cf-Access-Jwt-Assertion';
/** Độ lệch đồng hồ cho phép khi so exp/nbf (giây). */
export const LECH_GIO_S = 30;
/** Thời gian giữ bộ khóa trong bộ nhớ đệm (mili giây). */
export const KHOA_TTL_MS = 60 * 60 * 1000;
/** Gặp kid lạ: không tải lại bộ khóa nhiều hơn một lần trong khoảng này (chống bị ép gọi liên tục). */
export const TAI_LAI_TOI_THIEU_MS = 60 * 1000;
/** Tải bộ khóa lỗi: chờ chừng này rồi mới thử tải lại (không dồn request tới trang certs khi Cloudflare đang lỗi). */
export const CHO_SAU_LOI_MS = 30 * 1000;
/** Làm mới bộ khóa bị lỗi: vẫn dùng tạm bộ khóa cũ nếu nó được tải chưa quá chừng này. */
export const KHOA_CU_TOI_DA_MS = 24 * 60 * 60 * 1000;

const TEAM_RE = /^https:\/\/[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.cloudflareaccess\.com$/;
const B64URL_RE = /^[A-Za-z0-9_-]+$/;

/** Chuẩn hóa TEAM_DOMAIN: bỏ khoảng trắng, dấu / cuối, thêm https:// nếu thiếu, chữ thường. Sai dạng → null. */
export function chuanHoaTeamDomain(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  let s = v.trim().toLowerCase().replace(/\/+$/, '');
  if (!s) return null;
  if (!s.startsWith('https://')) {
    if (s.includes('://')) return null;
    s = 'https://' + s;
  }
  return TEAM_RE.test(s) ? s : null;
}

export function base64UrlToBytes(s: string): Uint8Array {
  if (!B64URL_RE.test(s)) throw new Error('base64url');
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function docJson(part: string): Record<string, unknown> | null {
  try {
    const v: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(base64UrlToBytes(part)));
    return typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Hàm lấy khóa công khai theo kid. Trả null nếu không có khóa nào khớp. */
export type LayKhoa = (kid: string) => Promise<CryptoKey | null>;

export type KetQuaJwt =
  | { ok: true; email: string }
  | { ok: false; ly_do: 'thieu' | 'hinh-thuc' | 'alg' | 'kid' | 'chu-ky' | 'iss' | 'aud' | 'het-han' | 'nbf' | 'email' };

export interface CauHinhJwt {
  teamDomain: string; // đã chuẩn hóa
  aud: string;
}

/**
 * Kiểm tra JWT Access. Mọi trường hợp không chắc chắn đều trả ok:false (không bao giờ cho qua).
 * Lỗi khi tải khóa (mạng) được ném ra để phía gọi trả 503.
 */
export async function kiemTraJwt(token: string | null | undefined, cfg: CauHinhJwt, layKhoa: LayKhoa, nowMs = Date.now()): Promise<KetQuaJwt> {
  if (!token) return { ok: false, ly_do: 'thieu' };
  if (token.length > 16384) return { ok: false, ly_do: 'hinh-thuc' };
  const parts = token.split('.');
  if (parts.length !== 3 || parts.some((p) => !B64URL_RE.test(p))) return { ok: false, ly_do: 'hinh-thuc' };
  const header = docJson(parts[0]);
  const payload = docJson(parts[1]);
  if (!header || !payload) return { ok: false, ly_do: 'hinh-thuc' };
  // Chỉ nhận RS256. Từ chối "none", HS256 và mọi thuật toán khác (chống tấn công đổi thuật toán).
  if (header.alg !== 'RS256') return { ok: false, ly_do: 'alg' };
  if (typeof header.kid !== 'string' || header.kid.length === 0 || header.kid.length > 200) return { ok: false, ly_do: 'kid' };

  const key = await layKhoa(header.kid);
  if (!key) return { ok: false, ly_do: 'kid' };
  let sig: Uint8Array;
  try {
    sig = base64UrlToBytes(parts[2]);
  } catch {
    return { ok: false, ly_do: 'hinh-thuc' };
  }
  const data = new TextEncoder().encode(parts[0] + '.' + parts[1]);
  let hopLe = false;
  try {
    hopLe = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, data);
  } catch {
    hopLe = false;
  }
  if (!hopLe) return { ok: false, ly_do: 'chu-ky' };

  if (typeof payload.iss !== 'string' || payload.iss.replace(/\/+$/, '').toLowerCase() !== cfg.teamDomain) return { ok: false, ly_do: 'iss' };
  const aud = payload.aud;
  const auds = Array.isArray(aud) ? aud : [aud];
  if (!cfg.aud || !auds.some((a) => typeof a === 'string' && a === cfg.aud)) return { ok: false, ly_do: 'aud' };
  const now = Math.floor(nowMs / 1000);
  if (typeof payload.exp !== 'number' || !Number.isFinite(payload.exp) || payload.exp <= now - LECH_GIO_S) return { ok: false, ly_do: 'het-han' };
  if (payload.nbf !== undefined && (typeof payload.nbf !== 'number' || payload.nbf > now + LECH_GIO_S)) return { ok: false, ly_do: 'nbf' };
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+$/.test(email) || email.length > 254) return { ok: false, ly_do: 'email' };
  return { ok: true, email };
}

interface Jwk {
  kty?: unknown;
  kid?: unknown;
  n?: unknown;
  e?: unknown;
  alg?: unknown;
  use?: unknown;
}

/** Nhập các khóa RSA từ JSON của trang certs. Bỏ qua khóa không phải RSA hoặc thiếu trường. */
export async function nhapBoKhoa(json: unknown): Promise<Map<string, CryptoKey>> {
  const out = new Map<string, CryptoKey>();
  const keys = (json as { keys?: unknown } | null)?.keys;
  if (!Array.isArray(keys)) throw new Error('certs');
  for (const k of keys as Jwk[]) {
    if (!k || k.kty !== 'RSA' || typeof k.kid !== 'string' || typeof k.n !== 'string' || typeof k.e !== 'string') continue;
    if (k.alg !== undefined && k.alg !== 'RS256') continue;
    if (k.use !== undefined && k.use !== 'sig') continue;
    try {
      const key = await crypto.subtle.importKey(
        'jwk',
        { kty: 'RSA', n: k.n, e: k.e, alg: 'RS256', ext: true },
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
        false,
        ['verify'],
      );
      out.set(k.kid, key);
    } catch {
      // khóa hỏng: bỏ qua
    }
  }
  return out;
}

/**
 * Tạo hàm lấy khóa có bộ nhớ đệm cho một team domain.
 * - Đệm bộ khóa KHOA_TTL_MS; hết hạn thì tải lại.
 * - Gặp kid chưa có: tải lại ngay nếu lần tải trước đã quá TAI_LAI_TOI_THIEU_MS (khóa vừa được xoay).
 * - Tải lỗi: trong CHO_SAU_LOI_MS sau đó không thử tải lại (mọi lời gọi dùng kết quả như lúc lỗi).
 * - Tải lỗi mà còn bộ khóa cũ tải chưa quá KHOA_CU_TOI_DA_MS: dùng tạm bộ khóa cũ (khóa vẫn phải khớp kid và chữ ký).
 *   kid không có trong bộ khóa cũ, hoặc không có bộ khóa cũ dùng được: ném lỗi (phía gọi trả 503), không cho qua.
 */
export function taoLayKhoa(teamDomain: string, fetchFn: typeof fetch = fetch, nowFn: () => number = Date.now): LayKhoa {
  let keys = new Map<string, CryptoKey>();
  let taiLuc = -Infinity;
  let loiLuc = -Infinity;
  let dangTai: Promise<void> | null = null;

  async function tai(): Promise<void> {
    try {
      const res = await fetchFn(teamDomain + '/cdn-cgi/access/certs', { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('certs ' + res.status);
      keys = await nhapBoKhoa(await res.json());
      taiLuc = nowFn();
    } catch (e) {
      loiLuc = nowFn();
      throw e;
    }
  }
  function taiMot(): Promise<void> {
    if (!dangTai) dangTai = tai().finally(() => (dangTai = null));
    return dangTai;
  }
  /** Không làm mới được: dùng tạm bộ khóa cũ nếu còn dùng được và có kid; không thì ném lỗi. */
  function dungKhoaCu(now: number, kid: string, loi: unknown): CryptoKey {
    const k = now - taiLuc <= KHOA_CU_TOI_DA_MS ? keys.get(kid) : undefined;
    if (k) return k;
    throw loi instanceof Error ? loi : new Error('certs');
  }

  return async (kid: string) => {
    const now = nowFn();
    const canTai = now - taiLuc > KHOA_TTL_MS || (!keys.has(kid) && now - taiLuc > TAI_LAI_TOI_THIEU_MS);
    if (canTai) {
      if (now - loiLuc < CHO_SAU_LOI_MS) return dungKhoaCu(now, kid, new Error('certs: đang chờ sau lỗi'));
      try {
        await taiMot();
      } catch (e) {
        return dungKhoaCu(now, kid, e);
      }
    }
    return keys.get(kid) ?? null;
  };
}
