// Kiểm thử tích hợp API diễn đàn (ACCEPTANCE L1–L4, A12): gọi thẳng bộ xử lý xuLyDienDan với JWT ký bằng khóa tự tạo
// và kho SQLite thật (node:sqlite, cùng câu lệnh SQL như Durable Object). Ba email giả: an (thường), binh (thường), quan-tri.
import test from 'node:test';
import assert from 'node:assert/strict';
import { taoLayKhoa } from './access.ts';
import { xuLyDienDan, type KhoApi } from './dien-dan-api.ts';
import { GIOI_HAN, danhSachQuanTri, docCauHinh, duocSua, duocXoa, kiemBietDanh, kiemNoiDung, kiemTieuDe, lamSachNhieuDong, originHopLe } from './dien-dan-logic.ts';
import { KhoDienDan } from './kho-dien-dan.ts';
import { AUD, TEAM, certsGia, jwtCho, taoKhoa } from './kiem-thu/jwt-gia.ts';
import { sqlNode } from './kiem-thu/sqlite-node.ts';

const AN = 'an@vi-du.test';
const BINH = 'Binh@Vi-Du.test';
const QT = 'quan-tri@vi-du.test';
const EMAILS = [AN, BINH.toLowerCase(), QT];
const ORIGIN = 'https://tamlyhoc.fyi';
const khoa = await taoKhoa('kid-1');

function moiTruong(env: Record<string, string | undefined> = { TEAM_DOMAIN: TEAM, POLICY_AUD: AUD, ADMIN_EMAILS: ` ${QT.toUpperCase()} , khac@x.vn` }) {
  const { sql, db } = sqlNode();
  const dong = { t: Date.UTC(2026, 11, 18, 3, 0, 0) };
  const kho = new KhoDienDan(sql, () => dong.t);
  const g = certsGia({ keys: [khoa] });
  let goiKho = 0;
  const lay = taoLayKhoa(TEAM, g.fetch, () => dong.t);
  const deps = {
    env,
    kho: () => {
      goiKho++;
      return kho as unknown as KhoApi;
    },
    layKhoa: () => lay,
    now: () => dong.t,
  };
  const tatCaPhanHoi: string[] = [];
  async function goi(
    email: string | null,
    method: string,
    path: string,
    body?: unknown,
    opt: { origin?: string | null; ct?: string; raw?: string; host?: string; token?: string } = {},
  ) {
    const headers = new Headers();
    if (opt.token !== undefined) headers.set('Cf-Access-Jwt-Assertion', opt.token);
    else if (email) headers.set('Cf-Access-Jwt-Assertion', await jwtCho(khoa, email, dong.t));
    if (method !== 'GET') {
      const o = opt.origin === undefined ? ORIGIN : opt.origin;
      if (o !== null) headers.set('Origin', o);
    }
    let payload: string | undefined;
    if (opt.raw !== undefined) payload = opt.raw;
    else if (body !== undefined) payload = JSON.stringify(body);
    if (payload !== undefined) headers.set('Content-Type', opt.ct ?? 'application/json');
    const url = new URL(path, opt.host ?? 'https://tamlyhoc.fyi');
    const res = await xuLyDienDan(new Request(url, { method, headers, body: payload }), url, deps);
    const text = await res.text();
    tatCaPhanHoi.push(text);
    return { status: res.status, body: text ? JSON.parse(text) : null, headers: res.headers, text };
  }
  return { goi, db, dong, kho, demKho: () => goiKho, tatCaPhanHoi };
}

test('thiếu cấu hình → 503 chua-cau-hinh, kể cả khi JWT hợp lệ; không chạm vào kho', async () => {
  for (const env of [{}, { TEAM_DOMAIN: TEAM }, { POLICY_AUD: AUD }, { TEAM_DOMAIN: 'https://evil.com', POLICY_AUD: AUD }, { TEAM_DOMAIN: TEAM, POLICY_AUD: '  ' }]) {
    const m = moiTruong(env);
    for (const [method, path] of [['GET', '/api/dien-dan/chu-de'], ['POST', '/api/dien-dan/chu-de'], ['DELETE', '/api/dien-dan/chu-de/1']]) {
      const r = await m.goi(AN, method, path, method === 'POST' ? { tieuDe: 'x', noiDung: 'y' } : undefined);
      assert.equal(r.status, 503, JSON.stringify(env));
      assert.deepEqual(r.body, { loi: 'chua-cau-hinh' });
    }
    assert.equal(m.demKho(), 0);
  }
});

