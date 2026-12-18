// Dữ liệu chữ cho các minh họa của Học phần 6 (SPEC §13c, §20). Chỉ dùng nguồn đã có ở docs/SOURCES.md.
// Cách chèn vào bài: một dòng riêng [[MH:nguy-bien]] (bài 2), [[MH:barnum]] (bài 3), [[MH:lan-truyen]] và [[MH:doc-ngang]] (bài 4).
// Chữ nội dung của barnum, nguy-bien, doc-ngang do tác giả bài viết ở src/data/tu-duy-dao-duc/*-mh.ts (chủ dự án sửa chữ ở đó);
// tệp này chỉ gom lại và thêm nhãn giao diện. Phần tính toán của lan-truyen ở src/lib/lan-truyen-mo-phong.ts.
// Mọi ví dụ (đoạn hội thoại, trang web, tin đồn) đều hư cấu; mạng người trong lan-truyen là mô hình giả, không phải số liệu thật.

import { trangGia, buocDocNgang } from './tu-duy-dao-duc/doc-ngang-mh';
import { barnumMoTa, barnumTietLo } from './tu-duy-dao-duc/barnum-mh';
import { doanNguyBien } from './tu-duy-dao-duc/nguy-bien-mh';

/** Mã nguồn mà mỗi minh họa dẫn (để trang bài thêm vào mục "Nguồn" nếu bài chưa liệt kê). */
export const nguonMinhHoaTD: Record<string, string[]> = {
  barnum: ['S-TD-03'],
  'nguy-bien': ['S-TD-18', 'S-TD-19'],
  'lan-truyen': ['S-TD-06', 'S-TD-08'],
  'doc-ngang': ['S-TD-10'],
};

// ---------- Tin đồn lan qua mạng người (bài 4) ----------
export const lanTruyenTD = {
  /** Hạt giống của mạng (cố định) và của lượt chạy đầu (vẽ sẵn lúc build). */
  hatMang: 2,
  hatChay: 1,
  /** Số lần chạy để tính trung bình ghi dưới hình (tính lúc build). */
  soLanTB: 1000,
  moDau: 'Sáu mươi người giả, mỗi chấm là một người, đường nối là hai người quen nhau trên mạng. Người ở giữa (hình thoi) tung ra một tin đồn hư cấu. Mỗi vòng, ai vừa nhận tin và quyết định chia sẻ sẽ gửi tin cho mọi người quen của mình.',
  congTac: 'Nhiều người dừng lại kiểm tra trước khi chia sẻ',
  nut: 'Chạy lại',
  y: 'Khi nhiều người dừng lại tự hỏi "tin này có chính xác không?" trước khi bấm chia sẻ, mỗi người ít chuyển tiếp hơn một chút, nhưng cộng lại qua nhiều vòng thì tin thường tắt sớm và ít người nhận được hơn hẳn. Không cần ai "bắt lỗi" người khác: chỉ cần mỗi người tự dừng lại trước khi chia sẻ. Ý nhắc người ta nghĩ về độ chính xác giúp giảm chia sẻ tin sai theo Pennycook và cộng sự.',
  loiNhac: 'Đây là mô hình rất đơn giản để thấy ý "nhiều bước nhỏ cộng lại". Mạng người thật phức tạp hơn nhiều; con số trên hình không dự báo một tin đồn thật sẽ lan đến bao nhiêu người.',
};

// ---------- Đọc ngang (bài 4) ----------
export const docNgangTD = {
  trang: trangGia,
  buoc: buocDocNgang,
  moDau: 'Một người thân gửi cho bạn trang web dưới đây (hư cấu). Thay vì đọc kỹ từng dòng của trang, hãy làm như người kiểm chứng chuyên nghiệp: rời trang để xem ai đứng sau và nơi khác nói gì. Bấm để làm lần lượt từng bước.',
  nhanTrang: 'Trang web hư cấu',
  nut: 'Làm bước tiếp theo',
  nutLai: 'Làm lại từ đầu',
  y: 'Người kiểm chứng chuyên nghiệp thường rời trang rất sớm để xem nơi khác nói gì về ai đứng sau trang, thay vì đọc kỹ chính trang đó; cách này gọi là đọc ngang, theo Wineburg và McGrew.',
};

// ---------- Hiệu ứng Barnum (bài 3) ----------
export const barnumTD = {
  moTa: barnumMoTa,
  tietLo: barnumTietLo,
  moDau: 'Bấm nút để nhận một bản mô tả tính cách, rồi tự chấm xem nó đúng với bạn đến mức nào.',
  nut: 'Xem bản mô tả tính cách của tôi',
  tieuDeMoTa: 'Bản mô tả tính cách của bạn',
  hoiCham: 'Đoạn mô tả này đúng với bạn đến mức nào?',
  thang: ['Không đúng', 'Ít đúng', 'Đúng một phần', 'Khá đúng', 'Rất đúng'],
  nutTietLo: 'Xem điều bất ngờ',
  riengTu: 'Điểm bạn chấm chỉ hiện trên màn hình này: không lưu vào máy, không gửi đi đâu.',
};

// ---------- Gọi tên ngụy biện (bài 2) ----------
export const nguyBienTD = {
  doan: doanNguyBien,
  /** Hạt giống để xáo thứ tự phương án (cố định lúc build, có JS hay không đều cùng thứ tự). */
  hatXao: 5,
  moDau: 'Tám đoạn hội thoại hư cấu, mỗi đoạn mắc một kiểu ngụy biện chính. Đọc đoạn, chọn tên ngụy biện, xem giải thích rồi sang đoạn tiếp.',
  hoi: 'Đoạn này mắc ngụy biện nào?',
  nutTiep: 'Đoạn tiếp',
  nutLai: 'Làm lại từ đầu',
  xemDapAn: 'Xem đáp án và giải thích',
};
