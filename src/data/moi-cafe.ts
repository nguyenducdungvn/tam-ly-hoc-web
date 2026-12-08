// Cấu hình "Mời cà phê" (docs/SPEC.md mục 13d).
// Danh sách tài khoản nhận để RỖNG cho tới khi chủ dự án quyết định: rỗng thì hộp mời không hiện
// (phần chấm sao vẫn chạy). Repo công khai: KHÔNG ghi số tài khoản/tên thật vào đây nếu chưa chắc chắn muốn công khai.
// Cách thêm: điền một phần tử {nganHang, bin, soTaiKhoan, chuTaiKhoan}; bin lấy từ bảng dưới (không dấu, IN HOA cho tên chủ TK).

export interface TaiKhoan {
  nganHang: string;
  bin: string;
  soTaiKhoan: string;
  chuTaiKhoan: string;
}

/** Mã BIN theo danh sách của Ngân hàng Nhà nước (sbv.gov.vn), như SPEC 13d. */
export const binNganHang: Record<string, string> = {
  Vietcombank: '970436',
  VietinBank: '970415',
  BIDV: '970418',
  Agribank: '970405',
  Techcombank: '970407',
  MB: '970422',
  ACB: '970416',
  VPBank: '970432',
  TPBank: '970423',
  Sacombank: '970403',
  VIB: '970441',
  HDBank: '970437',
};

// Chỉ để kiểm thử: build với PUBLIC_CAFE_TEST=1 nạp một tài khoản giả. Bản build thường không chứa nó.
const thu: TaiKhoan[] =
  import.meta.env.PUBLIC_CAFE_TEST === '1'
    ? [{ nganHang: 'Vietcombank', bin: binNganHang.Vietcombank, soTaiKhoan: '0000000000', chuTaiKhoan: 'TEN THU' }]
    : [];

export const taiKhoan: TaiKhoan[] = [...thu];

export const noiDungCK = 'Moi cafe tamlyhoc';
export const mucTien = [20000, 50000, 100000, 200000];
export const tienToiThieu = 1000;
export const tienToiDa = 50000000;
