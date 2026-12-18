// Thuật ngữ Anh–Việt của Học phần 3, chủ đề 4–6 (các thuật ngữ in đậm kèm tiếng Anh trong bài).
// bai là slug bài trong src/content/sinh-hoc/. Kiểu khai báo cục bộ; src/data/thuat-ngu.ts gộp danh sách này vào bảng thuật ngữ chung.
export interface TermSH {
  vi: string;
  en: string;
  def: string;
  course: 'sinh-hoc';
  bai: string;
}

const b4 = '04-noi-tiet-va-phan-ung-cang-thang';
const b5 = '05-giac-ngu-va-nhip-sinh-hoc';
const b6 = '06-hoat-dong-than-kinh-cap-cao';
const k = 'sinh-hoc' as const;

export const terms: TermSH[] = [
  // Bài 4
  { vi: 'hệ nội tiết', en: 'endocrine system', def: 'Hệ các tuyến tiết hormone vào máu; truyền tin chậm hơn hệ thần kinh nhưng lan rộng, kéo dài hơn.', course: k, bai: b4 },
  { vi: 'hormone', en: 'hormone', def: 'Chất do tuyến nội tiết tiết vào máu, tác động lên những tế bào có ổ nhận phù hợp.', course: k, bai: b4 },
  { vi: 'thần kinh – nội tiết', en: 'neuroendocrine', def: 'Cách gọi sự phối hợp giữa hệ thần kinh và hệ nội tiết.', course: k, bai: b4 },
  { vi: 'vùng dưới đồi', en: 'hypothalamus', def: 'Vùng nhỏ sâu trong não, cầu nối giữa hệ thần kinh và hệ nội tiết; khởi động trục HPA.', course: k, bai: b4 },
  { vi: 'tuyến yên', en: 'pituitary gland', def: 'Tuyến nhỏ dưới não, nhận lệnh từ vùng dưới đồi và điều khiển nhiều tuyến khác; trong trục HPA tiết ACTH.', course: k, bai: b4 },
  { vi: 'tuyến thượng thận', en: 'adrenal glands', def: 'Hai tuyến trên hai quả thận; phần lõi tiết adrenaline, noradrenaline, phần vỏ tiết cortisol.', course: k, bai: b4 },
  { vi: 'hệ thần kinh giao cảm', en: 'sympathetic nervous system', def: 'Nhánh của hệ thần kinh tự chủ, huy động cơ thể nhanh khi gặp đe dọa (đường nhanh của phản ứng căng thẳng).', course: k, bai: b4 },
  { vi: 'adrenaline', en: 'epinephrine', def: 'Hormone do tủy thượng thận tiết khi căng thẳng; làm tim đập nhanh, tăng đường huyết trong vài giây.', course: k, bai: b4 },
  { vi: 'noradrenaline', en: 'norepinephrine', def: 'Chất vừa là hormone của tủy thượng thận vừa là chất dẫn truyền thần kinh, tham gia đường nhanh của phản ứng căng thẳng.', course: k, bai: b4 },
  { vi: 'trục dưới đồi – tuyến yên – tuyến thượng thận', en: 'hypothalamic–pituitary–adrenal axis', def: 'Viết tắt HPA. Chuỗi vùng dưới đồi (CRH) → tuyến yên (ACTH) → vỏ thượng thận (cortisol); đường chậm hơn của phản ứng căng thẳng.', course: k, bai: b4 },
  { vi: 'cortisol', en: 'cortisol', def: 'Hormone do vỏ thượng thận tiết, giúp huy động năng lượng, điều chỉnh miễn dịch; có nhịp trong ngày, cần cho cơ thể.', course: k, bai: b4 },
  { vi: 'phản hồi âm', en: 'negative feedback', def: 'Cơ chế sản phẩm cuối báo ngược để giảm tiết; trong trục HPA, cortisol cao làm vùng dưới đồi và tuyến yên giảm tiết.', course: k, bai: b4 },
  { vi: 'chiến hay chạy', en: 'fight-or-flight', def: 'Phản ứng cơ thể chuẩn bị đánh trả hoặc bỏ chạy trước mối nguy, do Cannon mô tả.', course: k, bai: b4 },
  { vi: 'hội chứng thích nghi chung', en: 'general adaptation syndrome', def: 'Mô tả của Selye (1936, trên chuột) về phản ứng chung với nhiều tác nhân gây hại, qua ba giai đoạn.', course: k, bai: b4 },
  { vi: 'giai đoạn báo động', en: 'alarm reaction', def: 'Giai đoạn đầu trong mô hình Selye: phản ứng mạnh ngay sau khi gặp tác nhân.', course: k, bai: b4 },
  { vi: 'giai đoạn kháng cự', en: 'resistance', def: 'Giai đoạn hai trong mô hình Selye: cơ thể dường như thích nghi khi tác nhân kéo dài.', course: k, bai: b4 },
  { vi: 'giai đoạn kiệt sức', en: 'exhaustion', def: 'Giai đoạn ba trong mô hình Selye: khả năng thích nghi mất đi nếu tác nhân tiếp diễn quá lâu.', course: k, bai: b4 },
  { vi: 'chăm sóc và kết bạn', en: 'tend-and-befriend', def: 'Đề xuất của Taylor và cộng sự: phản ứng căng thẳng bằng cách che chở người phụ thuộc và tìm đến người khác.', course: k, bai: b4 },
  { vi: 'mối đe dọa bị đánh giá về mặt xã hội', en: 'social-evaluative threat', def: 'Tình huống người khác quan sát, có thể đánh giá mình; cùng với không kiểm soát được làm cortisol tăng nhiều nhất trong phòng thí nghiệm.', course: k, bai: b4 },
  { vi: 'không kiểm soát được', en: 'uncontrollability', def: 'Tình huống kết quả không do nỗ lực của mình quyết định.', course: k, bai: b4 },
  { vi: 'allostasis', en: 'allostasis', def: '"Giữ ổn định bằng cách thay đổi": cơ thể liên tục điều chỉnh để đáp ứng hoàn cảnh (McEwen).', course: k, bai: b4 },
  { vi: 'tải allostatic', en: 'allostatic load', def: 'Sự hao mòn khi phản ứng căng thẳng bật lặp lại, kéo dài hoặc không tắt được.', course: k, bai: b4 },

  // Bài 5
  { vi: 'mô hình hai quá trình', en: 'two-process model', def: 'Cách mô tả giấc ngủ do áp lực ngủ và đồng hồ sinh học cùng điều khiển.', course: k, bai: b5 },
  { vi: 'áp lực ngủ', en: 'sleep pressure', def: 'Còn gọi là quá trình cân bằng nội môi (homeostatic process). Nhu cầu ngủ tích lại khi thức và giảm khi ngủ.', course: k, bai: b5 },
  { vi: 'đồng hồ sinh học', en: 'biological clock', def: 'Cơ chế bên trong tạo nhịp khoảng 24 giờ, được ánh sáng chỉnh giờ mỗi ngày.', course: k, bai: b5 },
  { vi: 'nhịp ngày đêm', en: 'circadian rhythm', def: 'Nhịp sinh học chu kỳ khoảng 24 giờ của tỉnh táo, buồn ngủ, hormone.', course: k, bai: b5 },
  { vi: 'melatonin', en: 'melatonin', def: 'Hormone tiết nhiều khi trời tối, báo hiệu đêm; thời điểm tăng buổi tối dùng để theo dõi nhịp sinh học.', course: k, bai: b5 },
  { vi: 'giấc ngủ không chuyển động mắt nhanh', en: 'non-rapid eye movement sleep', def: 'Viết tắt NREM. Loại giấc ngủ gồm các giai đoạn từ nông đến sâu.', course: k, bai: b5 },
  { vi: 'giấc ngủ sóng chậm', en: 'slow-wave sleep', def: 'Giai đoạn NREM sâu nhất, sóng điện não chậm và lớn; nhiều ở nửa đầu đêm.', course: k, bai: b5 },
  { vi: 'giấc ngủ chuyển động mắt nhanh', en: 'rapid eye movement sleep', def: 'Viết tắt REM. Giai đoạn mắt đảo nhanh, điện não gần giống lúc thức, cơ thả lỏng, hay có mơ sống động; nhiều ở nửa sau đêm.', course: k, bai: b5 },
  { vi: 'chu kỳ ngủ', en: 'sleep cycle', def: 'Một vòng NREM rồi REM, khoảng 90 phút ở người lớn; một đêm có nhiều chu kỳ.', course: k, bai: b5 },
  { vi: 'cơn bão hoàn hảo', en: 'perfect storm', def: 'Cách Carskadon gọi sự cộng dồn yếu tố sinh học và xã hội làm tuổi teen ngủ muộn, thiếu ngủ.', course: k, bai: b5 },
  { vi: 'nhịp sinh học dịch muộn', en: 'circadian phase delay', def: 'Đồng hồ sinh học "lùi giờ" ở tuổi teen, làm thời điểm sẵn sàng ngủ đến muộn hơn.', course: k, bai: b5 },
  { vi: 'củng cố trí nhớ', en: 'memory consolidation', def: 'Quá trình ký ức mới được ổn định, sắp xếp lại; giấc ngủ góp phần vào quá trình này.', course: k, bai: b5 },
  { vi: 'hệ glymphatic', en: 'glymphatic system', def: 'Hệ dọn chất thải khỏi não qua dịch não tủy, mạnh hơn khi ngủ; kết quả trên chuột, ở người còn đang nghiên cứu.', course: k, bai: b5 },

  // Bài 6
  { vi: 'phản xạ', en: 'reflex', def: 'Phản ứng của cơ thể trước kích thích, thông qua hệ thần kinh.', course: k, bai: b6 },
  { vi: 'hoạt động thần kinh cấp cao', en: 'higher nervous activity', def: 'Cách gọi của trường phái Pavlov cho hoạt động của vỏ não giúp thích nghi linh hoạt với môi trường, gồm phản xạ có điều kiện.', course: k, bai: b6 },
  { vi: 'hoạt động thần kinh cấp thấp', en: 'lower nervous activity', def: 'Các phản xạ bẩm sinh do phần thấp hơn của hệ thần kinh đảm nhận.', course: k, bai: b6 },
  { vi: 'phản xạ không điều kiện', en: 'unconditioned reflex', def: 'Phản xạ bẩm sinh, có ở mọi cá thể trong loài, không cần học.', course: k, bai: b6 },
  { vi: 'phản xạ có điều kiện', en: 'conditioned reflex', def: 'Phản xạ hình thành trong đời sống cá thể khi một kích thích báo trước kích thích không điều kiện; có thể mất đi.', course: k, bai: b6 },
  { vi: 'hưng phấn', en: 'excitation', def: 'Quá trình thần kinh làm xuất hiện hoặc tăng cường phản ứng.', course: k, bai: b6 },
  { vi: 'ức chế', en: 'inhibition', def: 'Quá trình thần kinh làm giảm hoặc kìm hãm phản ứng; theo Pavlov là quá trình chủ động.', course: k, bai: b6 },
  { vi: 'ức chế ngoài', en: 'external inhibition', def: 'Ức chế không điều kiện: kích thích lạ, mạnh làm gián đoạn phản xạ đang diễn ra.', course: k, bai: b6 },
  { vi: 'ức chế trong', en: 'internal inhibition', def: 'Ức chế có điều kiện, hình thành khi kích thích có điều kiện không còn được củng cố.', course: k, bai: b6 },
  { vi: 'ức chế dập tắt', en: 'extinctive inhibition', def: 'Dạng ức chế trong làm phản xạ có điều kiện yếu dần khi không được củng cố.', course: k, bai: b6 },
  { vi: 'ức chế phân biệt', en: 'differential inhibition', def: 'Dạng ức chế trong giúp chỉ phản ứng với kích thích được củng cố, không với kích thích giống nó.', course: k, bai: b6 },
  { vi: 'dập tắt', en: 'extinction', def: 'Phản xạ có điều kiện yếu dần khi kích thích có điều kiện không còn đi kèm kích thích không điều kiện.', course: k, bai: b6 },
  { vi: 'tự phục hồi', en: 'spontaneous recovery', def: 'Phản xạ đã dập tắt xuất hiện lại một phần sau thời gian nghỉ.', course: k, bai: b6 },
  { vi: 'khái quát', en: 'generalization', def: 'Kích thích giống kích thích có điều kiện ban đầu cũng gây ra phản ứng.', course: k, bai: b6 },
  { vi: 'phân biệt', en: 'discrimination', def: 'Pavlov gọi là differentiation. Chỉ phản ứng với kích thích gốc, không phản ứng với kích thích giống nó.', course: k, bai: b6 },
  { vi: 'loạn thần kinh thực nghiệm', en: 'experimental neurosis', def: 'Rối loạn hành vi ở chó thí nghiệm khi phải phân biệt quá khó; kết quả trên động vật.', course: k, bai: b6 },
  { vi: 'hệ thống tín hiệu thứ nhất', en: 'first signal system', def: 'Kích thích trực tiếp từ sự vật làm tín hiệu; có ở người và động vật (theo giáo trình tiếng Việt).', course: k, bai: b6 },
  { vi: 'hệ thống tín hiệu thứ hai', en: 'second signal system', def: 'Lời nói, chữ viết làm tín hiệu ("tín hiệu của tín hiệu"); đặc trưng ở người (theo giáo trình tiếng Việt).', course: k, bai: b6 },
  { vi: 'cường độ', en: 'strength', def: 'Thuộc tính thần kinh: chịu được kích thích mạnh, kéo dài đến đâu.', course: k, bai: b6 },
  { vi: 'tính cân bằng', en: 'balance', def: 'Thuộc tính thần kinh: hưng phấn và ức chế tương đương nhau hay không.', course: k, bai: b6 },
  { vi: 'tính linh hoạt', en: 'mobility', def: 'Thuộc tính thần kinh: chuyển giữa hưng phấn và ức chế nhanh hay chậm.', course: k, bai: b6 },
  { vi: 'kiểu hoạt động thần kinh', en: 'types of higher nervous activity', def: 'Cách chia của Pavlov theo cường độ, cân bằng, linh hoạt; nay ít dùng trong nghiên cứu quốc tế, không dùng để xếp loại người.', course: k, bai: b6 },
  { vi: 'khí chất', en: 'temperament', def: 'Đặc điểm về nhịp độ, cường độ phản ứng của một người; giáo trình tiếng Việt nêu bốn loại hăng hái, bình thản, nóng nảy, ưu tư.', course: k, bai: b6 },
  { vi: 'động hình', en: 'dynamic stereotype', def: 'Hệ thống phản xạ có điều kiện nối tiếp theo trình tự ổn định; cơ sở sinh lý của thói quen theo giáo trình tiếng Việt.', course: k, bai: b6 },
];
