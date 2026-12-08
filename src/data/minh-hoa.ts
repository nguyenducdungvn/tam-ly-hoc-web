// Dữ liệu cho các minh họa tương tác (SPEC 13c). Mọi nội dung chỉ dùng nguồn đã có trong docs/SOURCES.md.
// Chủ dự án có thể sửa chữ ở đây mà không cần đụng vào mã giao diện.

/** slug bài chuyên sâu theo số thứ tự bài. */
export const lessonSlug: Record<number, string> = {
  1: '01-tam-ly-hoc-la-gi',
  2: '02-khoi-dau-khoa-hoc',
  3: '03-phan-tam-hoc-va-gestalt',
  4: '04-hanh-vi-va-nhan-van',
  5: '05-cac-goc-nhin-hien-dai',
  6: '06-tam-ly-hoc-hom-nay',
};

export interface Moc {
  nam: number;
  tieuDe: string;
  /** 1–2 câu. */
  text: string;
  /** Mã nguồn có trong mục "Nguồn" của bài `bai`. */
  nguon: string;
  /** Nguồn bổ sung (nếu câu dùng ý của nguồn khác). */
  nguonThem?: string;
  /** Bài chuyên sâu kể về mốc này. */
  bai: number;
  /** Lưu ý thêm (hiện thành khung riêng). */
  luuY?: string;
}