test('không có JWT → 401; JWT sai → 403; không chạm vào kho', async () => {
  const m = moiTruong();
  for (const [method, path] of [['GET', '/api/dien-dan/toi'], ['GET', '/api/dien-dan/chu-de'], ['POST', '/api/dien-dan/chu-de'], ['GET', '/api/dien-dan/khong-ton-tai']]) {
    const r = await m.goi(null, method, path, method === 'POST' ? { tieuDe: 'x', noiDung: 'y' } : undefined);
    assert.equal(r.status, 401);
    assert.deepEqual(r.body, { loi: 'chua-dang-nhap' });
    const r2 = await m.goi(null, method, path, undefined, { token: 'a.b.c' });
    assert.equal(r2.status, 403);
    assert.deepEqual(r2.body, { loi: 'jwt-khong-hop-le' });
  }
  const la = await taoKhoa('kid-1'); // cùng kid, khác khóa
  const r = await m.goi(null, 'GET', '/api/dien-dan/toi', undefined, { token: await jwtCho(la, AN, m.dong.t) });
  assert.equal(r.status, 403);
  assert.equal(m.demKho(), 0);
});

test('luồng chính 3 người (L2, A12): biệt danh, viết, trả lời, sửa/xóa của mình, không đụng bài người khác, quản trị xóa mọi bài', async () => {
  const m = moiTruong();
  const tien = () => (m.dong.t += 1000);

  // Chưa có biệt danh → không viết được
  assert.deepEqual((await m.goi(AN, 'GET', '/api/dien-dan/toi')).body, { bietDanh: null, laQuanTri: false });
  let r = await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'Chào', noiDung: 'Nội dung' });
  assert.equal(r.status, 409);
  assert.equal(r.body.loi, 'can-biet-danh');

  // Đặt biệt danh
  r = await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: '  Hoa   Sen  ' });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { bietDanh: 'Hoa Sen', laQuanTri: false });
  assert.equal((await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: 'hoa sen' })).body.loi, 'biet-danh-trung');
  assert.equal((await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: 'Cây Tre' })).status, 200);
  assert.deepEqual((await m.goi(QT, 'PUT', '/api/dien-dan/toi', { bietDanh: 'Người giữ vườn' })).body, { bietDanh: 'Người giữ vườn', laQuanTri: true });
  // Đổi biệt danh của chính mình (kể cả chỉ đổi hoa thường) được phép
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'hoa sen' })).status, 200);

  // An tạo chủ đề, Bình trả lời
  tien();
  r = await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'Học phần 1', noiDung: 'Dòng 1\nDòng 2' });
  assert.equal(r.status, 201);
  const cd = r.body.id as number;
  tien();
  r = await m.goi(BINH, 'POST', `/api/dien-dan/chu-de/${cd}/tra-loi`, { noiDung: 'Trả lời của Bình' });
  assert.equal(r.status, 201);
  const tlBinh = r.body.id as number;
  tien();
  r = await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${cd}/tra-loi`, { noiDung: 'An cảm ơn' });
  const tlAn = r.body.id as number;

  // Xem: cờ cuaToi đúng theo người xem, tên tác giả là biệt danh
  r = await m.goi(BINH, 'GET', `/api/dien-dan/chu-de/${cd}`);
  assert.equal(r.status, 200);
  assert.equal(r.body.chuDe.tacGia, 'hoa sen');
  assert.equal(r.body.chuDe.cuaToi, false);
  assert.equal(r.body.chuDe.noiDung, 'Dòng 1\nDòng 2');
  assert.deepEqual(r.body.traLoi.map((t: { cuaToi: boolean; tacGia: string }) => [t.tacGia, t.cuaToi]), [['Cây Tre', true], ['hoa sen', false]]);
  assert.equal(r.body.laQuanTri, false);
  r = await m.goi(AN, 'GET', '/api/dien-dan/chu-de');
  assert.equal(r.body.chuDe[0].cuaToi, true);
  assert.equal(r.body.chuDe[0].soTraLoi, 2);
  assert.equal(r.body.chuDe[0].noiDung, undefined, 'danh sách không kèm nội dung');

  // Bình không sửa/xóa được bài của An (403)
  assert.equal((await m.goi(BINH, 'PATCH', `/api/dien-dan/chu-de/${cd}`, { tieuDe: 'Đổi', noiDung: 'Đổi' })).status, 403);
  assert.equal((await m.goi(BINH, 'DELETE', `/api/dien-dan/chu-de/${cd}`)).status, 403);
  assert.equal((await m.goi(BINH, 'PATCH', `/api/dien-dan/tra-loi/${tlAn}`, { noiDung: 'Đổi' })).status, 403);
  assert.equal((await m.goi(BINH, 'DELETE', `/api/dien-dan/tra-loi/${tlAn}`)).status, 403);
  // An không sửa/xóa được trả lời của Bình
  assert.equal((await m.goi(AN, 'PATCH', `/api/dien-dan/tra-loi/${tlBinh}`, { noiDung: 'Đổi' })).status, 403);
  assert.equal((await m.goi(AN, 'DELETE', `/api/dien-dan/tra-loi/${tlBinh}`)).status, 403);
  // Quản trị cũng không SỬA được bài người khác (chỉ được xóa)
  assert.equal((await m.goi(QT, 'PATCH', `/api/dien-dan/chu-de/${cd}`, { tieuDe: 'Đổi', noiDung: 'Đổi' })).status, 403);

  // Tác giả sửa bài của mình
  tien();
  r = await m.goi(AN, 'PATCH', `/api/dien-dan/chu-de/${cd}`, { tieuDe: 'Học phần 1 (đã sửa)', noiDung: 'Mới' });
  assert.equal(r.status, 200);
  r = await m.goi(BINH, 'PATCH', `/api/dien-dan/tra-loi/${tlBinh}`, { noiDung: 'Bình sửa' });
  assert.equal(r.status, 200);
  r = await m.goi(AN, 'GET', `/api/dien-dan/chu-de/${cd}`);
  assert.equal(r.body.chuDe.tieuDe, 'Học phần 1 (đã sửa)');
  assert.equal(typeof r.body.chuDe.sua, 'number');
  assert.equal(r.body.traLoi[0].noiDung, 'Bình sửa');

  // Tác giả xóa trả lời của mình: xóa thật
  assert.equal((await m.goi(AN, 'DELETE', `/api/dien-dan/tra-loi/${tlAn}`)).status, 200);
  assert.equal(m.db.prepare('SELECT COUNT(*) AS n FROM tra_loi WHERE id = ?').get(tlAn)!.n, 0);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/chu-de')).body.chuDe[0].soTraLoi, 1);

  // Quản trị xóa trả lời của Bình và chủ đề của An; chủ đề xóa kéo theo trả lời còn lại
  tien();
  const r3 = await m.goi(BINH, 'POST', `/api/dien-dan/chu-de/${cd}/tra-loi`, { noiDung: 'thêm' });
  assert.equal((await m.goi(QT, 'DELETE', `/api/dien-dan/tra-loi/${tlBinh}`)).status, 200);
  assert.equal((await m.goi(QT, 'DELETE', `/api/dien-dan/chu-de/${cd}`)).status, 200);
  assert.equal(m.db.prepare('SELECT COUNT(*) AS n FROM chu_de').get()!.n, 0);
  assert.equal(m.db.prepare('SELECT COUNT(*) AS n FROM tra_loi').get()!.n, 0, `trả lời ${r3.body.id} đã bị xóa thật cùng chủ đề`);
  assert.equal((await m.goi(AN, 'GET', `/api/dien-dan/chu-de/${cd}`)).status, 404);
  assert.equal((await m.goi(AN, 'DELETE', `/api/dien-dan/chu-de/${cd}`)).status, 404);

  // Người thường tự xóa chủ đề của mình
  tien();
  const cd2 = (await m.goi(BINH, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'Của Bình', noiDung: 'x' })).body.id;
  assert.equal((await m.goi(BINH, 'DELETE', `/api/dien-dan/chu-de/${cd2}`)).status, 200);

  // L3: không phản hồi nào chứa email (của bất kỳ ai)
  for (const t of m.tatCaPhanHoi) for (const e of [...EMAILS, BINH, 'vi-du.test', '@']) assert.ok(!t.includes(e), `phản hồi lộ "${e}": ${t}`);
});

test('L3: nội dung có thẻ HTML được lưu và trả về nguyên dạng chữ (giao diện hiển thị bằng textContent)', async () => {
  const m = moiTruong();
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: '<b>An</b>' });
  const xss = '<script>alert(1)</script><img src=x onerror=alert(2)>';
  const id = (await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: xss, noiDung: xss })).body.id;
  const r = await m.goi(AN, 'GET', `/api/dien-dan/chu-de/${id}`);
  assert.equal(r.body.chuDe.noiDung, xss);
  assert.equal(r.body.chuDe.tacGia, '<b>An</b>');
  assert.equal(r.headers.get('content-type'), 'application/json; charset=utf-8');
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(r.headers.get('cache-control'), 'no-store');
});

test('L4: kiểm Origin cho mọi request ghi', async () => {
  const m = moiTruong();
  for (const origin of [null, 'https://evil.example', 'http://tamlyhoc.fyi', 'https://tamlyhoc.fyi.evil.com', 'http://localhost:4321', 'null']) {
    for (const [method, path, body] of [['PUT', '/api/dien-dan/toi', { bietDanh: 'An' }], ['POST', '/api/dien-dan/chu-de', { tieuDe: 'a', noiDung: 'b' }], ['DELETE', '/api/dien-dan/chu-de/1', undefined]] as const) {
      const r = await m.goi(AN, method, path, body, { origin });
      assert.equal(r.status, 403, `${origin} ${method}`);
      assert.equal(r.body.loi, 'origin');
    }
  }
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' }, { origin: 'https://www.tamlyhoc.fyi' })).status, 200);
  // localhost chỉ được nhận khi chính request tới localhost (wrangler dev)
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' }, { origin: 'http://localhost:8787', host: 'http://localhost:8787' })).status, 200);
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' }, { origin: 'http://127.0.0.1:8787', host: 'http://localhost:8787' })).status, 200);
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' }, { origin: 'https://evil.example', host: 'http://localhost:8787' })).status, 403);
  // GET không cần Origin
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/chu-de')).status, 200);
});

test('L4: chỉ nhận JSON, body ≤ 16 KB, JSON phải là object', async () => {
  const m = moiTruong();
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' });
  for (const ct of ['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data']) {
    const r = await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'a', noiDung: 'b' }, { ct });
    assert.equal(r.status, 415, ct);
  }
  const r0 = await m.goi(AN, 'POST', '/api/dien-dan/chu-de', undefined, { raw: '' });
  assert.equal(r0.status, 400);
  const lon = JSON.stringify({ tieuDe: 'a', noiDung: 'x'.repeat(GIOI_HAN.body) });
  assert.equal((await m.goi(AN, 'POST', '/api/dien-dan/chu-de', undefined, { raw: lon })).status, 413);
  for (const raw of ['{', '[]', '"x"', 'null', '5']) assert.equal((await m.goi(AN, 'POST', '/api/dien-dan/chu-de', undefined, { raw })).status, 400, raw);
  // 5.000 ký tự tiếng Việt có dấu (~ 3 byte/ký tự UTF-8 = 15 KB) vẫn lọt dưới 16 KB
  const vi = 'ệ'.repeat(GIOI_HAN.noiDung);
  assert.equal((await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'a', noiDung: vi })).status, 201);
});

test('L4: giới hạn độ dài tiêu đề 120, nội dung 5.000, biệt danh 40 (tính theo ký tự)', async () => {
  const m = moiTruong();
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'ă'.repeat(41) })).body.loi, 'du-lieu-qua-dai');
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'a@b.vn' })).body.loi, 'du-lieu-sai');
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: '   ' })).body.loi, 'du-lieu-thieu');
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 5 })).status, 400);
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'ă'.repeat(40) })).status, 200);
  const t = (tieuDe: unknown, noiDung: unknown) => m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe, noiDung });
  let r = await t('a'.repeat(121), 'b');
  assert.deepEqual([r.status, r.body.truong, r.body.loi], [400, 'tieuDe', 'du-lieu-qua-dai']);
  r = await t('a', 'b'.repeat(5001));
  assert.deepEqual([r.status, r.body.truong], [400, 'noiDung']);
  r = await t('', 'b');
  assert.equal(r.body.loi, 'du-lieu-thieu');
  r = await t('a', '  \n ');
  assert.equal(r.body.loi, 'du-lieu-thieu');
  r = await t('ơ'.repeat(120), 'ư'.repeat(5000));
  assert.equal(r.status, 201);
  const id = r.body.id;
  assert.equal((await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${id}/tra-loi`, { noiDung: 'x'.repeat(5001) })).status, 400);
  assert.equal((await m.goi(AN, 'PATCH', `/api/dien-dan/chu-de/${id}`, { tieuDe: 'x'.repeat(121), noiDung: 'b' })).status, 400);
});

