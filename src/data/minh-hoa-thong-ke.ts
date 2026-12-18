// Dữ liệu chữ cho các minh họa của Học phần 5 (SPEC §13c, §19). Chỉ dùng nguồn đã có ở docs/SOURCES.md.
// Chủ dự án sửa chữ ở đây, không cần đụng mã giao diện. Phần tính toán ở src/lib/thong-ke-mo-phong.ts.
// Cách chèn vào bài: một dòng riêng [[MH:trung-binh-trung-vi]] (bài 2), [[MH:ve-trung-binh]] (bài 3), [[MH:lay-mau]] (bài 4),
// [[MH:nguy-co]] (bài 6).
// Mọi số trong các minh họa này là dữ liệu giả (số giả để minh họa), không phải số liệu nghiên cứu thật.

/** Mã nguồn mà mỗi minh họa dẫn (để trang bài thêm vào mục "Nguồn" nếu bài chưa liệt kê). */
export const nguonMinhHoaTK: Record<string, string[]> = {
  'trung-binh-trung-vi': ['S-NM-02'],
  've-trung-binh': ['S-TK-11', 'S-UD-03'],
  'lay-mau': ['S-TK-02'],
  'nguy-co': ['S-TK-06', 'S-TK-07'],
};

// ---------- Trung bình và trung vị (bài 2) ----------
export const trungBinhTrungVi = {
  /** Thu nhập giả của 9 người, đơn vị triệu đồng mỗi tháng; khớp ví dụ trong bài 2 (thêm người 200 triệu: trung bình 28,6, trung vị 9,5). */
  thuNhap: [6, 7, 8, 8, 9, 10, 11, 12, 15],
  /** Thu nhập giả của người rất giàu được thêm vào. */
  nguoiGiau: 200,
  donVi: 'triệu đồng/tháng',
  moDau: 'Chín người trong một xóm nhỏ, mỗi chấm là thu nhập một tháng của một người.',
  nutThem: 'Thêm một người rất giàu',
  nutBo: 'Bỏ người đó',
  y: 'Một người rất giàu kéo trung bình lên mạnh, vì trung bình cộng mọi con số lại rồi chia đều. Trung vị là con số đứng giữa khi xếp từ thấp đến cao, nên gần như không đổi: thêm một người ở đầu trên chỉ dời "người đứng giữa" đi nửa bậc. Vì vậy với thu nhập hay giá nhà, nơi có vài giá trị rất lớn, trung vị thường cho hình dung sát hơn về "người bình thường".',
};

// ---------- Hồi quy về trung bình (bài 3) ----------
export const veTrungBinh = {
  hat: 1,
  soNguoi: 40,
  soChon: 10,
  moDau: '40 người làm cùng một bài thi hai lần. Điểm mỗi lần = năng lực (không đổi giữa hai lần) + may rủi hôm đó (mỗi lần một khác). Máy chọn 10 người điểm cao nhất ở lần 1 và xem họ ở lần 2.',
  nut: 'Thi lại với nhóm mới',
  /** Ba mức phần may rủi (độ lệch chuẩn của may rủi, điểm thang 100; năng lực có độ lệch chuẩn 8). Mặc định: mức giữa. */
  mayRui: [
    { ten: 'May rủi ít', sd: 3 },
    { ten: 'May rủi vừa', sd: 8 },
    { ten: 'May rủi nhiều', sd: 16 },
  ],
  mayRuiNhan: 'Phần may rủi',
  y: 'Nhóm điểm cao nhất lần 1 thường gồm người giỏi và cả người gặp may hôm đó. Sang lần 2, may rủi không đi theo họ nữa, nên trung bình của nhóm thường tụt về gần trung bình chung, dù không ai học kém đi. Nhóm vẫn cao hơn trung bình chung, vì phần năng lực thì còn nguyên. Hiện tượng này gọi là hồi quy về trung bình; Galton mô tả nó khi so chiều cao cha mẹ và con. Thử đổi phần may rủi: may rủi càng nhiều, nhóm càng tụt mạnh; may rủi ít thì nhóm tụt ít.',
  loiNhac: 'Khen sau một lần làm rất tốt rồi thấy lần sau kém đi, hay chê sau một lần rất tệ rồi thấy lần sau khá lên, có thể chỉ là hồi quy về trung bình chứ không phải tác dụng của lời khen hay lời chê. Tversky và Kahneman kể ví dụ người hướng dẫn tập bay rút ra kết luận sai theo kiểu này.',
};

