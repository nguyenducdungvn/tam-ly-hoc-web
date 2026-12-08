// Tạo chuỗi VietQR (EMVCo, chuẩn NAPAS) hoàn toàn trong trình duyệt. Mô tả: docs/SPEC.md mục 13d.
// Hàm thuần, không phụ thuộc DOM, có unit test (vietqr.test.ts).

/** CRC-16/CCITT-FALSE: poly 0x1021, init 0xFFFF, không đảo bit. Trả 4 ký tự hex HOA. */
export function crc16(s: string): string {
  let crc = 0xffff;
  for (let i = 0; i < s.length; i++) {
    crc ^= (s.charCodeAt(i) & 0xff) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function tlv(id: string, value: string): string {
  if (value.length > 99) throw new RangeError('Trường ' + id + ' quá dài');
  return id + String(value.length).padStart(2, '0') + value;
}

/**
 * @param bin  mã BIN ngân hàng (6 chữ số)
 * @param acc  số tài khoản (chữ số, tối đa 19)
 * @param amount số tiền đồng (số nguyên dương) hoặc 0/undefined nếu không ghi số tiền
 * @param note  nội dung chuyển khoản (ASCII, không dấu, tối đa 25 ký tự); rỗng thì bỏ
 * @param initMethod "11" tĩnh (mặc định khi không có số tiền), "12" động (có số tiền)
 */
export function buildVietQR(bin: string, acc: string, amount?: number, note?: string, initMethod?: '11' | '12'): string {
  if (!/^\d{6}$/.test(bin)) throw new RangeError('BIN phải gồm 6 chữ số');
  if (!/^\d{1,19}$/.test(acc)) throw new RangeError('Số tài khoản không hợp lệ');
  const hasAmount = typeof amount === 'number' && amount > 0;
  if (hasAmount && (!Number.isInteger(amount) || amount > 9999999999)) throw new RangeError('Số tiền không hợp lệ');
  const text = (note ?? '').trim();
  if (text && !/^[\x20-\x7e]{1,25}$/.test(text)) throw new RangeError('Nội dung phải là ASCII, tối đa 25 ký tự');
  const method = initMethod ?? (hasAmount ? '12' : '11');
  const member = tlv('00', bin) + tlv('01', acc);
  const merchant = tlv('00', 'A000000727') + tlv('01', member) + tlv('02', 'QRIBFTTA');
  let out = tlv('00', '01') + tlv('01', method) + tlv('38', merchant) + tlv('53', '704');
  if (hasAmount) out += tlv('54', String(amount));
  out += tlv('58', 'VN');
  if (text) out += tlv('62', tlv('08', text));
  out += '6304';
  return out + crc16(out);
}