test('L4: nhịp viết ≤ 10 bài / 10 phút / email; người khác không bị ảnh hưởng; hết 10 phút thì viết tiếp', async () => {
  const m = moiTruong();
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' });
  await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: 'Bình' });
  const batDau = m.dong.t;
  let id = 0;
  for (let i = 0; i < GIOI_HAN.nhipSoBai; i++) {
    m.dong.t += 1000;
    const r = i === 0 ? await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 't' + i, noiDung: 'n' }) : await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${id}/tra-loi`, { noiDung: 'n' + i });
    assert.equal(r.status, 201, 'bài ' + i);
    if (i === 0) id = r.body.id;
  }
  m.dong.t += 1000;
  let r = await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'thứ 11', noiDung: 'n' });
  assert.equal(r.status, 429);
  assert.equal(r.body.loi, 'qua-nhanh');
  const cho = Number(r.headers.get('retry-after'));
  assert.ok(cho > 0 && cho <= 600, String(cho));
  // Sửa bài cũng tính vào nhịp
  assert.equal((await m.goi(AN, 'PATCH', `/api/dien-dan/chu-de/${id}`, { tieuDe: 'x', noiDung: 'y' })).status, 429);
  // Xóa không bị chặn bởi nhịp
  // Người khác vẫn viết được
  assert.equal((await m.goi(BINH, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'b', noiDung: 'n' })).status, 201);
  m.dong.t = batDau + GIOI_HAN.nhipCuaSoMs + 2000;
  r = await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'sau 10 phút', noiDung: 'n' });
  assert.equal(r.status, 201);
  // Dòng nhịp cũ đã được dọn
  assert.ok((m.db.prepare('SELECT COUNT(*) AS n FROM nhip').get()!.n as number) <= GIOI_HAN.nhipSoBai + 1);
});

test('phân trang danh sách chủ đề (mới nhất trước, 20/trang)', async () => {
  const m = moiTruong();
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' });
  for (let i = 1; i <= 25; i++) {
    m.dong.t += 61_000; // giãn cách để không chạm giới hạn nhịp
    assert.equal((await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'Chủ đề ' + i, noiDung: 'n' })).status, 201);
  }
  let r = await m.goi(BINH, 'GET', '/api/dien-dan/chu-de');
  assert.deepEqual([r.body.trang, r.body.soTrang, r.body.tong, r.body.chuDe.length], [1, 2, 25, 20]);
  assert.equal(r.body.chuDe[0].tieuDe, 'Chủ đề 25');
  r = await m.goi(BINH, 'GET', '/api/dien-dan/chu-de?trang=2');
  assert.deepEqual([r.body.trang, r.body.chuDe.length, r.body.chuDe[4].tieuDe], [2, 5, 'Chủ đề 1']);
  for (const t of ['0', '-1', 'abc', '1.5', '01']) assert.equal((await m.goi(BINH, 'GET', '/api/dien-dan/chu-de?trang=' + t)).status, 400, t);
});

test('đường dẫn và phương thức sai', async () => {
  const m = moiTruong();
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/')).status, 404);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/khac')).status, 404);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/chu-de/abc')).status, 404);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/chu-de/0')).status, 404);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/chu-de/99')).status, 404);
  const r = await m.goi(AN, 'POST', '/api/dien-dan/toi', { bietDanh: 'x' });
  assert.equal(r.status, 405);
  assert.equal(r.headers.get('allow'), 'GET, PUT, DELETE');
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/tra-loi/1')).status, 405);
});

test('logic thuần: quyền, quản trị, làm sạch văn bản, Origin', () => {
  const an = { email: 'an@x', quanTri: false };
  const qt = { email: 'qt@x', quanTri: true };
  assert.equal(duocSua('an@x', an), true);
  assert.equal(duocSua('an@x', qt), false);
  assert.equal(duocXoa('an@x', qt), true);
  assert.equal(duocXoa('binh@x', an), false);
  assert.deepEqual([...danhSachQuanTri('A@x.vn, b@y.vn;c@z.vn  khong-phai')], ['a@x.vn', 'b@y.vn', 'c@z.vn']);
  assert.deepEqual([...danhSachQuanTri(undefined)], []);
  assert.equal(docCauHinh({ TEAM_DOMAIN: TEAM, POLICY_AUD: AUD })?.admins.size, 0);
  assert.equal(lamSachNhieuDong('a\r\nb\u202Ec\u0000\n\n\n\n\nd'), 'a\nbc\n\n\nd');
  assert.deepEqual(kiemTieuDe('a\nb'), { ok: true, v: 'a b' });
  assert.equal(kiemNoiDung(null).ok, false);
  assert.equal(kiemBietDanh('An').ok, true);
  const u = new URL('https://tamlyhoc.fyi/api/dien-dan/toi');
  assert.equal(originHopLe('https://tamlyhoc.fyi', u), true);
  assert.equal(originHopLe('http://localhost:4321', u), false);
  assert.equal(originHopLe(null, u), false);
});

test('nhịp: hàng cũ hơn 10 phút bị dọn ở mọi lời gọi kho (cả đọc), hanDonNhip cho Durable Object đặt alarm', async () => {
  const m = moiTruong();
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' });
  const dem = () => m.db.prepare('SELECT COUNT(*) AS n FROM nhip').get()!.n as number;
  assert.equal(m.kho.hanDonNhip(), null, 'bảng nhịp trống thì không cần hẹn giờ');
  const t0 = m.dong.t;
  assert.equal((await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'a', noiDung: 'b' })).status, 201);
  m.dong.t += 1000;
  assert.equal((await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'c', noiDung: 'd' })).status, 201);
  assert.equal(dem(), 2);
  assert.equal(m.kho.hanDonNhip(), t0 + GIOI_HAN.nhipCuaSoMs, 'alarm đặt đúng lúc hàng cũ nhất hết hạn');
  // Chưa tới 10 phút: đọc không xóa gì
  m.dong.t = t0 + GIOI_HAN.nhipCuaSoMs - 1;
  await m.goi(BINH, 'GET', '/api/dien-dan/chu-de');
  assert.equal(dem(), 2);
  // Tới 10 phút: chỉ một lời gọi ĐỌC của người khác cũng dọn hàng đã hết hạn
  m.dong.t = t0 + GIOI_HAN.nhipCuaSoMs;
  await m.goi(BINH, 'GET', '/api/dien-dan/toi');
  assert.equal(dem(), 1);
  assert.equal(m.kho.hanDonNhip(), t0 + 1000 + GIOI_HAN.nhipCuaSoMs);
  // Mô phỏng alarm: không ai gọi, alarm chạy donNhip(now)
  m.kho.donNhip(t0 + 1000 + GIOI_HAN.nhipCuaSoMs);
  assert.equal(dem(), 0);
  assert.equal(m.kho.hanDonNhip(), null, 'trống thì alarm không đặt lại');
  // Mọi thao tác công khai của kho đều dọn (đọc mã nguồn: mỗi hàm công khai gọi donNhip)
  const nguon = await import('node:fs').then((fs) => fs.readFileSync(new URL('./kho-dien-dan.ts', import.meta.url), 'utf8'));
  const lop = nguon.slice(nguon.indexOf('export class KhoDienDan'));
  const ham = [...lop.matchAll(/^  ([a-zA-Z]+)\(n: NguoiDung[^\n]*\{\n    ([^\n]+)/gm)];
  assert.ok(ham.length >= 11, String(ham.length));
  for (const [, ten, dong1] of ham) assert.match(dong1, /^this\.donNhip\((now)?\);$/, ten);
});

test('biệt danh: bỏ ký tự vô hình/định dạng, bắt buộc có chữ hoặc số, chống giả mạo khi so trùng', async () => {
  const m = moiTruong();
  assert.equal((await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' })).status, 200);
  // "A\u2060n" (word joiner chen giữa) bị lọc thành "An" → trùng
  for (const gia of ['A\u2060n', 'A\u200Bn', 'A\u00ADn', '\u202EAn', 'An\u{E0041}', 'A\u034Fn', 'Ａn', 'ＡＮ', ' a\u3164n ']) {
    const r = await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: gia });
    // ' a\u3164n ' → 'an' sau lọc → trùng; các ca còn lại cũng phải trùng
    assert.deepEqual([r.status, r.body.loi], [409, 'biet-danh-trung'], JSON.stringify(gia));
  }
  // Biệt danh chỉ gồm ký tự vô hình hoặc "trông như khoảng trống" → thiếu
  for (const vh of ['\u3164', '\u115F', '\u1160', '\uFFA0', '\u2800', '\u180E', '\u200B\u2060', '\uFEFF', '\u{E0041}\u{E0042}', '\u00AD', '\u{1D173}', '\u0000\u0001', '\u3164 \u2800']) {
    const r = await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: vh });
    assert.deepEqual([r.status, r.body.loi, r.body.truong], [400, 'du-lieu-thieu', 'bietDanh'], JSON.stringify(vh));
  }
  // Còn thấy được nhưng không có chữ hay số → khong-co-chu
  for (const k of ['...', '\u0301', '😀', '-_-']) {
    const r = await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: k });
    assert.deepEqual([r.status, r.body.loi], [400, 'du-lieu-khong-co-chu'], JSON.stringify(k));
  }
  // @ toàn chiều rộng cũng bị chặn
  assert.equal((await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: 'a＠b' })).body.loi, 'du-lieu-sai');
  // Dạng đã lưu là dạng đã lọc, NFC, gộp khoảng trắng
  const r = await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: ' Bi\u0300nh\u2060  \u200B Tre ' });
  assert.deepEqual(r.body, { bietDanh: 'Bình Tre', laQuanTri: false });
  assert.equal((await m.goi(QT, 'PUT', '/api/dien-dan/toi', { bietDanh: 'BÌNH TRE' })).body.loi, 'biet-danh-trung');
  assert.equal((await m.goi(QT, 'PUT', '/api/dien-dan/toi', { bietDanh: 'Bình\u3000Tre' })).body.loi, 'biet-danh-trung');
  // Biệt danh có số là được
  assert.equal((await m.goi(QT, 'PUT', '/api/dien-dan/toi', { bietDanh: '2026' })).status, 200);
});

test('tiêu đề và nội dung: lọc ký tự vô hình/điều khiển, không được rỗng sau khi lọc', async () => {
  const m = moiTruong();
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' });
  const t = (tieuDe: unknown, noiDung: unknown) => m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe, noiDung });
  for (const vh of ['\u3164', '\u2800\u2800', '\u200B', '\u{E0020}', '\u0007']) {
    const r = await t(vh, 'b');
    assert.deepEqual([r.status, r.body.truong, r.body.loi], [400, 'tieuDe', 'du-lieu-thieu'], JSON.stringify(vh));
    const r2 = await t('a', vh + '\n' + vh);
    assert.deepEqual([r2.status, r2.body.truong, r2.body.loi], [400, 'noiDung', 'du-lieu-thieu'], JSON.stringify(vh));
  }
  let r = await t('???', 'b');
  assert.deepEqual([r.status, r.body.truong, r.body.loi], [400, 'tieuDe', 'du-lieu-khong-co-chu']);
  // Tiêu đề hợp lệ: ký tự vô hình bị bỏ; nội dung: bỏ ký tự điều khiển (C0, C1, DEL), giữ xuống dòng, tab thành dấu cách
  r = await t('Câu\u2060 hỏi\u00AD 1', 'Dòng\u0007 1\n\tDòng\u0085 2\u007F\n?');
  assert.equal(r.status, 201);
  const x = await m.goi(AN, 'GET', `/api/dien-dan/chu-de/${r.body.id}`);
  assert.equal(x.body.chuDe.tieuDe, 'Câu hỏi 1');
  assert.equal(x.body.chuDe.noiDung, 'Dòng 1\n    Dòng 2\n?');
  // Nội dung chỉ có dấu câu vẫn được (không bắt buộc chữ/số ở nội dung)
  assert.equal((await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${r.body.id}/tra-loi`, { noiDung: '+1' })).status, 201);
  assert.equal((await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${r.body.id}/tra-loi`, { noiDung: '\u3164' })).body.loi, 'du-lieu-thieu');
});

test('xóa hồ sơ của mình: 409 khi còn bài; xoaBai=1 xóa hết bài và hồ sơ; không còn hàng nào chứa email', async () => {
  const m = moiTruong();
  const tien = () => (m.dong.t += 1000);
  await m.goi(AN, 'PUT', '/api/dien-dan/toi', { bietDanh: 'An' });
  await m.goi(BINH, 'PUT', '/api/dien-dan/toi', { bietDanh: 'Bình' });
  // Chưa có bài: xóa được ngay
  await m.goi(QT, 'PUT', '/api/dien-dan/toi', { bietDanh: 'QT' });
  let r = await m.goi(QT, 'DELETE', '/api/dien-dan/toi');
  assert.deepEqual([r.status, r.body], [200, { daXoa: { chuDe: 0, traLoi: 0 } }]);
  assert.deepEqual((await m.goi(QT, 'GET', '/api/dien-dan/toi')).body, { bietDanh: null, laQuanTri: true });
  // Không có hồ sơ cũng trả 200 (không lộ gì)
  assert.equal((await m.goi(QT, 'DELETE', '/api/dien-dan/toi')).status, 200);

  tien();
  const cdAn = (await m.goi(AN, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'Của An', noiDung: 'x' })).body.id;
  tien();
  const cdBinh = (await m.goi(BINH, 'POST', '/api/dien-dan/chu-de', { tieuDe: 'Của Bình', noiDung: 'x' })).body.id;
  tien();
  await m.goi(BINH, 'POST', `/api/dien-dan/chu-de/${cdAn}/tra-loi`, { noiDung: 'Bình trả lời An' });
  tien();
  await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${cdBinh}/tra-loi`, { noiDung: 'An trả lời Bình 1' });
  tien();
  await m.goi(AN, 'POST', `/api/dien-dan/chu-de/${cdBinh}/tra-loi`, { noiDung: 'An trả lời Bình 2' });
  tien();
  await m.goi(BINH, 'POST', `/api/dien-dan/chu-de/${cdBinh}/tra-loi`, { noiDung: 'Bình tự trả lời' });

  // Còn bài: 409 con-bai, không xóa gì
  r = await m.goi(AN, 'DELETE', '/api/dien-dan/toi');
  assert.deepEqual([r.status, r.body.loi], [409, 'con-bai']);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/toi')).body.bietDanh, 'An');
  // Tham số sai, thiếu Origin
  assert.equal((await m.goi(AN, 'DELETE', '/api/dien-dan/toi?xoaBai=true')).status, 400);
  assert.equal((await m.goi(AN, 'DELETE', '/api/dien-dan/toi?xoaBai=1', undefined, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await m.goi(AN, 'GET', '/api/dien-dan/toi')).body.bietDanh, 'An');

  // Xóa luôn mọi bài
  r = await m.goi(AN, 'DELETE', '/api/dien-dan/toi?xoaBai=1');
  assert.deepEqual([r.status, r.body], [200, { daXoa: { chuDe: 1, traLoi: 2 } }]);
  for (const bang of ['ho_so', 'chu_de', 'tra_loi', 'nhip']) {
    assert.equal(m.db.prepare(`SELECT COUNT(*) AS n FROM ${bang} WHERE email = ?`).get(AN)!.n, 0, bang);
  }
  // Chủ đề của An biến mất cùng trả lời của Bình trong đó; chủ đề của Bình còn, bộ đếm trả lời đúng
  assert.equal((await m.goi(BINH, 'GET', `/api/dien-dan/chu-de/${cdAn}`)).status, 404);
  r = await m.goi(BINH, 'GET', `/api/dien-dan/chu-de/${cdBinh}`);
  assert.deepEqual(r.body.traLoi.map((t: { noiDung: string }) => t.noiDung), ['Bình tự trả lời']);
  assert.equal((await m.goi(BINH, 'GET', '/api/dien-dan/chu-de')).body.chuDe[0].soTraLoi, 1);
  assert.deepEqual((await m.goi(AN, 'GET', '/api/dien-dan/toi')).body, { bietDanh: null, laQuanTri: false });
  // Biệt danh "An" được giải phóng
  assert.equal((await m.goi(QT, 'PUT', '/api/dien-dan/toi', { bietDanh: 'an' })).status, 200);
  for (const t of m.tatCaPhanHoi) assert.ok(!t.includes('@'), t);
});
