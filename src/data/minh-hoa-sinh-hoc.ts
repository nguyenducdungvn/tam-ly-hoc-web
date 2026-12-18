// Dữ liệu chữ cho các minh họa của Học phần 3 (SPEC §13c, §17). Câu chữ khớp với bài giảng tương ứng
// trong src/content/sinh-hoc/ và chỉ dùng nguồn đã có ở docs/SOURCES.md. Chủ dự án sửa chữ ở đây, không cần đụng mã giao diện.
// Cách chèn vào bài: một dòng riêng [[MH:no-ron]] (bài 1), [[MH:ban-do-nao]] (bài 2), [[MH:truc-hpa]] (bài 4), [[MH:nhip-ngu]] (bài 5).

/** Mã nguồn mà mỗi minh họa dẫn (để trang bài thêm vào mục "Nguồn" nếu bài chưa liệt kê). */
export const nguonMinhHoaSH: Record<string, string[]> = {
  'no-ron': ['S-SH-01', 'S-NM-02'],
  'ban-do-nao': ['S-NM-02', 'S-SH-05', 'S-SH-07', 'S-SH-08', 'S-SH-33'],
  'truc-hpa': ['S-SH-16', 'S-SH-18'],
  'nhip-ngu': ['S-SH-22'],
};

export interface PhanHinh {
  key: string;
  ten: string;
  en: string;
  /** Giải thích chính. */
  y: string;
  /** Ghi chú thêm (ví dụ đời thường, lời nhắc), tùy chọn. */
  them?: string;
  /** Mã nguồn hiện cạnh giải thích. */
  nguon?: string[];
}

// ---------- Nơ-ron và xi-náp (bài 1) ----------
export const phanNoRon: PhanHinh[] = [
  {
    key: 'duoi-gai', ten: 'Đuôi gai', en: 'dendrites',
    y: 'Những nhánh ngắn tỏa ra từ thân tế bào, nhận tín hiệu từ các nơ-ron khác. Một nơ-ron có thể nhận tín hiệu từ rất nhiều nơ-ron cùng lúc.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'than', ten: 'Thân tế bào', en: 'cell body (soma)',
    y: 'Phần chứa nhân, giữ cho tế bào sống. Các tín hiệu đến từ đuôi gai được "cộng dồn" ở đây: tín hiệu kích thích và tín hiệu ức chế bù trừ cho nhau.',
    them: 'Chỉ khi tổng tín hiệu vượt một ngưỡng thì nơ-ron mới phát xung. Chưa tới ngưỡng thì không phát.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'soi-truc', ten: 'Sợi trục', en: 'axon',
    y: 'Sợi dài dẫn xung thần kinh (điện thế hoạt động, action potential) đi xa khỏi thân tế bào. Xung theo nguyên tắc "tất cả hoặc không": đã phát thì phát đủ mạnh, không có xung "nửa vời".',
    them: 'Kích thích mạnh hơn không làm xung to hơn, mà làm nơ-ron phát xung dày hơn. Hodgkin và Huxley mô tả cơ chế dòng ion tạo ra xung này, dựa trên phép đo ở sợi trục rất lớn của loài mực (nghiên cứu trên động vật).',
    nguon: ['S-SH-01'],
  },
  {
    key: 'myelin', ten: 'Bao myelin', en: 'myelin sheath',
    y: 'Lớp vỏ bọc nhiều đoạn quanh sợi trục, do tế bào thần kinh đệm tạo ra. Bao myelin giúp xung đi nhanh hơn: xung "nhảy" qua các khe nhỏ giữa các đoạn bọc.',
    them: 'Đây là một ví dụ cho thấy tế bào thần kinh đệm không chỉ "lấp chỗ trống" mà tham gia vào việc truyền tin.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'cuc-tan-cung', ten: 'Cúc tận cùng', en: 'axon terminal',
    y: 'Các đầu nhỏ ở cuối nhánh sợi trục. Khi xung tới, các túi nhỏ trong cúc tận cùng mở ra, thả chất dẫn truyền thần kinh (neurotransmitter) vào khe xi-náp.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'khe-xi-nap', ten: 'Khe xi-náp', en: 'synaptic cleft',
    y: 'Khoảng hở rất hẹp giữa cúc tận cùng của nơ-ron này và nơ-ron kế tiếp. Ở đây tín hiệu điện đổi thành tín hiệu hóa học: chất dẫn truyền đi qua khe, gắn vào thụ thể của nơ-ron sau, làm nơ-ron sau dễ phát xung hơn hoặc khó phát xung hơn.',
    them: 'Sau đó chất dẫn truyền được thu hồi về hoặc bị phân hủy, để khe xi-náp sẵn sàng cho tín hiệu tiếp theo.',
    nguon: ['S-NM-02'],
  },
];

