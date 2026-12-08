import test from 'node:test';
import assert from 'node:assert/strict';
import { buildVietQR, crc16 } from './vietqr.ts';

// Chuỗi kỳ vọng dựng theo cấu trúc mã tĩnh do ngân hàng cấp (agent chủ đã đối chiếu, 08/12/2026),
// dùng số tài khoản giả; CRC tính bằng cài đặt độc lập (Python) trong lúc soạn test.
test('mã tĩnh chuẩn, không số tiền, không nội dung', () => {
  assert.equal(
    buildVietQR('970418', '1234567890', undefined, undefined, '11'),
    '00020101021138540010A00000072701240006970418011012345678900208QRIBFTTA53037045802VN6304995B',
  );
});

test('CRC16-CCITT-FALSE: vector chuẩn "123456789" = 29B1', () => {
  assert.equal(crc16('123456789'), '29B1');
});

test('có số tiền 50000 và nội dung: cấu trúc, độ dài, CRC', () => {
  const q = buildVietQR('970436', '0000000000', 50000, 'Moi cafe tamlyhoc');
  assert.ok(q.startsWith('000201010212'));
  assert.ok(q.includes('38540010A00000072701240006970436011000000000000208QRIBFTTA'));
  assert.ok(q.includes('530370454055000058' + '02VN'));
  assert.ok(q.includes('62210817Moi cafe tamlyhoc'));
  assert.equal(q.slice(-8, -4), '6304');
  assert.equal(q.slice(-4), crc16(q.slice(0, -4)));
  // Duyệt TLV từ đầu đến hết, độ dài khớp.
  let i = 0;
  const ids: string[] = [];
  while (i < q.length) {
    ids.push(q.slice(i, i + 2));
    i += 4 + Number(q.slice(i + 2, i + 4));
  }
  assert.equal(i, q.length);
  assert.deepEqual(ids, ['00', '01', '38', '53', '54', '58', '62', '63']);
});

test('từ chối đầu vào sai', () => {
  assert.throws(() => buildVietQR('97041', '123'));
  assert.throws(() => buildVietQR('970418', 'abc'));
  assert.throws(() => buildVietQR('970418', '123', 1.5));
  assert.throws(() => buildVietQR('970418', '123', 1000, 'Cà phê'));
});