// ---------- Lấy mẫu và khoảng tin cậy (bài 4) ----------
export const layMauTK = {
  /** Hạt giống của lượt đầu (vẽ sẵn lúc build); hạt 4 cho 1 khoảng trượt trong 20, để người đọc thấy ngay một khoảng trượt. */
  hat: 4,
  soMau: 20,
  moDau: 'Một tổng thể giả rất đông người, có điểm trên một thang đo với trung bình thật là 50 (chỉ máy biết; ngoài đời ta không biết con số này). Mỗi lần bấm, máy lấy 20 mẫu ngẫu nhiên, mỗi mẫu tính một khoảng tin cậy 95% cho trung bình.',
  nut: 'Lấy 20 mẫu',
  coMau: 'Cỡ mỗi mẫu',
  y: 'Mỗi mẫu cho một khoảng khác nhau. Khoảng tin cậy 95% có nghĩa là cách làm này, nếu lặp lại rất nhiều lần, sẽ bắt được trung bình thật trong khoảng 95% số lần: bấm nhiều lần, tỉ lệ cộng dồn sẽ quanh 95%. Với riêng một khoảng đã tính, nó chứa hoặc không chứa giá trị thật; ta không biết là trường hợp nào. Mẫu lớn hơn cho khoảng hẹp hơn, nhưng tỉ lệ bắt trúng vẫn quanh 95%.',
  loiNhac: 'Câu "có 95% khả năng giá trị thật nằm trong khoảng này" là cách hiểu sai thường gặp: với khoảng tin cậy thông thường, con số 95% nói về tỉ lệ bắt trúng của phương pháp khi lặp lại nhiều lần, không nói về một khoảng cụ thể.',
};

// ---------- Nguy cơ tương đối và tuyệt đối (bài 6) ----------
export const nguyCo = {
  moDau: 'Hình 1.000 người giả, mỗi ô vuông nhỏ là một người. Sản phẩm X (giả định, như ở bài 6) được quảng cáo "giảm 50% nguy cơ" gặp một vấn đề sức khỏe trong 5 năm.',
  khong: 'Không dùng X',
  co: 'Có dùng X',
  /** Số người gặp vấn đề trên 1.000 người trong 5 năm, theo hai trường hợp (khớp ví dụ số giả trong bài 6). */
  benhKhong: 2,
  benhCo: 1,
  /** Vị trí (cột 0..39, hàng 0..24) của người gặp vấn đề trong lưới; người thứ hai là người "tránh được" khi có dùng. */
  viTri: [[12, 7], [31, 17]] as [number, number][],
  y: 'Cùng một kết quả có thể nói là "giảm 50%" (nguy cơ tương đối, nghe rất lớn) hoặc "từ 2 xuống 1 người trên 1.000" (nguy cơ tuyệt đối, nghe nhỏ hơn nhiều). Nói bằng số người trên 1.000 (tần số tự nhiên) giúp dễ hình dung hơn nói bằng phần trăm. Khi nghe "giảm 50%", hãy hỏi: 50% của bao nhiêu?',
  loiNhac: 'Sản phẩm X và số liệu ở đây đều là giả định để minh họa cách đọc con số, không phải lời khuyên dùng hay bỏ một sản phẩm hay loại thuốc nào. Quyết định về thuốc cần hỏi bác sĩ, có tính cả lợi ích, tác dụng phụ và chi phí.',
};