/** Các bước tín hiệu đi (dùng cho nút "Xem tín hiệu đi" và bản tĩnh). `hl` là phần được tô sáng ở bước đó. */
export const buocTinHieu: { hl: string; text: string }[] = [
  { hl: 'duoi-gai', text: 'Đuôi gai nhận tín hiệu từ các nơ-ron khác.' },
  { hl: 'than', text: 'Thân tế bào cộng dồn tín hiệu. Vượt ngưỡng thì nơ-ron phát xung.' },
  { hl: 'myelin', text: 'Xung chạy dọc sợi trục, "nhảy" qua các khe giữa những đoạn bao myelin.' },
  { hl: 'cuc-tan-cung', text: 'Xung tới cúc tận cùng, làm chất dẫn truyền được thả ra.' },
  { hl: 'khe-xi-nap', text: 'Chất dẫn truyền qua khe xi-náp, gắn vào thụ thể của nơ-ron sau.' },
];

// ---------- Bản đồ não (bài 2) ----------
export const vungNao: PhanHinh[] = [
  {
    key: 'thuy-tran', ten: 'Thùy trán', en: 'frontal lobe',
    y: 'Lập kế hoạch, ra quyết định, kiềm chế hành vi, giữ thông tin trong đầu khi làm việc; phía sau thùy trán có vùng vận động điều khiển cử động theo ý muốn. Ở phần lớn mọi người, các vùng quan trọng cho nói và hiểu lời nằm chủ yếu ở bán cầu trái, quanh thùy trán và thùy thái dương.',
    them: 'Câu chuyện Phineas Gage thường được kể để nói về thùy trán, nhưng nhiều chi tiết về sự "thay đổi tính cách" của ông đã bị thêm thắt qua nhiều đời kể.',
    nguon: ['S-NM-02', 'S-SH-07', 'S-SH-33'],
  },
  {
    key: 'thuy-dinh', ten: 'Thùy đỉnh', en: 'parietal lobe',
    y: 'Cảm giác thân thể (chạm, nóng lạnh, đau, vị trí tay chân), định hướng không gian, chú ý.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'thuy-cham', ten: 'Thùy chẩm', en: 'occipital lobe',
    y: 'Nằm phía sau gáy. Xử lý thông tin thị giác.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'thuy-thai-duong', ten: 'Thùy thái dương', en: 'temporal lobe',
    y: 'Hai bên, ngang tai. Nghe, hiểu lời nói, nhận ra khuôn mặt và đồ vật, trí nhớ (cùng với hồi hải mã nằm sâu bên trong; xem hai nút "nằm sâu bên trong").',
    nguon: ['S-NM-02'],
  },
  {
    key: 'tieu-nao', ten: 'Tiểu não', en: 'cerebellum',
    y: 'Nằm phía sau, bên dưới phần não lớn. Phối hợp cử động nhịp nhàng, giữ thăng bằng, tham gia học các kỹ năng vận động như đi xe đạp.',
    nguon: ['S-NM-02'],
  },
  {
    key: 'than-nao', ten: 'Thân não', en: 'brainstem',
    y: 'Nối tủy sống với phần còn lại của não. Tham gia điều hòa những chức năng sống còn như thở, nhịp tim, và giữ trạng thái tỉnh táo; các đường dẫn truyền lên xuống giữa não và cơ thể đi qua đây.',
    nguon: ['S-NM-02'],
  },
];

