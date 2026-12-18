// Dữ liệu chữ cho các minh họa của Học phần 4 (SPEC §13c, §18). Câu chữ khớp với bài giảng tương ứng
// trong src/content/pp-nghien-cuu/ và chỉ dùng nguồn đã có ở docs/SOURCES.md. Chủ dự án sửa chữ ở đây, không cần đụng mã giao diện.
// Cách chèn vào bài: một dòng riêng [[MH:tin-cay-hieu-luc]] (bài 2), [[MH:tuong-quan]] (bài 3), [[MH:ngau-nhien]] (bài 4),
// [[MH:nhieu-loi-re]] (bài 6).
// Mọi số trong các minh họa này là dữ liệu giả (mô phỏng), không phải số liệu nghiên cứu thật.

/** Mã nguồn mà mỗi minh họa dẫn (để trang bài thêm vào mục "Nguồn" nếu bài chưa liệt kê). */
export const nguonMinhHoaPP: Record<string, string[]> = {
  'tin-cay-hieu-luc': ['S-PP-03', 'S-NM-02'],
  'tuong-quan': ['S-PP-22'],
  'ngau-nhien': ['S-SH-32'],
  'nhieu-loi-re': ['S-PP-15', 'S-PP-16'],
};

// ---------- Bia bắn: độ tin cậy và độ hiệu lực (bài 2) ----------
export interface TruongHopBia {
  key: string;
  /** Nhãn ngắn trên nút. */
  ten: string;
  /** Nhãn mô tả hình dưới tấm bia (chữ trong SVG, giữ ngắn). */
  hinh: string;
  /** Các chấm bắn tính từ tâm bia, đơn vị: phần bán kính bia (-1..1). */
  cham: [number, number][];
  y: string;
  viDu: string;
}

export const truongHopBia: TruongHopBia[] = [
  {
    key: 'ca-hai', ten: 'Tin cậy và hiệu lực', hinh: '1. Chụm, trúng tâm',
    cham: [[0.02, -0.05], [-0.08, 0.04], [0.07, 0.06], [-0.03, -0.1], [0.1, -0.02], [-0.06, 0.09]],
    y: 'Các lần đo cho kết quả gần nhau (tin cậy) và đúng vào điều cần đo (hiệu lực). Đây là điều mọi thước đo nhắm tới.',
    viDu: 'Ví dụ: một cái cân tốt, cân ba lần đều ra gần đúng cân nặng thật của bạn.',
  },
  {
    key: 'tin-cay', ten: 'Tin cậy, không hiệu lực', hinh: '2. Chụm, lệch tâm',
    cham: [[0.5, -0.45], [0.42, -0.52], [0.57, -0.4], [0.46, -0.36], [0.6, -0.5], [0.38, -0.46]],
    y: 'Các lần đo rất giống nhau, nhưng giống nhau ở một chỗ sai. Thước đo ổn định không có nghĩa là nó đo đúng thứ mình muốn đo.',
    viDu: 'Ví dụ: cái cân lệch, lần nào cũng thừa ra vài ký. Hoặc một bảng hỏi "đo lo âu" mà thật ra chủ yếu đo khả năng đọc hiểu câu chữ: trả lời ổn định nhưng sai đối tượng.',
  },
  {
    key: 'trung-binh-dung', ten: 'Không tin cậy, trung bình đúng', hinh: '3. Tản, quanh tâm',
    cham: [[-0.55, -0.2], [0.5, 0.3], [0.1, -0.62], [-0.25, 0.58], [0.62, -0.18], [-0.4, 0.12]],
    y: 'Mỗi lần đo một khác, nhưng các sai lệch bù trừ nhau nên trung bình nhiều lần gần đúng. Một lần đo đơn lẻ thì khó tin.',
    viDu: 'Ví dụ: chấm bài luận không có tiêu chí, mỗi người chấm cho một điểm rất khác; lấy trung bình nhiều người chấm thì đỡ hơn, nhưng điểm của một người chấm thì không đáng tin.',
  },
  {
    key: 'khong-ca-hai', ten: 'Không tin cậy, không hiệu lực', hinh: '4. Tản, lệch tâm',
    cham: [[-0.6, 0.15], [-0.2, 0.62], [-0.68, 0.55], [-0.35, 0.28], [-0.05, 0.4], [-0.55, 0.75]],
    y: 'Kết quả vừa tản mát vừa lệch về một phía. Thước đo kiểu này không giúp được gì.',
    viDu: 'Ví dụ: một trắc nghiệm "bạn là người thế nào" trên mạng với vài câu hỏi đặt vu vơ: làm lại mỗi lần ra một kiểu, và cũng không đo một đặc điểm nào rõ ràng.',
  },
];

export const loiNhacBia = 'Độ tin cậy là điều kiện cần nhưng chưa đủ: một thước đo không ổn định thì khó đo đúng, còn đo ổn định vẫn có thể đo sai thứ.';

// ---------- Tương quan (bài 3) ----------
export interface MucTuongQuan {
  key: string;
  ten: string;
  /** Hệ số dùng khi sinh dữ liệu giả (không phải r hiển thị; r hiển thị được tính lại từ chính các chấm). */
  rho: number;
  y: string;
}