export const moc: Moc[] = [
  { nam: 1874, tieuDe: 'Wundt: sách về tâm lý học sinh lý', nguon: 'S-NM-16', nguonThem: 'S-NM-03', bai: 2,
    text: 'Wilhelm Wundt xuất bản cuốn Grundzüge der physiologischen Psychologie (tạm dịch: Các nguyên lý của tâm lý học sinh lý), cuốn sách mà giáo trình nhập môn thường nhắc như một cột mốc. Cùng năm, William James có một phòng trình diễn dùng cho giảng dạy ở Harvard.' },
  { nam: 1879, tieuDe: 'Wundt: phòng thí nghiệm ở Leipzig', nguon: 'S-NM-03', bai: 2,
    text: 'Wundt lập phòng thí nghiệm ở Leipzig (Đức), thường được kể là phòng thí nghiệm tâm lý học "đầu tiên" vì đó là nơi thường trực, dành cho cả nghiên cứu và đào tạo.',
    luuY: 'Chữ "đầu tiên" là cách kể đơn giản hóa: Weber, Fechner, Helmholtz đã làm thí nghiệm liên quan từ trước, và James đã có phòng trình diễn từ năm 1874.' },
  { nam: 1890, tieuDe: 'James: Các nguyên lý của tâm lý học', nguon: 'S-NM-16', bai: 2,
    text: 'William James xuất bản The Principles of Psychology, tác phẩm đồ sộ thường được nhắc như cột mốc của tâm lý học Hoa Kỳ và gắn với cách nhìn chức năng luận (tâm trí giúp con người làm được gì).' },
  { nam: 1892, tieuDe: 'Thành lập Hội Tâm lý học Hoa Kỳ (APA)', nguon: 'S-NM-04', bai: 2,
    text: 'APA thành lập vào tháng 7 năm 1892. Chủ tịch đầu tiên là G. Stanley Hall, và hội có 31 thành viên ban đầu.' },
  { nam: 1900, tieuDe: 'Freud: Giải mộng', nguon: 'S-NM-16', bai: 3,
    text: 'Sigmund Freud xuất bản Die Traumdeutung (Giải mộng), thường được giáo trình nhắc như mốc quan trọng của phân tâm học, nhấn mạnh quá trình vô thức.' },
  { nam: 1905, tieuDe: 'Calkins: nữ chủ tịch APA đầu tiên', nguon: 'S-NM-05', bai: 2,
    text: 'Mary Whiton Calkins trở thành nữ chủ tịch đầu tiên của APA. Bà học với William James ở Harvard nhưng bị từ chối cấp bằng tiến sĩ vì là phụ nữ.' },
  { nam: 1912, tieuDe: 'Wertheimer: chuyển động biểu kiến', nguon: 'S-NM-16', bai: 3,
    text: 'Max Wertheimer công bố nghiên cứu về chuyển động biểu kiến (ta thấy vật chuyển động dù chỉ có hình tĩnh sáng lên lần lượt), thường được coi là khởi đầu của trường phái Gestalt.' },
  { nam: 1913, tieuDe: 'Watson: tuyên ngôn hành vi chủ nghĩa', nguon: 'S-NM-06', bai: 4,
    text: 'John B. Watson đăng bài "Psychology as the behaviorist views it", thường được coi là tuyên ngôn của hành vi chủ nghĩa: nghiên cứu hành vi quan sát được bằng phương pháp khách quan.' },
  { nam: 1927, tieuDe: 'Pavlov: Conditioned Reflexes (bản tiếng Anh)', nguon: 'S-NM-16', bai: 4,
    text: 'Cuốn Conditioned Reflexes của Ivan Pavlov (bản tiếng Anh) thường được nhắc như mốc của nghiên cứu về phản xạ có điều kiện, tức điều kiện hóa cổ điển.' },
  { nam: 1938, tieuDe: 'Skinner: The Behavior of Organisms', nguon: 'S-NM-16', bai: 4,
    text: 'B. F. Skinner xuất bản The Behavior of Organisms, mốc thường được nhắc của điều kiện hóa thao tác: hành vi chịu ảnh hưởng của hậu quả đi theo nó.' },
  { nam: 1943, tieuDe: 'Maslow: thuyết về động lực con người', nguon: 'S-NM-07', bai: 4,
    text: 'Abraham Maslow công bố bài "A theory of human motivation", nguồn gốc của cái nay gọi là "tháp nhu cầu".',
    luuY: 'Hình tháp do người sau vẽ; bằng chứng cho thứ bậc cứng còn yếu. Hãy xem đó là mô hình lịch sử, không phải quy luật.' },
  { nam: 1951, tieuDe: 'Rogers: Client-Centered Therapy', nguon: 'S-NM-16', bai: 4,
    text: 'Carl Rogers xuất bản Client-Centered Therapy, mốc của hướng nhân văn trong trị liệu: tạo không khí an toàn, lắng nghe và chấp nhận, để người được giúp tự tìm hướng đi.' },
  { nam: 1967, tieuDe: 'Neisser: Cognitive Psychology', nguon: 'S-NM-16', bai: 5,
    text: 'Cuốn Cognitive Psychology của Ulric Neisser thường được coi là mốc của giai đoạn ngành quay lại nghiên cứu các quá trình tinh thần (chú ý, trí nhớ, tư duy) bằng phương pháp khách quan.' },
  { nam: 1977, tieuDe: 'Engel: mô hình sinh học, tâm lý, xã hội', nguon: 'S-NM-09', bai: 5,
    text: 'George Engel đăng bài "The need for a new medical model" trên Science, nguồn gốc quen thuộc của mô hình sinh học, tâm lý, xã hội. Bài viết cho y học; về sau mô hình được mang sang tâm lý học và sức khỏe.' },
  { nam: 2000, tieuDe: 'Tâm lý học tích cực', nguon: 'S-NM-08', bai: 6,
    text: 'Seligman và Csikszentmihalyi giới thiệu tâm lý học tích cực trong số đặc biệt của American Psychologist: nghiên cứu thêm về điểm mạnh, ý nghĩa sống và điều giúp con người "sống tốt".' },
  { nam: 2015, tieuDe: 'Open Science Collaboration: lặp lại 100 nghiên cứu', nguon: 'S-NM-10', bai: 6,
    text: 'Dự án cố lặp lại 100 nghiên cứu tâm lý học và thấy tỉ lệ cho kết quả có ý nghĩa thống kê thấp hơn nhiều so với nghiên cứu gốc (bài không nêu con số cụ thể).' },
];

export interface Goc { key: string; ten: string; text: string; nguon?: string }

