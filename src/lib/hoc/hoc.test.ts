// Kiểm thử phần lõi công cụ học: node --test --experimental-strip-types src/lib/hoc/hoc.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { lamSachQuiz, lamSachThe, lamSachNhatKy, lamSachBai, congNgay, laNgay, GIOI_HAN } from './kho.ts';
import { cham, chenLai, taoPhien, thongKe, denHan } from './leitner.ts';

const ids = new Set(['nhap-mon', 'phat-trien']);
const T = '2026-12-18T10:00:00.000Z';

test('ngày: cộng ngày qua tháng, năm; ngày không có thật bị loại', () => {
  assert.equal(congNgay('2026-12-30', 3), '2027-01-02');
  assert.equal(congNgay('2026-02-27', 2), '2026-03-01');
  assert.equal(laNgay('2026-02-31'), false);
  assert.equal(laNgay('2026-12-18'), true);
  assert.equal(laNgay('18/12/2026'), false);
});

test('Leitner: Nhớ lên hộp, Chưa nhớ về hộp 1, khoảng 0/1/3/7/14 ngày', () => {
  const d = '2026-12-18';
  assert.deepEqual(cham(undefined, true, d), { b: 2, d: '2026-12-19' });
  assert.deepEqual(cham(undefined, false, d), { b: 1, d });
  assert.deepEqual(cham({ b: 2, d }, true, d), { b: 3, d: '2026-12-21' });
  assert.deepEqual(cham({ b: 3, d }, true, d), { b: 4, d: '2026-12-25' });
  assert.deepEqual(cham({ b: 4, d }, true, d), { b: 5, d: '2027-01-01' });
  assert.deepEqual(cham({ b: 5, d }, true, d), { b: 5, d: '2027-01-01' });
  assert.deepEqual(cham({ b: 4, d }, false, d), { b: 1, d });
});

test('Leitner: phiên chỉ gồm thẻ đến hạn, thẻ mới coi là đến hạn; thống kê đúng', () => {
  const d = '2026-12-18';
  const tt = { a: { b: 2, d: '2026-12-19' }, b: { b: 3, d: '2026-12-18' }, c: { b: 1, d: '2026-12-17' } };
  assert.deepEqual(taoPhien(['a', 'b', 'c', 'x', 'y'], tt, d), ['c', 'b', 'x', 'y']);
  const k = thongKe(['a', 'b', 'c', 'x', 'y'], tt, d);
  assert.deepEqual(k, { denHan: 4, moi: 2, hop: [1, 1, 1, 0, 0], ke: '2026-12-19' });
  assert.equal(denHan(undefined, d), true);
  assert.equal(denHan(tt.a, d), false);
  assert.equal(denHan(tt.a, '2026-12-19'), true);
});

test('Leitner: thẻ Chưa nhớ quay lại sau vài thẻ', () => {
  assert.deepEqual(chenLai(['b', 'c', 'd', 'e', 'f'], 'a'), ['b', 'c', 'd', 'a', 'e', 'f']);
  assert.deepEqual(chenLai(['b'], 'a'), ['b', 'a']);
  assert.deepEqual(chenLai([], 'a'), ['a']);
});

test('làm sạch tlh:quiz', () => {
  const raw = {
    'nhap-mon': { a: { 'q1-1': 2, 'q1-2': 12, __proto__x: 1, 'q1-3': '1', 'q1-4': 0 }, n: 38, last: { pct: 80, right: 30, total: 38, at: '2026-12-18' } },
    'khong-co': { a: { q: 1 } },
    'phat-trien': { a: {}, last: { pct: 101, right: 1, total: 1, at: '2026-12-18' } },
    __proto__: { a: { q: 1 } },
  };
  const q = lamSachQuiz(raw, ids);
  assert.deepEqual(Object.keys(q), ['nhap-mon']);
  assert.deepEqual(q['nhap-mon'].a, { 'q1-1': 2, 'q1-4': 0 });
  assert.equal(q['nhap-mon'].last?.pct, 80);
  assert.deepEqual(lamSachQuiz('rác', ids), {});
  assert.deepEqual(lamSachQuiz(JSON.parse('{"__proto__":{"a":{"q":1}}}'), ids), {});
});

test('làm sạch tlh:the', () => {
  const t = lamSachThe({ 'nhap-mon': { 'c1-1': { b: 3, d: '2026-12-20' }, 'c1-2': { b: 6, d: '2026-12-20' }, 'c1-3': { b: 1, d: 'x' } }, x: {} }, ids);
  assert.deepEqual(t, { 'nhap-mon': { 'c1-1': { b: 3, d: '2026-12-20' } } });
});

test('làm sạch tlh:nhatky: giới hạn độ dài, mã, ngữ cảnh; mới nhất trước', () => {
  const list = lamSachNhatKy(
    [
      { id: 'abc123', t: 'Tiêu đề\ndài', c: 'x'.repeat(GIOI_HAN.nkNoiDung + 50), k: 'nhap-mon', b: '01-tam-ly-hoc-la-gi', h: '', tao: T, sua: '' },
      { id: 'abc124', t: '', c: 'Nội dung <script>alert(1)</script>', k: 'la', b: 'x', h: 'gia-dinh/muoi-phut-tin-vui', hn: 'Mười phút tin vui', tao: '2026-12-19T10:00:00.000Z' },
      { id: 'abc124', c: 'trùng mã', tao: T },
      { id: 'A!', c: 'mã sai', tao: T },
      { id: 'abc125', c: '   ', tao: T },
      { id: 'abc126', c: 'không có ngày' },
      { id: 'abc127', c: 'hoạt động sai', h: 'gia-dinh/../x', tao: T },
    ],
    ids,
  );
  assert.equal(list.length, 3);
  assert.equal(list[0].id, 'abc124');
  assert.equal(list[0].k, '');
  assert.equal(list[0].b, '');
  assert.equal(list[0].h, 'gia-dinh/muoi-phut-tin-vui');
  assert.equal(list[0].c, 'Nội dung <script>alert(1)</script>'); // giữ nguyên chữ, trang hiển thị bằng textContent
  assert.equal(list[1].c.length, GIOI_HAN.nkNoiDung);
  assert.equal(list[1].t, 'Tiêu đề dài');
  assert.equal(list[1].k, 'nhap-mon');
  assert.equal(list[2].h, '');
  assert.deepEqual(lamSachNhatKy({}, ids), []);
  const many = Array.from({ length: 600 }, (_, i) => ({ id: 'id' + String(i).padStart(6, '0'), c: 'a', tao: T }));
  assert.equal(lamSachNhatKy(many, ids).length, GIOI_HAN.nkSoMuc);
});

test('làm sạch tlh:bai', () => {
  assert.deepEqual(
    lamSachBai(['nm/01-a', 'pt/02-b', 'phat-trien/01-c', 'xx/01', 'nm/../x', 5, 'nm/01-a'], ids),
    ['nm/01-a', 'pt/02-b', 'phat-trien/01-c'],
  );
});