/** Hai cấu trúc nằm sâu, không thấy được từ bên ngoài: hình chỉ vẽ nét đứt, có danh sách chữ thay thế. */
export const vungSau: PhanHinh[] = [
  {
    key: 'hoi-hai-ma', ten: 'Hồi hải mã', en: 'hippocampus',
    y: 'Có hình cong, nằm sâu trong thùy thái dương ở mỗi bên. Quan trọng cho việc tạo ký ức mới về sự kiện và sự việc, và cho định hướng không gian.',
    them: 'Bệnh nhân H.M. bị cắt bỏ phần lớn hồi hải mã hai bên để chữa động kinh; sau mổ ông gần như không tạo được trí nhớ mới về sự kiện, trong khi nhiều kỹ năng khác vẫn còn.',
    nguon: ['S-SH-08'],
  },
  {
    key: 'hach-hanh-nhan', ten: 'Hạch hạnh nhân', en: 'amygdala',
    y: 'Một cụm nhỏ hình quả hạnh, nằm gần hồi hải mã. Tham gia nhận ra điều đáng chú ý về cảm xúc, nhất là mối đe dọa, và ghi nhớ những trải nghiệm đáng sợ.',
    them: 'Gọi hạch hạnh nhân là "trung tâm sợ hãi" là cách nói quá gọn: cảm xúc, kể cả sợ hãi, cần nhiều vùng phối hợp, và hạch hạnh nhân cũng tham gia cả cảm xúc tích cực.',
    nguon: ['S-NM-02'],
  },
];

export const loiNhacMang =
  'Não làm việc theo mạng, không phải mỗi ô một việc. Mỗi việc như nói, nhớ hay lo lắng đều cần nhiều vùng phối hợp; các ô màu trên hình chỉ ghi vai trò nổi bật của từng vùng. Ở người bình thường, hai bán cầu luôn làm việc cùng nhau; không có "người não trái" hay "người não phải".';

// ---------- Trục HPA (bài 4) ----------
export const buocHPA: PhanHinh[] = [
  {
    key: 'b1', ten: '1. Vùng dưới đồi', en: 'hypothalamus',
    y: 'Khi não đánh giá một tình huống là đe dọa hoặc đòi hỏi nhiều, vùng dưới đồi (một vùng nhỏ nằm sâu trong não, cầu nối giữa hệ thần kinh và hệ nội tiết) tiết một hormone giải phóng, viết tắt CRH, xuống tuyến yên.',
    nguon: ['S-SH-16'],
  },
  {
    key: 'b2', ten: '2. Tuyến yên', en: 'pituitary gland',
    y: 'Tuyến yên là tuyến nhỏ nằm ngay dưới não. Nhận tín hiệu CRH, tuyến yên tiết hormone ACTH vào máu.',
    nguon: ['S-SH-16'],
  },
  {
    key: 'b3', ten: '3. Tuyến thượng thận', en: 'adrenal glands',
    y: 'ACTH theo máu đến tuyến thượng thận (nằm trên hai quả thận). Phần vỏ của tuyến này tiết cortisol.',
    nguon: ['S-SH-16'],
  },
  {
    key: 'b4', ten: '4. Cortisol', en: 'cortisol',
    y: 'Cortisol giúp cơ thể huy động năng lượng (ví dụ làm tăng đường huyết), điều chỉnh hoạt động miễn dịch và nhiều quá trình khác. Vì phải qua nhiều bước, đường này chậm hơn adrenaline: cortisol thường lên cao sau vài chục phút. Trong thời gian ngắn, phản ứng này có ích.',
    them: 'Khi căng thẳng kéo dài hoặc lặp lại mà cơ thể không được "tắt" phản ứng, hao mòn tích lũy dần (tải allostatic).',
    nguon: ['S-SH-16', 'S-SH-18'],
  },
  {
    key: 'b5', ten: '5. Phản hồi âm', en: 'negative feedback',
    y: 'Khi cortisol trong máu đủ cao, chính cortisol "báo ngược" về vùng dưới đồi và tuyến yên để chúng giảm tiết CRH và ACTH, giống cái phao trong bồn nước tự đóng van khi nước đầy. Nhờ vậy, khi tình huống qua đi, hệ thống trở về mức nền.',
    them: 'Căng thẳng kéo dài có thể làm vòng tự điều chỉnh này hoạt động kém đi.',
    nguon: ['S-SH-16'],
  },
];

