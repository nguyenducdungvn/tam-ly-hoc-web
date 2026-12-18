// Kiểm thử xác thực JWT Cloudflare Access (ACCEPTANCE L1). Khóa RSA tự tạo bằng WebCrypto, không cần mạng.
import test from 'node:test';
import assert from 'node:assert/strict';
import { chuanHoaTeamDomain, kiemTraJwt, taoLayKhoa, TAI_LAI_TOI_THIEU_MS, KHOA_TTL_MS, CHO_SAU_LOI_MS, KHOA_CU_TOI_DA_MS } from './access.ts';
import { AUD, TEAM, b64u, certsGia, jwtCho, kyJwt, payloadHopLe, taoKhoa } from './kiem-thu/jwt-gia.ts';

const NOW = Date.UTC(2026, 11, 18, 3, 0, 0);
const cfg = { teamDomain: TEAM, aud: AUD };
const k1 = await taoKhoa('kid-1');
const k2 = await taoKhoa('kid-2');
const kLa = await taoKhoa('kid-la');

function moiLayKhoa(keys = [k1]) {
  const ban = { keys };
  const g = certsGia(ban);
  let t = NOW;
  const lay = taoLayKhoa(TEAM, g.fetch, () => t);
  return { lay, dem: g.dem, ban, tien: (ms: number) => (t += ms) };
}
const kiem = (token: string | null, lay = moiLayKhoa().lay, now = NOW) => kiemTraJwt(token, cfg, lay, now);

test('JWT hợp lệ: trả email chữ thường', async () => {
  const r = await kiem(await jwtCho(k1, 'An.Nguyen@Example.com', NOW));
  assert.deepEqual(r, { ok: true, email: 'an.nguyen@example.com' });
});

test('aud dạng chuỗi đơn (không phải mảng) vẫn được nhận nếu đúng', async () => {
  const r = await kiem(await jwtCho(k1, 'a@x.vn', NOW, { aud: AUD }));
  assert.equal(r.ok, true);
});

test('thiếu header / chuỗi rỗng → thieu', async () => {
  assert.deepEqual(await kiem(null), { ok: false, ly_do: 'thieu' });
  assert.deepEqual(await kiem(''), { ok: false, ly_do: 'thieu' });
});

test('sai hình thức (không đủ 3 phần, ký tự lạ, JSON hỏng)', async () => {
  for (const t of ['abc', 'a.b', 'a.b.c.d', 'a b.c.d', b64u('{') + '.' + b64u('{}') + '.AA', '..']) {
    const r = await kiem(t);
    assert.equal(r.ok, false, t);
  }
});

test('sai chữ ký: ký bằng khóa khác nhưng ghi kid-1 → chu-ky', async () => {
  const t = await kyJwt({ alg: 'RS256', kid: 'kid-1' }, payloadHopLe('a@x.vn', NOW), kLa.privateKey);
  assert.deepEqual(await kiem(t), { ok: false, ly_do: 'chu-ky' });
});

test('sửa payload sau khi ký (đổi email) → chu-ky', async () => {
  const t = await jwtCho(k1, 'a@x.vn', NOW);
  const [h, , s] = t.split('.');
  const gia = h + '.' + b64u(JSON.stringify(payloadHopLe('quan-tri@x.vn', NOW))) + '.' + s;
  assert.deepEqual(await kiem(gia), { ok: false, ly_do: 'chu-ky' });
});

test('sai aud → aud (cả mảng không chứa AUD, mảng rỗng, thiếu aud)', async () => {
  for (const aud of [['khac'], [], 'khac', undefined, [123]]) {
    const r = await kiem(await jwtCho(k1, 'a@x.vn', NOW, { aud }));
    assert.deepEqual(r, { ok: false, ly_do: 'aud' }, JSON.stringify(aud));
  }
});

test('sai iss → iss', async () => {
  for (const iss of ['https://nhom-khac.cloudflareaccess.com', 'http://nhom-thu.cloudflareaccess.com', undefined, 5]) {
    const r = await kiem(await jwtCho(k1, 'a@x.vn', NOW, { iss }));
    assert.deepEqual(r, { ok: false, ly_do: 'iss' }, String(iss));
  }
  // iss có dấu / cuối vẫn khớp
  assert.equal((await kiem(await jwtCho(k1, 'a@x.vn', NOW, { iss: TEAM + '/' }))).ok, true);
});