/** Ví dụ "Mai" (nhân vật hư cấu) ở bài 5. Năm góc đầu lấy đúng từ bài; hai góc sau chỉ nêu câu hỏi gợi ý. */
export const gocMai: Goc[] = [
  { key: 'sinh-hoc', ten: 'Sinh học', text: 'Mai ngủ bao nhiêu tiếng mỗi đêm? Có đủ ăn uống không? Có điều gì về sức khỏe thể chất cần bác sĩ xem không?' },
  { key: 'hanh-vi', ten: 'Hành vi, học tập', text: 'Điều gì xảy ra mỗi khi Mai thức khuya, trước và sau đó? Ai nhắc, ai trách, và việc đó đã làm hành vi tăng hay giảm?' },
  { key: 'nhan-thuc', ten: 'Nhận thức', text: 'Mai có đang khó tập trung vào bài? Bài vở có vượt quá khả năng hiện tại không? Cách ôn bài của Mai hiện nay có hiệu quả không?' },
  { key: 'van-hoa-xa-hoi', ten: 'Văn hóa, xã hội', text: 'Lịch học thêm, kỳ vọng của gia đình, việc so sánh với bạn bè, mạng xã hội có tác động gì?' },
  { key: 'tien-hoa', ten: 'Tiến hóa', text: 'Góc này hỏi hành vi có thể có chức năng gì với sự sống còn. Với chuyện của Mai, nó khó đưa ra câu trả lời kiểm tra được. Hãy xem nó như nguồn câu hỏi hay, cần đi kèm bằng chứng, chưa phải câu trả lời.', nguon: 'S-NM-01' },
  { key: 'nhan-van', ten: 'Nhân văn', text: 'Mai nghĩ gì về việc học, về điểm số, về bản thân? Mai có thấy mình được lắng nghe không?' },
  { key: 'tam-dong-hoc', ten: 'Tâm động học', text: 'Góc này quan tâm đến cảm xúc, quan hệ và những động cơ ít được nhận ra. Nó chỉ nên là câu hỏi mở. Việc tìm hiểu sâu theo hướng này cần người được đào tạo, và dự án chưa có nguồn về mức bằng chứng nên không khẳng định gì thêm.', nguon: 'S-NM-01' },
];

/** Chuyện bé Na và chuyện ông (bài phổ thông 2). Nội dung rút gọn từ chính bài. */
export const gocNa: Goc[] = [
  { key: 'co-the', ten: 'Cơ thể', text: 'Bé ngủ có đủ không? Có mệt không? Tuổi này cơ thể đang thay đổi nhiều.' },
  { key: 'thoi-quen', ten: 'Thói quen', text: 'Điện thoại hay có thông báo, hình ảnh, tiếng "ting". Mỗi lần cầm lên là có cái mới, nên thói quen có thể khó bỏ. Người lớn cũng vậy.' },
  { key: 'suy-nghi', ten: 'Suy nghĩ', text: 'Bé nghĩ gì khi cầm điện thoại? Có thể bé muốn nghỉ sau giờ học. Có thể bé sợ bị bỏ lại nếu không xem tin nhắn của bạn.' },
  { key: 'gia-dinh', ten: 'Gia đình', text: 'Cả nhà dùng điện thoại thế nào? Bữa cơm có ai xem điện thoại không? Ba mẹ nói chuyện với bé lúc nào, bằng giọng nào?' },
  { key: 'xa-hoi', ten: 'Xã hội', text: 'Bạn bè của bé dùng gì? Trường có yêu cầu học qua mạng không?' },
];
export const gocOng: Goc[] = [
  { key: 'co-the', ten: 'Cơ thể', text: 'Ông ngủ ngon không? Có đang uống thuốc gì mới? Mắt, tai của ông thế nào? Người lớn tuổi có thể có những thay đổi bình thường về trí nhớ khi tuổi cao.', nguon: 'S-ND-12' },
  { key: 'thoi-quen', ten: 'Thói quen', text: 'Chìa khóa của ông thường để ở đâu? Hôm nay có ai dọn nhà và đổi chỗ không?' },
  { key: 'suy-nghi', ten: 'Suy nghĩ', text: 'Khi ông bận nghĩ chuyện khác, ông có để ý lúc đặt chìa khóa không? Ai cũng có lúc đặt đồ vật mà không để ý.' },
  { key: 'gia-dinh', ten: 'Gia đình', text: 'Cả nhà phản ứng thế nào khi ông tìm đồ? Có người nói "ông lại quên rồi" bằng giọng trách không? Ông có thấy mình bị coi là gánh nặng không?' },
  { key: 'xa-hoi', ten: 'Xã hội', text: 'Xã hội hay có định kiến "người già thì hay lú lẫn". Định kiến theo tuổi như vậy có hại.', nguon: 'S-ND-14' },
];

