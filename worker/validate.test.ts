import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePath, validPath, validTab } from './validate.ts';

const allowed = new Set(['/', '/ung-dung/', '/rieng-tu/']);

test('chuẩn hóa dấu / cuối', () => {
  assert.equal(normalizePath('/ung-dung'), '/ung-dung/');
  assert.equal(normalizePath('/ung-dung/'), '/ung-dung/');
  assert.equal(normalizePath('/'), '/');
});
test('từ chối đường dẫn sai hình thức', () => {
  for (const p of ['', 'ung-dung', '/a?b=1', '/a#x', '/a\\b', 'x'.repeat(101), 5, null, undefined, {}]) {
    assert.equal(normalizePath(p), null, String(p));
  }
});
test('chỉ nhận trang có thật', () => {
  assert.equal(validPath('/ung-dung', allowed), '/ung-dung/');
  assert.equal(validPath('/khong-co/', allowed), null);
  assert.equal(validPath('/ung-dung/../x/', allowed), null);
});
test('mã tab 16-64 ký tự [A-Za-z0-9_-]', () => {
  assert.equal(validTab('a'.repeat(16)), true);
  assert.equal(validTab('A_b-9'.repeat(12)), true); // 60
  assert.equal(validTab('a'.repeat(15)), false);
  assert.equal(validTab('a'.repeat(65)), false);
  assert.equal(validTab('a'.repeat(15) + '!'), false);
  assert.equal(validTab(123), false);
});