// ---------- Nhịp ngủ một đêm (bài 5) ----------
export const giaiDoanNgu: PhanHinh[] = [
  {
    key: 'thuc', ten: 'Thức', en: 'wake',
    y: 'Lúc mới lên giường chờ ngủ và lúc thức dậy buổi sáng. Trên hình, thức nằm ở hàng trên cùng.',
    nguon: ['S-SH-22'],
  },
  {
    key: 'rem', ten: 'Ngủ REM', en: 'rapid eye movement sleep',
    y: 'Mắt đảo nhanh dưới mí, điện não trông gần giống lúc thức, nhưng phần lớn cơ bắp thả lỏng gần như hoàn toàn. Người được đánh thức trong REM thường kể những giấc mơ sống động. Các đoạn REM ngắn ở đầu đêm và dài dần về sáng.',
    nguon: ['S-SH-22'],
  },
  {
    key: 'nrem-nong', ten: 'NREM nông', en: 'light non-REM sleep',
    y: 'Các giai đoạn NREM nông: lúc chuyển từ thức sang ngủ và lúc ngủ nhẹ. Dễ bị đánh thức hơn ngủ sâu. Mỗi chu kỳ thường bắt đầu bằng NREM nông.',
    nguon: ['S-SH-22'],
  },
  {
    key: 'nrem-sau', ten: 'NREM sâu', en: 'slow-wave sleep',
    y: 'Giai đoạn sâu nhất của NREM, có sóng điện não chậm và lớn, gọi là giấc ngủ sóng chậm. Đánh thức thường khó, và người bị đánh thức hay lơ mơ một lúc. Nhiều ở nửa đầu đêm, ít dần về sáng. Nghiên cứu cho thấy giấc ngủ góp phần củng cố trí nhớ về điều đã học.',
    nguon: ['S-SH-22'],
  },
];

/** Năm chu kỳ trên hình: bấm số chu kỳ để xem giai đoạn nào chiếm ưu thế (xu hướng, không phải số đo). */
export const chuKyNgu: PhanHinh[] = [
  { key: 'ck1', ten: 'Chu kỳ 1', en: 'đầu đêm', y: 'Từ NREM nông xuống NREM sâu khá dài, rồi lên một đoạn REM ngắn.', nguon: ['S-SH-22'] },
  { key: 'ck2', ten: 'Chu kỳ 2', en: 'đầu đêm', y: 'Vẫn nhiều NREM sâu; đoạn REM dài hơn chu kỳ trước một chút.', nguon: ['S-SH-22'] },
  { key: 'ck3', ten: 'Chu kỳ 3', en: 'giữa đêm', y: 'NREM sâu ít đi rõ; REM dài thêm.', nguon: ['S-SH-22'] },
  { key: 'ck4', ten: 'Chu kỳ 4', en: 'nửa sau đêm', y: 'Gần như không còn NREM sâu; chủ yếu là NREM nông và REM.', nguon: ['S-SH-22'] },
  {
    key: 'ck5', ten: 'Chu kỳ 5', en: 'gần sáng', y: 'REM dài nhất trong đêm.', nguon: ['S-SH-22'],
    them: 'Vì vậy ngủ ít giờ không chỉ là ngủ "ngắn hơn": người ngủ muộn mà dậy sớm thường mất phần lớn những chu kỳ cuối đêm giàu REM.',
  },
];

/**
 * Hình xu hướng một đêm ngủ của người lớn khỏe mạnh: mỗi đoạn là [giai đoạn, độ dài tương đối].
 * Năm chu kỳ, mỗi chu kỳ 9 đơn vị (khoảng 90 phút). Độ dài các đoạn chỉ để vẽ xu hướng, KHÔNG phải số đo.
 */
export const demNgu: [string, number][] = [
  ['thuc', 1],
  ['nrem-nong', 2], ['nrem-sau', 4], ['nrem-nong', 2], ['rem', 1],
  ['nrem-nong', 2], ['nrem-sau', 3], ['nrem-nong', 2], ['rem', 2],
  ['nrem-nong', 3], ['nrem-sau', 1], ['nrem-nong', 2], ['rem', 3],
  ['nrem-nong', 5], ['rem', 4],
  ['nrem-nong', 4], ['rem', 5],
  ['thuc', 1],
];
