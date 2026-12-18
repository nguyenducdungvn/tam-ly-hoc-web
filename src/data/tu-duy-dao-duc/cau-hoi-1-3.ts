// Câu tự kiểm tra Học phần 6 (Tư duy phản biện và đạo đức trong tâm lý học), chủ đề 1–3.
// Cùng cấu trúc với src/data/thong-ke/cau-hoi-1-3.ts. kind 'th' = câu tình huống (vận dụng).
// topic là slug bài trong src/content/tu-duy-dao-duc/. Đáp án: chỉ số (0 = A, 1 = B, 2 = C, 3 = D) trong options.
// Kiểm tỉ lệ đáp án đúng là phương án dài nhất: npm run dem-dap-an -- src/data/tu-duy-dao-duc/cau-hoi-1-3.ts
// Nhân vật, tin nhắn, sản phẩm và trắc nghiệm trong câu hỏi đều là hư cấu.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t1 = '01-tu-duy-phan-bien-la-gi';
const t2 = '02-lap-luan-va-nguy-bien';
const t3 = '03-khoa-hoc-va-gia-khoa-hoc';

export const questions: Question[] = [
  // ===== Bài 1: Tư duy phản biện là gì và vì sao khó =====
  {
    id: 'td-1-01', topic: t1, kind: 'kt',
    q: 'Theo định nghĩa làm việc của học phần, tư duy phản biện (critical thinking) là gì?',
    options: [
      'Thói quen phản bác ý kiến của người khác để tìm ra chỗ sai của họ.',
      'Thói quen đánh giá lý lẽ và bằng chứng trước khi tin hay làm theo một điều, kể cả điều mình thích.',
      'Thái độ nghi ngờ thông tin người khác đưa ra cho đến khi tự mình kiểm chứng lại được.',
      'Khả năng ghi nhớ và gọi đúng tên các thiên lệch, ngụy biện thường gặp trong tranh luận.',
    ],
    answer: 1,
    explain: 'B đúng. A biến tư duy phản biện thành việc bắt lỗi người khác. C là nghi ngờ tràn lan, cũng là một cách lười cân nhắc bằng chứng; tư duy phản biện đặt mức tin tương xứng với bằng chứng. D chỉ là biết tên, chưa phải thói quen đánh giá.',
  },
  {
    id: 'td-1-02', topic: t1, kind: 'kt',
    q: 'Câu nào mô tả đúng Hệ 1 (System 1) và Hệ 2 (System 2) theo cách Kahneman trình bày?',
    options: [
      'Hệ 1 nằm ở bán cầu não phải, Hệ 2 nằm ở bán cầu não trái, hai bên trao đổi qua thể chai.',
      'Hệ 1 là phần cảm xúc thường dẫn tới sai lầm, Hệ 2 là phần lý trí cho kết quả đáng tin hơn.',
      'Cách nói mô tả hai kiểu suy nghĩ: nhanh, tự động và chậm, gắng sức.',
      'Người thông minh thường dùng Hệ 2, người kém hơn thường dùng Hệ 1.',
    ],
    answer: 2,
    explain: 'C đúng: Kahneman dùng hai "hệ" như cách nói mô tả, không phải hai vùng não [[S-TD-17]], nên A sai. B sai vì Hệ 1 phần lớn thời gian làm rất tốt, và Hệ 2 cũng có thể sai. D sai vì ai cũng dùng cả hai.',
  },
  {
    id: 'td-1-03', topic: t1, kind: 'kt',
    q: 'Theo tổng quan của Kunda (1990), suy luận có động cơ (motivated reasoning) là gì?',
    options: [
      'Mong muốn một kết luận ảnh hưởng cách ta tìm và cân nhắc bằng chứng.',
      'Việc người ta cố ý nói sai sự thật để thuyết phục người khác làm điều mình muốn.',
      'Việc suy nghĩ sắc bén hơn khi có động lực cao, ví dụ trong tuần trước kỳ thi.',
      'Xu hướng tin lời người có uy tín hơn lời người bình thường.',
    ],
    answer: 0,
    explain: 'A đúng [[S-TD-02]]. B sai: suy luận có động cơ thường không cố ý, từ bên trong nó trông như suy nghĩ cẩn thận. C nhầm "động cơ" với động lực học tập. D gần với dựa dẫm thẩm quyền ở bài 2.',
  },
  {
    id: 'td-1-04', topic: t1, kind: 'kt',
    q: 'Nghiên cứu của Pronin và cộng sự (2002) về điểm mù thiên lệch (bias blind spot) cho thấy điều gì?',
    options: [
      'Người có học vấn cao ít bị thiên lệch hơn nhiều so với người học vấn thấp.',
      'Người ta thấy người khác bị thiên lệch chi phối nhiều hơn chính bản thân mình.',
      'Ai được học tên các thiên lệch thì thường tránh được chúng trong đời sống.',
      'Thiên lệch xuất hiện chủ yếu khi người ta mệt mỏi hoặc vội vàng.',
    ],
    answer: 1,
    explain: 'B đúng [[S-TD-01]]. A và C không phải kết quả của nghiên cứu, và trái với ý của bài: biết về thiên lệch không tự động làm ta miễn nhiễm. D cũng không phải kết quả của nghiên cứu này.',
  },
  {
    id: 'td-1-05', topic: t1, kind: 'th',
    q: 'Chị Thu (hư cấu) rất hào hứng với một khóa học làm bánh online. Khi chồng hỏi "khóa này dạy có tốt không", chị tìm và đọc toàn bài khen, còn bài chê thì chị cho là "chắc đối thủ viết". Hiện tượng nào thể hiện rõ nhất?',
    options: [
      'Hiệu ứng Barnum: chị thấy lời quảng cáo chung chung về khóa học đúng với nhu cầu của mình.',
      'Khiêm tốn trí tuệ: chị biết mình chưa giỏi làm bánh nên tin lời người đi trước.',
      'Lối tắt neo: chị bị giá khóa học nêu đầu tiên kéo phán đoán về phía nó.',
      'Suy luận có động cơ: chị muốn khóa học tốt nên soi lời chê kỹ hơn lời khen.',
    ],
    answer: 3,
    explain: 'D đúng: mong muốn kết luận ("khóa học tốt") ảnh hưởng đến cách chị tìm và đánh giá thông tin [[S-TD-02]]. A là việc thấy một mô tả tính cách chung chung đúng với mình; ở đây chị đang chọn lọc thông tin. B hiểu sai khiêm tốn trí tuệ: đó là sẵn lòng xem mình có thể sai, điều chị đang chưa làm. C không có chi tiết nào cho thấy giá khóa học neo phán đoán của chị.',
  },
  {
    id: 'td-1-06', topic: t1, kind: 'th',
    q: 'Sau khi học bài về thiên lệch, anh P. (hư cấu) bắt đầu nói với bố mẹ "bố đang thiên lệch xác nhận đấy" mỗi lần hai bên khác ý. Theo bài, cách nhìn nào phù hợp hơn?',
    options: [
      'Nên nói thường xuyên hơn để bố mẹ quen dần với các thuật ngữ và tự sửa cách nghĩ.',
      'Nên in bài học ra cho bố mẹ đọc để hai bên cùng dùng một bộ khái niệm khi tranh luận.',
      'Anh P. nên xét mình trước và hỏi về nội dung thay vì gán tên lỗi.',
      'Nên tránh nói chuyện với bố mẹ về những chủ đề hai bên dễ bất đồng.',
    ],
    answer: 2,
    explain: 'C đúng: anh P. có thể đang có điểm mù thiên lệch, vì ta dễ thấy thiên lệch ở người khác hơn ở mình [[S-TD-01]]; gán tên lỗi cho người thân thường làm họ phòng thủ. A và B vẫn dùng kiến thức để chấm lỗi người thân, dễ làm căng thẳng hơn. D né tránh, trong khi có thể bàn về nội dung một cách tôn trọng.',
  },
  {
    id: 'td-1-07', topic: t1, kind: 'th',
    q: 'Anh Hưng (hư cấu) đi chợ, người bán hô giá chiếc nồi 800 nghìn. Anh trả 500 nghìn và thấy mình mặc cả giỏi. Về nhà mới biết chỗ khác bán 350 nghìn. Lối tắt nào có thể đã tác động?',
    options: [
      'Neo: giá người bán hô đầu tiên kéo cả cuộc trả giá về phía nó.',
      'Điểm mù thiên lệch: người bán thấy anh thiên lệch hơn mình.',
      'Khiêm tốn trí tuệ: anh Hưng sẵn sàng nghĩ mình có thể sai.',
      'Dựa vào số đông: chợ có nhiều người mua nên anh tin giá ấy.',
    ],
    answer: 0,
    explain: 'A đúng: Tversky và Kahneman mô tả việc con số nêu ra đầu tiên "neo" phán đoán, và người ta điều chỉnh chưa đủ xa khỏi nó [[S-UD-03]]. B và C không liên quan đến cách anh trả giá. D không có trong tình huống.',
  },

  // ===== Bài 2: Lập luận và ngụy biện =====
  {
    id: 'td-2-01', topic: t2, kind: 'kt',
    q: 'Trong logic, một lập luận chặt (valid argument) có đặc điểm gì?',
    options: [
      'Các tiền đề và kết luận của nó đều đúng trên thực tế.',
      'Nó được nhiều người có chuyên môn trong lĩnh vực ấy đồng ý.',
      'Cấu trúc của nó bảo đảm: nếu các tiền đề đúng thì kết luận buộc phải đúng.',
      'Nó dựa trên nhiều ví dụ thực tế, đa dạng và đại diện.',
    ],
    answer: 2,
    explain: 'C đúng: "chặt" chỉ nói về cấu trúc. A là lập luận đáng tin (vừa chặt vừa có tiền đề đúng). B nói về sự đồng tình của người khác, không nói về cấu trúc lập luận. D mô tả quy nạp, được đánh giá là mạnh hay yếu chứ không chặt.',
  },
  {
    id: 'td-2-02', topic: t2, kind: 'kt',
    q: '"Hồi nhỏ anh không học thêm mà vẫn đỗ đại học, nên con cũng không cần học thêm." Giả định ngầm (unstated assumption) của câu này là gì?',
    options: [
      'Học thêm thường làm trẻ mệt mỏi và mất hứng thú học.',
      'Điều đúng với bố ngày xưa cũng đúng với con bây giờ.',
      'Người bố ngày xưa đã đỗ đại học dù không đi học thêm.',
      'Con không thích học thêm buổi tối.',
    ],
    answer: 1,
    explain: 'B đúng: lập luận chỉ đứng được nếu điều đúng với bố thì cũng đúng với con, tức hoàn cảnh và năng lực tương tự; câu nói không nêu điều này ra. C là tiền đề đã nói ra, không phải giả định ngầm. A và D không được câu này cần đến.',
  },
  {
    id: 'td-2-03', topic: t2, kind: 'kt',
    q: 'Phát hiện một lập luận chứa ngụy biện cho phép ta kết luận điều gì?',
    options: [
      'Kết luận của lập luận ấy là sai, nên có thể bác bỏ nó.',
      'Người đưa ra lập luận đang cố ý lừa dối người nghe.',
      'Lý lẽ ấy chưa đủ; kết luận vẫn có thể đúng.',
      'Nên dừng cuộc trò chuyện vì không bàn tiếp được nữa.',
    ],
    answer: 2,
    explain: 'C đúng: lý lẽ ấy chưa đủ để tin, nhưng kết luận vẫn có thể đúng vì lý do khác. A là một lỗi lập luận khác: lý lẽ dở không làm kết luận thành sai. B gán ý đồ khi không có căn cứ; nhiều người mắc ngụy biện mà không biết. D không cần thiết; có thể tìm lý lẽ tốt hơn.',
  },
  {
    id: 'td-2-04', topic: t2, kind: 'th',
    q: 'Chị Khánh (hư cấu) nói với chồng: "Mình nên đặt giờ cho con dùng máy tính bảng." Chồng đáp: "Vậy em muốn con lạc hậu, không biết công nghệ gì như người tối cổ à?" Câu đáp là ngụy biện nào?',
    options: [
      'Công kích cá nhân: chồng chê Khánh là người lạc hậu, không hiểu công nghệ.',
      'Khái quát vội: chồng suy từ một lần con dùng máy ra cả thói quen của con.',
      'Sau đó nên do đó: chồng cho rằng đặt giờ xong thì con sẽ lạc hậu.',
      'Người rơm: biến ý "đặt giờ" thành "không cho con dùng" rồi phản đối.',
    ],
    answer: 3,
    explain: 'D đúng: ý của Khánh là đặt giờ, chồng bóp méo thành một phiên bản cực đoan để bác bỏ. A sai: chồng không chê Khánh mà chê một ý Khánh không hề nói. B và C không mô tả lỗi của câu này: không có suy luận từ ít trường hợp, cũng không có quan sát "A rồi B".',
  },
  {
    id: 'td-2-05', topic: t2, kind: 'th',
    q: 'Một bài đăng (hư cấu): "Từ khi khu phố lắp đèn đường mới, tỉ lệ trẻ con bị cảm cúm tăng lên. Đèn mới gây bệnh!" Đây chủ yếu là ngụy biện gì?',
    options: [
      'Sau đó nên do đó: cúm tăng sau khi lắp đèn nên cho là đèn gây ra.',
      'Lựa chọn sai: bài ép người đọc chọn giữa đèn tốt và đèn xấu.',
      'Dốc trượt: bài cho rằng lắp đèn sẽ kéo theo một chuỗi tai họa.',
      'Dựa dẫm thẩm quyền: bài dựa vào lời một người có danh tiếng.',
    ],
    answer: 0,
    explain: 'A đúng: chỉ vì cúm tăng sau khi lắp đèn không có nghĩa đèn gây bệnh; có thể do mùa, thời tiết, dịch đang lưu hành. B, C, D không có trong bài đăng: không có hai phương án bị ép chọn, không có chuỗi hậu quả, không dẫn lời ai.',
  },
  {
    id: 'td-2-06', topic: t2, kind: 'th',
    q: 'Ai đó nói về một loại vòng tay năng lượng (hư cấu): "Không ai chứng minh được là chiếc vòng này không mang lại may mắn, vậy là nó có tác dụng." Lỗi chính của câu này là gì?',
    options: [
      'Công kích cá nhân: câu nói chê bai những người không tin chiếc vòng.',
      'Đẩy gánh nặng chứng minh sang người nghi ngờ thay vì người khẳng định.',
      'Khái quát vội: câu nói suy từ vài người gặp may ra cả số đông.',
      'Người rơm: câu nói bóp méo ý của người nghi ngờ.',
    ],
    answer: 1,
    explain: 'B đúng: người khẳng định "có tác dụng" là người phải đưa bằng chứng; chưa ai chứng minh điều gì sai không làm nó thành đúng. Câu ấy cũng khó bị bác bỏ. A, C, D không có trong câu: không ai bị chê, không có ví dụ nào được khái quát, không có ý nào bị bóp méo.',
  },
  {
    id: 'td-2-07', topic: t2, kind: 'kt',
    q: 'Vì sao bằng chứng giai thoại (anecdotal evidence) chưa đủ để kết luận một điều xảy ra thường hay do đâu?',
    options: [
      'Vì người kể chuyện thường nói dối hoặc thêm thắt để câu chuyện hấp dẫn hơn.',
      'Vì giai thoại thường là chuyện xảy ra đã lâu, nên chi tiết dễ bị nhớ nhầm.',
      'Vì giai thoại không có nhóm so sánh và thường được chọn lọc theo điều người kể đã tin.',
      'Vì giai thoại không được đăng trên tạp chí khoa học.',
    ],
    answer: 2,
    explain: 'C đúng: một câu chuyện không cho biết bao nhiêu trường hợp khác đã khác đi, và ta hay kể lại chuyện hợp với điều mình nghĩ. A sai: chuyện kể thường là thật và có giá trị gợi ý. B có thể xảy ra nhưng không phải lý do chính; một chuyện mới hôm qua cũng vẫn là giai thoại. D không phải lý do: điều quan trọng là có so sánh hay không, không phải in ở đâu.',
  },

  // ===== Bài 3: Khoa học và giả khoa học về tâm lý =====
  {
    id: 'td-3-01', topic: t3, kind: 'kt',
    q: 'Trong buổi trình diễn của Forer (1949), điều gì đã xảy ra?',
    options: [
      'Sinh viên nhận các bản mô tả khác nhau, và phần lớn nhận ra đúng bản của mình.',
      'Sinh viên được đo phản ứng cơ thể bằng máy, và kết quả dự đoán đúng tính cách của họ.',
      'Sinh viên nhận ra ngay bản mô tả là chung chung và chấm điểm đúng ở mức rất thấp.',
      'Ai cũng nhận cùng một đoạn mô tả chung, và nhiều người chấm là rất đúng.',
    ],
    answer: 3,
    explain: 'D đúng [[S-TD-03]]: đó là hiện tượng về sau gọi là hiệu ứng Barnum. A là điều ngược lại. B nhầm với máy đo nói dối. C trái với kết quả: nhiều sinh viên chấm bản mô tả là rất đúng với mình.',
  },
  {
    id: 'td-3-02', topic: t3, kind: 'kt',
    q: 'Tổng quan của Pashler và cộng sự (2008) kết luận gì về phong cách học (learning styles)?',
    options: [
      'Người học không có sở thích về cách học, ai cũng học giống ai.',
      'Thiếu bằng chứng rằng dạy theo phong cách học giúp học tốt hơn.',
      'Dạy theo phong cách học có hiệu quả với trẻ nhỏ nhưng không với người lớn.',
      'Học sinh kiểu "thị giác" nhìn chung học tốt hơn học sinh kiểu "thính giác" ở các môn.',
    ],
    answer: 1,
    explain: 'B đúng [[S-NM-14]]. A sai: việc thích một cách học là có thật; điều thiếu bằng chứng là xếp nhóm rồi dạy riêng. C và D không phải kết luận của tổng quan.',
  },
  {
    id: 'td-3-03', topic: t3, kind: 'kt',
    q: 'Theo bài viết của Pittenger (2005), vì sao cần thận trọng khi dùng MBTI để tuyển chọn hay xếp việc?',
    options: [
      'Vì bảng hỏi quá dài, người làm dễ mệt và trả lời qua loa ở phần cuối.',
      'Vì MBTI được viết bằng tiếng Anh nên dịch sang tiếng khác bị sai nghĩa.',
      'Vì nó xếp người vào hẳn một kiểu dù đa số nằm ở giữa, và làm lại có thể ra kiểu khác.',
      'Vì MBTI đo trí thông minh và năng khiếu chứ không đo tính cách.',
    ],
    answer: 2,
    explain: 'C đúng [[S-TD-05]]: chia kiểu làm mất thông tin và độ tin cậy lặp lại là hai điểm chính. A, B, D không phải lý do được nêu trong bài; D còn sai về bản chất, vì MBTI là bảng hỏi về tính cách.',
  },
  {
    id: 'td-3-04', topic: t3, kind: 'kt',
    q: 'Vì sao máy đo nói dối (polygraph) bị đánh giá là có cơ sở khoa học yếu?',
    options: [
      'Vì nhịp tim, mồ hôi là dấu hiệu căng thẳng chung, không riêng nói dối.',
      'Vì máy thời trước còn thô sơ; loại máy hiện đại ngày nay đã khắc phục được.',
      'Vì kết quả phụ thuộc ngôn ngữ, nên chưa dùng được với người không nói tiếng Anh.',
      'Vì người nói thật thường quá bình tĩnh nên máy không ghi được gì.',
    ],
    answer: 0,
    explain: 'A đúng: người trung thực mà sợ hãi có thể phản ứng mạnh, người nói dối bình tĩnh có thể phản ứng ít; báo cáo năm 2003 kết luận cơ sở khoa học yếu [[S-TD-11]]. B sai: vấn đề nằm ở cái được đo, không ở độ hiện đại của máy. C không phải vấn đề được nêu. D sai: người nói thật cũng có thể lo lắng.',
  },
  {
    id: 'td-3-05', topic: t3, kind: 'th',
    q: 'Quảng cáo khóa học (hư cấu) viết: "Kích hoạt sóng não tần số vàng, tái lập trình tiềm thức trong 3 buổi. Ai chưa thấy hiệu quả là do chưa đủ niềm tin." Có những dấu hiệu giả khoa học nào?',
    options: [
      'Hứa hẹn quá lớn, còn từ ngữ thì đúng chuẩn khoa học.',
      'Mượn từ khoa học, hứa quá lớn, khó bị bác bỏ.',
      'Không có dấu hiệu nào, vì có nhắc đến sóng não và tiềm thức là các khái niệm khoa học.',
      'Dựa vào số đông và lời chứng của học viên cũ.',
    ],
    answer: 1,
    explain: 'B đúng: "sóng não", "tái lập trình tiềm thức" là mượn từ ngữ khoa học; "3 buổi" là hứa hẹn lớn; "chưa đủ niềm tin" khiến mọi thất bại đều được giải thích, nên khó bị bác bỏ [[S-TD-19]] [[S-PP-23]]. A sai vì từ ngữ ở đây được mượn, không theo đúng nghĩa khoa học. C nhầm từ ngữ với cách làm khoa học. D không có trong quảng cáo.',
  },
  {
    id: 'td-3-06', topic: t3, kind: 'th',
    q: 'Bà của Liên (hư cấu) thích đọc tử vi mỗi sáng để vui. Theo bài, cách nhìn nào phù hợp nhất?',
    options: [
      'Nên giải thích cho bà về hiệu ứng Barnum và đề nghị bà thôi đọc mỗi sáng.',
      'Nên dùng tử vi để quyết định việc lớn trong nhà vì bà tin và vì đó là truyền thống.',
      'Đọc cho vui là chuyện riêng của bà; điều nên tránh là dùng để quyết chuyện lớn.',
      'Nên nói với bà rằng tử vi không có cơ sở.',
    ],
    answer: 2,
    explain: 'C đúng: bài tôn trọng người thích xem cho vui; ranh giới nằm ở việc dùng để làm gì. A và D biến một thú vui vô hại thành cuộc tranh luận, trái tinh thần tôn trọng của bài và hiếm khi giúp ai. B đặt quá nhiều niềm tin vào thứ chưa cho thấy dự đoán được gì.',
  },
  {
    id: 'td-3-07', topic: t3, kind: 'th',
    q: 'Công ty của chị Liên (hư cấu) định dùng một bài trắc nghiệm màu sắc để xếp việc cho nhân viên. Câu hỏi nào nên hỏi đầu tiên?',
    options: [
      'Bài trắc nghiệm có giao diện đẹp và dễ dùng trên điện thoại không?',
      'Bao nhiêu công ty lớn khác đã mua và hài lòng với bài trắc nghiệm này?',
      'Giám đốc và trưởng phòng nhân sự có thích nó không?',
      'Nó đã được kiểm tra độ tin cậy và độ hiệu lực chưa?',
    ],
    answer: 3,
    explain: 'D đúng: trước khi dùng để quyết định về người, cần biết làm lại có ra kết quả giống không (độ tin cậy) và nó có đo đúng và dự đoán được điều cần dự đoán không (độ hiệu lực). B là dựa vào số đông, C là dựa dẫm thẩm quyền, A không liên quan.',
  },
];
