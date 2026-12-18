// Công cụ kiểm thử: tự tạo cặp khóa RSA bằng WebCrypto, ký JWT giả giống Cloudflare Access, giả trang certs.
// Chỉ dùng trong test (không nằm trong bản Worker).
export const TEAM = 'https://nhom-thu.cloudflareaccess.com';
export const AUD = 'aud-thu-0123456789abcdef';

export interface KhoaThu {
  kid: string;
  privateKey: CryptoKey;
  jwk: JsonWebKey & { kid: string };
}

export async function taoKhoa(kid: string): Promise<KhoaThu> {
  const kp = (await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  )) as CryptoKeyPair;
  const jwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
  return { kid, privateKey: kp.privateKey, jwk: { ...jwk, kid, alg: 'RS256', use: 'sig' } };
}

export function b64u(x: string | Uint8Array): string {
  const bytes = typeof x === 'string' ? new TextEncoder().encode(x) : x;
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function kyJwt(header: Record<string, unknown>, payload: Record<string, unknown>, privateKey: CryptoKey): Promise<string> {
  const data = b64u(JSON.stringify(header)) + '.' + b64u(JSON.stringify(payload));
  const sig = new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(data)));
  return data + '.' + b64u(sig);
}

/** Payload hợp lệ mặc định (giờ tính bằng giây). */
export function payloadHopLe(email: string, nowMs: number, them: Record<string, unknown> = {}) {
  const now = Math.floor(nowMs / 1000);
  return { aud: [AUD], email, exp: now + 3600, iat: now, nbf: now, iss: TEAM, type: 'app', sub: 'id-' + email, ...them };
}

export async function jwtCho(k: KhoaThu, email: string, nowMs: number, them: Record<string, unknown> = {}) {
  return kyJwt({ alg: 'RS256', kid: k.kid, typ: 'JWT' }, payloadHopLe(email, nowMs, them), k.privateKey);
}

/** fetch giả cho <TEAM>/cdn-cgi/access/certs; đếm số lần gọi; danh sách khóa đổi được giữa chừng (xoay khóa). */
export function certsGia(ban: { keys: KhoaThu[] }) {
  const dem = { n: 0, urls: [] as string[] };
  const f = (async (input: RequestInfo | URL) => {
    dem.n++;
    const url = String(input instanceof Request ? input.url : input);
    dem.urls.push(url);
    if (url !== TEAM + '/cdn-cgi/access/certs') return new Response('not found', { status: 404 });
    return Response.json({ keys: ban.keys.map((k) => k.jwk), public_cert: { kid: 'x', cert: '' } });
  }) as typeof fetch;
  return { fetch: f, dem };
}