test('hết hạn hoặc thiếu exp → het-han', async () => {
  const s = Math.floor(NOW / 1000);
  for (const exp of [s - 3600, s - 31, undefined, '9999999999']) {
    const r = await kiem(await jwtCho(k1, 'a@x.vn', NOW, { exp }));
    assert.deepEqual(r, { ok: false, ly_do: 'het-han' }, String(exp));
  }
});

test('nbf ở tương lai → nbf', async () => {
  const s = Math.floor(NOW / 1000);
  for (const nbf of [s + 3600, s + 31, 'x']) {
    const r = await kiem(await jwtCho(k1, 'a@x.vn', NOW, { nbf }));
    assert.deepEqual(r, { ok: false, ly_do: 'nbf' }, String(nbf));
  }
});

test('kid lạ → kid (đã thử tải lại bộ khóa)', async () => {
  const m = moiLayKhoa();
  assert.equal((await kiem(await jwtCho(k1, 'a@x.vn', NOW), m.lay)).ok, true);
  assert.equal(m.dem.n, 1);
  m.tien(TAI_LAI_TOI_THIEU_MS + 1);
  const r = await kiem(await jwtCho(kLa, 'a@x.vn', NOW), m.lay);
  assert.deepEqual(r, { ok: false, ly_do: 'kid' });
  assert.equal(m.dem.n, 2, 'gặp kid lạ thì tải lại một lần');
  assert.deepEqual(m.dem.urls[0], TEAM + '/cdn-cgi/access/certs');
});

test('kid lạ liên tục không làm tải lại dồn dập (≤ 1 lần mỗi phút)', async () => {
  const m = moiLayKhoa();
  await kiem(await jwtCho(k1, 'a@x.vn', NOW), m.lay);
  for (let i = 0; i < 5; i++) await kiem(await jwtCho(kLa, 'a@x.vn', NOW), m.lay);
  assert.equal(m.dem.n, 1);
});

test('xoay khóa: certs đổi sang kid-2 → tự tải lại và nhận token mới', async () => {
  const m = moiLayKhoa([k1]);
  assert.equal((await kiem(await jwtCho(k1, 'a@x.vn', NOW), m.lay)).ok, true);
  m.ban.keys = [k1, k2];
  m.tien(TAI_LAI_TOI_THIEU_MS + 1);
  assert.equal((await kiem(await jwtCho(k2, 'a@x.vn', NOW), m.lay)).ok, true);
  assert.equal(m.dem.n, 2);
  // Hết hạn đệm thì tải lại dù kid đã biết
  m.tien(KHOA_TTL_MS + 1);
  await kiem(await jwtCho(k2, 'a@x.vn', NOW), m.lay);
  assert.equal(m.dem.n, 3);
});

test('alg không phải RS256 (none, HS256, RS512, PS256, thiếu) → alg', async () => {
  const p = b64u(JSON.stringify(payloadHopLe('a@x.vn', NOW)));
  // alg none, chữ ký rỗng hoặc có ký tự
  for (const sig of ['', 'AA']) {
    const r = await kiem(b64u(JSON.stringify({ alg: 'none', kid: 'kid-1' })) + '.' + p + '.' + sig);
    assert.equal(r.ok, false);
    if (sig) assert.deepEqual(r, { ok: false, ly_do: 'alg' });
  }
  for (const alg of ['HS256', 'RS512', 'PS256', 'rs256', undefined]) {
    const t = await kyJwt({ alg, kid: 'kid-1' }, payloadHopLe('a@x.vn', NOW), k1.privateKey);
    assert.deepEqual(await kiem(t), { ok: false, ly_do: 'alg' }, String(alg));
  }
});

test('thiếu kid hoặc kid không phải chuỗi → kid', async () => {
  for (const kid of [undefined, 5, '']) {
    const t = await kyJwt({ alg: 'RS256', kid }, payloadHopLe('a@x.vn', NOW), k1.privateKey);
    assert.deepEqual(await kiem(t), { ok: false, ly_do: 'kid' });
  }
});

test('thiếu email hợp lệ (ví dụ service token) → email', async () => {
  for (const email of [undefined, '', 'khong-phai-email', 5]) {
    const r = await kiem(await jwtCho(k1, email as string, NOW));
    assert.deepEqual(r, { ok: false, ly_do: 'email' }, String(email));
  }
});

test('không tải được bộ khóa → ném lỗi (phía gọi trả 503), không cho qua', async () => {
  const lay = taoLayKhoa(TEAM, (async () => new Response('x', { status: 500 })) as typeof fetch, () => NOW);
  await assert.rejects(kiem(await jwtCho(k1, 'a@x.vn', NOW), lay));
  const lay2 = taoLayKhoa(TEAM, (async () => { throw new TypeError('mạng'); }) as typeof fetch, () => NOW);
  await assert.rejects(kiem(await jwtCho(k1, 'a@x.vn', NOW), lay2));
});