/** Bảy vùng của sơ đồ sinh học, tâm lý, xã hội, ví dụ với Mai (hư cấu). Chỉ là câu hỏi, không khẳng định nguyên nhân. */
export const vungBPS: { key: string; ten: string; ngan: string; text: string }[] = [
  { key: 'sinh', ten: 'Chỉ sinh học', ngan: 'Sinh học', text: 'Cơ thể, não, giấc ngủ, bệnh, thuốc, di truyền. Ví dụ với Mai: Mai ngủ được bao nhiêu tiếng mỗi đêm?' },
  { key: 'tam', ten: 'Chỉ tâm lý', ngan: 'Tâm lý', text: 'Suy nghĩ, cảm xúc, niềm tin, thói quen, cách đối phó. Ví dụ: Mai nghĩ gì về điểm số và về bản thân?' },
  { key: 'xa', ten: 'Chỉ xã hội', ngan: 'Xã hội', text: 'Gia đình, bạn bè, trường học, kinh tế, chuẩn mực. Ví dụ: lịch học thêm và kỳ vọng của gia đình đang như thế nào?' },
  { key: 'sinh-tam', ten: 'Sinh học và tâm lý', ngan: 'Sinh học + tâm lý', text: 'Vùng chồng nhau: câu hỏi hay là giấc ngủ và nỗi lo của Mai có đang liên quan với nhau không? Đây chỉ là câu hỏi để tìm hiểu, chưa phải kết luận.' },
  { key: 'sinh-xa', ten: 'Sinh học và xã hội', ngan: 'Sinh học + xã hội', text: 'Vùng chồng nhau: lịch học và sinh hoạt trong nhà có đang ảnh hưởng đến giờ ngủ của Mai không? Cũng chỉ là câu hỏi.' },
  { key: 'tam-xa', ten: 'Tâm lý và xã hội', ngan: 'Tâm lý + xã hội', text: 'Vùng chồng nhau: Mai hiểu và cảm thấy thế nào về kỳ vọng của gia đình và của bạn bè? Chỉ Mai mới trả lời được.' },
  { key: 'ca-ba', ten: 'Cả ba cùng lúc', ngan: 'Cả ba', text: 'Một hiện tượng thường chịu ảnh hưởng của cả ba nhóm yếu tố cùng lúc. Nhìn như vậy giúp ta tránh giải thích bằng một nguyên nhân, nhưng kết quả là câu hỏi hay hơn, không phải chẩn đoán.' },
];

export interface Tinh { vi: string; ten: string; mo: string }
export const tangMaslow: Tinh[] = [
  { vi: '5', ten: 'Tự thể hiện', mo: 'phát huy hết khả năng của mình' },
  { vi: '4', ten: 'Được tôn trọng', mo: 'được người khác và chính mình coi trọng' },
  { vi: '3', ten: 'Thuộc về', mo: 'gắn bó với một cộng đồng' },
  { vi: '2', ten: 'An toàn', mo: 'cảm thấy yên ổn, được che chở' },
  { vi: '1', ten: 'Cơ bản', mo: 'ăn uống, ngủ nghỉ' },
];

export interface TinhHuong { id: string; cauHoi: string; bo: string; ketQua: string }
/** Tình huống hư cấu cho trò chơi "biết rồi mà" (bài 1). Sự việc nào cũng được thiết kế là đã xảy ra. */
export const tinhHuongDoan: TinhHuong[] = [
  { id: 'bong', cauHoi: 'Chung kết bóng đá phường: đội Áo Xanh gặp đội Áo Đỏ, hai đội ngang tài. Theo bạn, khả năng đội Áo Xanh thắng là bao nhiêu?', bo: 'đội Áo Xanh thắng', ketQua: 'Đội Áo Xanh đã thắng.' },
  { id: 'quan', cauHoi: 'Một quán cà phê mới mở đầu ngõ, khách khá đông ngày đầu. Theo bạn, khả năng quán đóng cửa trong vòng một năm là bao nhiêu?', bo: 'quán đóng cửa trong một năm', ketQua: 'Quán đã đóng cửa sau khoảng tám tháng.' },
  { id: 'hoi', cauHoi: 'Ngày hội làng được tổ chức ngoài trời vào mùa mưa. Theo bạn, khả năng buổi lễ chính phải hoãn vì mưa là bao nhiêu?', bo: 'buổi lễ phải hoãn vì mưa', ketQua: 'Buổi lễ chính đã phải hoãn vì mưa.' },
];