export const mucTuongQuan: MucTuongQuan[] = [
  { key: 'manh', ten: 'Mạnh, dương', rho: 0.88, y: 'Các chấm xếp gần một đường đi lên: X cao thường đi với Y cao. r gần 1.' },
  { key: 'yeu', ten: 'Yếu', rho: 0.3, y: 'Có xu hướng cùng tăng nhưng các chấm tản rộng, nhiều chấm đi ngược xu hướng. r dương nhưng nhỏ: biết X chỉ giúp đoán Y một chút.' },
  { key: 'gan-0', ten: 'Gần 0', rho: 0, y: 'Không thấy xu hướng đường thẳng: biết X gần như không giúp đoán Y. r gần 0.' },
  { key: 'am', ten: 'Âm', rho: -0.75, y: 'X tăng thì Y có xu hướng giảm. r âm. "Âm" chỉ nghĩa là ngược chiều, không có nghĩa là xấu.' },
];

export const bienThuBa = {
  nut: 'Biến thứ ba: nhiệt độ',
  x: 'Số quạt bán ra mỗi ngày',
  y: 'Số que kem bán ra mỗi ngày',
  nhom: ['Ngày mát', 'Ngày vừa', 'Ngày nóng'],
  y1: 'Hai biến cùng đi lên rất rõ: ngày bán nhiều quạt cũng là ngày bán nhiều kem. Nhưng mua quạt không làm ai ăn thêm kem. Cả hai cùng tăng vì một nguyên nhân chung là trời nóng: đó là biến thứ ba.',
  y2: 'Nhìn riêng trong từng nhóm ngày cùng mức nóng (cùng màu, cùng hình), quan hệ giữa quạt và kem yếu đi rất nhiều.',
};

export const loiNhacTuongQuan = 'Tương quan cho biết hai thứ đi cùng nhau, không cho biết cái nào gây ra cái nào. Có thể có biến thứ ba, hoặc chiều ngược lại.';

// ---------- Phân nhóm ngẫu nhiên (bài 4) ----------
export const ngauNhien = {
  /** Đặc điểm ẩn, khớp với bài 4 (câu lạc bộ chạy bộ của anh Kiên, nhân vật hư cấu). */
  dacDiem: 'vốn chăm chỉ',
  nhomA: 'Nhóm chạy bộ',
  nhomB: 'Nhóm đối chứng',
  moDau: 'Anh Kiên (nhân vật hư cấu ở bài này) muốn biết chạy bộ buổi sáng có giúp học sinh học tốt hơn không, nên chia 20 em vào nhóm chạy bộ và nhóm đối chứng (không chạy).',
  tuChon: 'Tự chọn nhóm',
  bocTham: 'Bốc thăm',
  lamLai: 'Bốc lại',
  chonLai: 'Cho chọn lại',
  yTuChon: 'Khi để các em tự đăng ký, em vốn chăm chỉ thường xin vào nhóm chạy bộ. Hai nhóm đã khác nhau từ trước khi bắt đầu, nên cuối kỳ nhóm chạy bộ học tốt hơn cũng không biết là nhờ chạy bộ hay nhờ các em vốn chăm.',
  yBocTham: 'Khi bốc thăm, em nào cũng có cơ hội như nhau để vào mỗi nhóm, nên đặc điểm ẩn (kể cả những đặc điểm người nghiên cứu không biết để đo) có xu hướng chia khá đều. Bấm "Bốc lại" nhiều lần: thỉnh thoảng hai nhóm lệch nhau, nhưng phần lớn các lần chỉ chênh vài em. Nhóm càng đông thì khả năng lệch nhiều càng giảm.',
};

// ---------- Nhiều lối rẽ (bài 6) ----------
/** 20 thước đo trong một "nghiên cứu" mô phỏng (tên chỉ để dễ hình dung, không gắn với nghiên cứu thật nào). */
export const thuocDo: string[] = [
  'Tâm trạng', 'Giấc ngủ', 'Trí nhớ', 'Chú ý', 'Lo lắng', 'Tự tin', 'Năng lượng', 'Cáu gắt', 'Sáng tạo', 'Kiên nhẫn',
  'Hài lòng', 'Đau đầu', 'Thèm ngọt', 'Số bước đi', 'Phản xạ', 'Điểm toán', 'Điểm văn', 'Cô đơn', 'Biết ơn', 'Tập trung',
];

export const nhieuLoiRe = {
  tinhHuong: 'Giả sử một loại kẹo bình thường, không có tác dụng gì, được so với kẹo giả dược trên 20 thước đo. Vì kẹo không có tác dụng, mọi khác biệt chỉ do may rủi. Với ngưỡng quy ước phổ biến là 5%, mỗi thước đo vẫn có khoảng 1 trong 20 cơ hội trông như "có khác biệt".',
  nut: 'Thử 20 thước đo',
  nhanCo: 'có vẻ có ý nghĩa',
  y: 'Với 20 thước đo như ở đây, khoảng 2 trong 3 lần thử sẽ "tìm thấy" ít nhất một điều gì đó, dù không có gì thật; thử càng nhiều thước đo, cách phân tích hay nhóm nhỏ thì càng dễ "tìm thấy". Nếu chỉ báo cáo thước đo "trúng" và giấu 19 thước đo còn lại, người đọc sẽ tưởng đó là phát hiện. Cách làm này thường được gọi là p-hacking.',
  tienDangKy: 'Cách chữa: tiền đăng ký, tức là viết trước câu hỏi, thước đo chính và cách phân tích trước khi thấy dữ liệu, rồi báo cáo đủ mọi thước đo đã thử.',
};