test('chuẩn hóa TEAM_DOMAIN', () => {
  assert.equal(chuanHoaTeamDomain('https://nhom-thu.cloudflareaccess.com'), TEAM);
  assert.equal(chuanHoaTeamDomain(' https://Nhom-Thu.cloudflareaccess.com/ '), TEAM);
  assert.equal(chuanHoaTeamDomain('nhom-thu.cloudflareaccess.com'), TEAM);
  for (const v of ['', '   ', undefined, 5, 'http://nhom-thu.cloudflareaccess.com', 'https://evil.com', 'https://a.cloudflareaccess.com.evil.com', 'https://a.cloudflareaccess.com/x', 'ftp://a.cloudflareaccess.com']) {
    assert.equal(chuanHoaTeamDomain(v), null, String(v));
  }
});

/** Trang certs giả có thể bật/tắt lỗi. */
function certsBatTat(keys = [k1]) {
  const tt = { loi: false, n: 0, keys };
  const f = (async () => {
    tt.n++;
    if (tt.loi) return new Response('lỗi', { status: 502 });
    return Response.json({ keys: tt.keys.map((k) => k.jwk) });
  }) as typeof fetch;
  let t = NOW;
  const lay = taoLayKhoa(TEAM, f, () => t);
  return { tt, lay, tien: (ms: number) => (t += ms), dat: (ms: number) => (t = ms) };
}

test('tải certs lỗi lần đầu: chờ CHO_SAU_LOI_MS mới thử lại; trong lúc chờ vẫn trả lỗi (503), không cho qua', async () => {
  const c = certsBatTat();
  c.tt.loi = true;
  const tok = await jwtCho(k1, 'a@x.vn', NOW);
  await assert.rejects(kiem(tok, c.lay));
  assert.equal(c.tt.n, 1);
  for (let i = 0; i < 5; i++) await assert.rejects(kiem(tok, c.lay));
  c.tien(CHO_SAU_LOI_MS - 1);
  await assert.rejects(kiem(tok, c.lay));
  assert.equal(c.tt.n, 1, 'không gọi lại trang certs trong thời gian chờ');
  c.tt.loi = false;
  c.tien(1);
  assert.equal((await kiem(tok, c.lay)).ok, true);
  assert.equal(c.tt.n, 2);
});

test('làm mới theo TTL bị lỗi: dùng tạm khóa cũ (chưa quá KHOA_CU_TOI_DA_MS), chờ rồi thử lại; quá hạn thì 503', async () => {
  const c = certsBatTat();
  const tok = await jwtCho(k1, 'a@x.vn', NOW);
  assert.equal((await kiem(tok, c.lay)).ok, true);
  c.tt.loi = true;
  c.tien(KHOA_TTL_MS + 1);
  assert.equal((await kiem(tok, c.lay)).ok, true, 'dùng khóa cũ');
  assert.equal(c.tt.n, 2);
  // Trong thời gian chờ không gọi lại, vẫn dùng khóa cũ
  assert.equal((await kiem(tok, c.lay)).ok, true);
  assert.equal(c.tt.n, 2);
  // Khóa cũ không thay thế kiểm chữ ký: token ký bằng khóa lạ cùng kid vẫn bị từ chối
  const gia = await taoKhoa('kid-1');
  assert.deepEqual(await kiem(await jwtCho(gia, 'a@x.vn', NOW), c.lay), { ok: false, ly_do: 'chu-ky' });
  // kid không có trong bộ khóa cũ khi không làm mới được → lỗi (503), không phải cho qua
  await assert.rejects(kiem(await jwtCho(k2, 'a@x.vn', NOW), c.lay));
  // Hết thời gian chờ: thử lại (vẫn lỗi) → vẫn dùng khóa cũ
  c.tien(CHO_SAU_LOI_MS);
  assert.equal((await kiem(tok, c.lay)).ok, true);
  assert.equal(c.tt.n, 3);
  // Khóa cũ quá 24 giờ: không dùng nữa → 503
  c.dat(NOW + KHOA_CU_TOI_DA_MS + 1);
  await assert.rejects(kiem(tok, c.lay));
  // Trang certs sống lại: tải được, dùng bình thường
  c.tt.loi = false;
  c.tien(CHO_SAU_LOI_MS);
  assert.equal((await kiem(tok, c.lay)).ok, true);
});
