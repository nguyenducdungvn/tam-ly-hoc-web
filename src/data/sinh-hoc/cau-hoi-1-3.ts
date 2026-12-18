// Câu tự kiểm tra Học phần 3 (Tâm lý học sinh học), chủ đề 1–3.
// Cùng cấu trúc với src/data/phat-trien/cau-hoi-1-3.ts. kind 'th' = câu tình huống (vận dụng).
// topic là slug bài trong src/content/sinh-hoc/. Đáp án: chỉ số (0 = A) trong options.
// Kiểm tỉ lệ đáp án đúng là phương án dài nhất: npm run dem-dap-an -- src/data/sinh-hoc/cau-hoi-1-3.ts
// Nhân vật trong câu tình huống đều là hư cấu.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t1 = '01-no-ron-va-tin-hieu-than-kinh';
const t2 = '02-he-than-kinh-va-cac-vung-nao';
const t3 = '03-nghien-cuu-nao-tinh-deo-gen-va-moi-truong';

export const questions: Question[] = [
  // ===== Bài 1: Nơ-ron và tín hiệu thần kinh =====
  {
    id: 'sh-1-1', topic: t1, kind: 'kt',
    q: 'Theo nghiên cứu đếm tế bào năm 2009 của Azevedo và cộng sự, nhận định nào về não người trưởng thành là phù hợp?',
    options: [
      'Có khoảng 100 tỉ nơ-ron và số tế bào đệm gấp khoảng mười lần số nơ-ron.',
      'Có khoảng 86 tỉ nơ-ron; số tế bào không phải nơ-ron xấp xỉ số nơ-ron.',
      'Tế bào đệm chiếm phần lớn não nên nơ-ron đóng vai trò thứ yếu trong việc truyền tín hiệu.',
      'Số nơ-ron ở mỗi người gần như bằng nhau nên con số 86 tỉ áp dụng chính xác cho từng người.',
    ],
    answer: 1,
    explain: 'Nghiên cứu ước tính trung bình khoảng 86 tỉ nơ-ron và số tế bào không phải nơ-ron xấp xỉ số nơ-ron, sửa lại con số "gấp mười lần" vẫn được chép lại [[S-SH-02]] [[S-SH-03]]. Đây là ước tính trung bình trên vài người, mỗi người có thể khác.',
  },
  {
    id: 'sh-1-2', topic: t1, kind: 'kt',
    q: 'Nguyên tắc "tất cả hoặc không" (all-or-none) của điện thế hoạt động có nghĩa là gì?',
    options: [
      'Kích thích càng mạnh thì từng xung điện phát ra càng lớn.',
      'Một nơ-ron hoặc nhận tín hiệu từ tất cả nơ-ron khác, hoặc không nhận từ nơ-ron nào.',
      'Đã vượt ngưỡng thì xung phát đủ độ lớn; chưa tới ngưỡng thì không phát.',
      'Khi một nơ-ron phát xung thì các nơ-ron nối với nó cũng phát xung theo.',
    ],
    answer: 2,
    explain: 'Điện thế hoạt động phát ra với độ lớn đầy đủ khi vượt ngưỡng, không có "phát một nửa"; cường độ kích thích được mã hóa bằng tần số xung và số nơ-ron cùng phát [[S-SH-01]].',
  },
  {
    id: 'sh-1-3', topic: t1, kind: 'kt',
    q: 'Ở xi-náp, tín hiệu thường đi từ nơ-ron này sang nơ-ron kế tiếp bằng cách nào?',
    options: [
      'Chất dẫn truyền được giải phóng vào khe xi-náp và gắn vào thụ thể.',
      'Dòng điện chạy thẳng qua chỗ hai nơ-ron dính liền vào nhau như hai đoạn dây điện nối.',
      'Bao myelin truyền tín hiệu từ sợi trục này sang đuôi gai của nơ-ron kia.',
      'Tế bào đệm mang tín hiệu điện qua khe rồi chuyển lại cho nơ-ron nhận.',
    ],
    answer: 0,
    explain: 'Trong nơ-ron, tín hiệu là điện; giữa hai nơ-ron, tín hiệu chủ yếu là hóa học: cúc tận cùng giải phóng chất dẫn truyền vào khe xi-náp, chất này gắn vào thụ thể của nơ-ron nhận (theo giáo trình [[S-NM-02]]).',
  },
  {
    id: 'sh-1-4', topic: t1, kind: 'th',
    q: 'Một trang mạng viết: "Dopamine là chất hạnh phúc. Muốn con vui, hãy tăng dopamine cho con." Nhận xét nào phù hợp nhất với bài học?',
    options: [
      'Đúng, vì dopamine là chất dẫn truyền chính quyết định cảm xúc vui.',
      'Đúng một phần: nên tăng cả serotonin lẫn dopamine để con vui hơn.',
      'Sai, vì dopamine thuộc hệ nội tiết chứ không phải chất dẫn truyền.',
      'Nhãn "chất hạnh phúc" sai lệch: dopamine có nhiều vai trò, cảm xúc phụ thuộc cả mạng lưới và hoàn cảnh.',
    ],
    answer: 3,
    explain: 'Dopamine tham gia vào vận động, động cơ, học qua phần thưởng; cảm xúc như vui hay buồn là kết quả của nhiều vùng não, nhiều chất, cùng với suy nghĩ và hoàn cảnh. Gán một cảm xúc cho một chất là cách nói sai lệch (nhận định chung theo giáo trình [[S-NM-02]], mô hình nhiều tầng [[S-NM-09]]).',
  },
  {
    id: 'sh-1-5', topic: t1, kind: 'th',
    q: 'Anh Khoa đang dùng thuốc chống trầm cảm do bác sĩ kê. Anh đọc tin "thuyết thiếu serotonin đã bị bác bỏ" và định tự ngừng thuốc. Cách hiểu nào đúng với bài học?',
    options: [
      'Nên ngừng ngay vì nếu không thiếu serotonin thì thuốc cũng hết tác dụng.',
      'Giả thuyết đơn giản ấy không được ủng hộ rõ, nhưng không có nghĩa thuốc vô ích; không tự ý ngừng hoặc đổi thuốc, hãy hỏi bác sĩ.',
      'Nên đổi sang ăn thực phẩm giàu serotonin để thay cho thuốc.',
      'Tin ấy cho thấy trầm cảm không phải là một vấn đề sức khỏe có thật mà là do suy nghĩ tiêu cực, nên tự cố gắng vui lên là đủ.',
    ],
    answer: 1,
    explain: 'Tổng quan năm 2022 cho thấy không có bằng chứng nhất quán rằng trầm cảm do serotonin thấp [[S-SH-04]], và bài này còn bị tranh luận. Câu hỏi "nguyên nhân là gì" khác với câu hỏi "thuốc có giúp không". Không tự ý ngừng hoặc đổi thuốc, hãy hỏi bác sĩ. Trầm cảm là tình trạng có thật, nên tìm giúp đỡ chuyên môn [[S-ND-24]].',
  },
  {
    id: 'sh-1-6', topic: t1, kind: 'th',
    q: 'Chị Hạnh chạm mũi dao vào ngón tay và rụt tay lại trước khi kịp thấy đau. Giải thích nào phù hợp với bài học?',
    options: [
      'Vỏ não đã xử lý xong cơn đau rồi mới ra lệnh rụt tay, chỉ là quá trình ấy diễn ra quá nhanh nên chị không để ý thứ tự.',
      'Cung phản xạ ở tủy sống có thể làm tay rụt lại trước khi tín hiệu lên tới vỏ não và được ý thức.',
      'Tay rụt lại nhờ hệ đối giao cảm, vốn làm cơ thể thư giãn.',
      'Đây là phản xạ có điều kiện chị học được từ nhỏ khi bị dao cắt.',
    ],
    answer: 1,
    explain: 'Theo giáo trình, tín hiệu từ thụ thể đau đi vào tủy sống, qua nơ-ron trung gian sang nơ-ron vận động làm cơ co; vòng này có thể hoàn tất ở tủy sống, trong khi tín hiệu tiếp tục lên não để được cảm nhận là đau [[S-NM-02]].',
  },

  // ===== Bài 2: Hệ thần kinh và các vùng não =====
  {
    id: 'sh-2-1', topic: t2, kind: 'kt',
    q: 'Hệ thần kinh trung ương gồm những gì?',
    options: [
      'Não và các dây thần kinh tới tay chân.',
      'Hệ giao cảm và hệ đối giao cảm.',
      'Não và tủy sống.',
      'Tủy sống và các nội tạng như tim, dạ dày.',
    ],
    answer: 2,
    explain: 'Hệ thần kinh trung ương gồm não và tủy sống; các dây thần kinh nối với cơ thể thuộc hệ ngoại biên; giao cảm và đối giao cảm là hai nhánh của hệ thần kinh tự chủ, thuộc ngoại biên [[S-NM-02]].',
  },
  {
    id: 'sh-2-2', topic: t2, kind: 'th',
    q: 'Ngồi chờ thi vấn đáp, Lan thấy tim đập nhanh, lòng bàn tay ướt, miệng khô. Nhánh nào của hệ thần kinh tự chủ đang hoạt động mạnh?',
    options: [
      'Hệ giao cảm.',
      'Hệ đối giao cảm, vì nó giúp cơ thể nghỉ ngơi và tiêu hóa.',
      'Tiểu não, vì nó điều khiển nhịp tim khi hồi hộp.',
      'Hệ thần kinh cơ thể, vì Lan đang cố ý làm tim đập nhanh.',
    ],
    answer: 0,
    explain: 'Hệ giao cảm chuẩn bị cơ thể đối phó thử thách: tim nhanh, ra mồ hôi, tiêu hóa chậm lại. Hệ đối giao cảm đưa cơ thể về trạng thái nghỉ ngơi. Tiểu não chủ yếu phối hợp vận động và thăng bằng [[S-NM-02]].',
  },
  {
    id: 'sh-2-3', topic: t2, kind: 'kt',
    q: 'Bài học rút ra từ cách Macmillan xem xét lại câu chuyện Phineas Gage là gì?',
    options: [
      'Gage bị tổn thương ở tiểu não chứ không phải vỏ não trước trán.',
      'Gage trở thành một người khác hẳn, bốc đồng, thô lỗ và không làm được việc gì suốt phần đời còn lại, như nhiều sách vẫn kể.',
      'Ca Gage cho thấy vỏ não trước trán ít liên quan đến hành vi xã hội.',
      'Nhiều chi tiết về thay đổi tính cách của Gage bị thêm thắt dần; nguồn đáng tin nhất là ghi chép của bác sĩ Harlow.',
    ],
    answer: 3,
    explain: 'Damasio và cộng sự dựng lại tổn thương ở vỏ não trước trán [[S-SH-07]]. Macmillan chỉ ra nhiều câu chuyện về Gage bị phóng đại theo thời gian và nguồn đáng tin về tính cách ông là bác sĩ Harlow; tư liệu cũng gợi ý về sau ông vẫn làm được việc [[S-SH-33]].',
  },
  {
    id: 'sh-2-4', topic: t2, kind: 'kt',
    q: 'Nghiên cứu não tách đôi của Gazzaniga làm trên những người nào?',
    options: [
      'Người được cắt thể chai để chữa động kinh nặng.',
      'Người khỏe mạnh được chia nhóm theo tính cách "não trái" và "não phải".',
      'Sinh đôi cùng trứng được nuôi ở hai gia đình khác nhau.',
      'Người bị tổn thương tiểu não do tai nạn giao thông.',
    ],
    answer: 0,
    explain: 'Những người này được cắt thể chai để ngăn cơn động kinh lan giữa hai bán cầu; trong phòng thí nghiệm, hai bán cầu cho thấy chuyên môn khác nhau khi không còn trao đổi được với nhau [[S-SH-06]].',
  },
  {
    id: 'sh-2-5', topic: t2, kind: 'th',
    q: 'Minh làm bài trắc nghiệm mạng, được kết luận "bạn là người não phải nên không hợp với toán". Phản hồi nào dựa trên bằng chứng tốt nhất?',
    options: [
      'Đúng, vì nghiên cứu não tách đôi đã cho thấy những người thiên về bán cầu phải thường học toán kém hơn người khác.',
      'Nên tập trung luyện riêng bán cầu trái để học toán tốt hơn.',
      'Nghiên cứu trên hơn một nghìn người không thấy ai "thiên não trái" hay "thiên não phải" nói chung.',
      'Đúng với nam, còn nữ thì thường thiên não phải.',
    ],
    answer: 2,
    explain: 'Nielsen và cộng sự (2013) thấy có những mạng thiên về một bên, nhưng không thấy người nào có cả bán cầu trái hay phải "mạnh hơn" tổng thể [[S-SH-05]]. Ngộ nhận này vẫn phổ biến, kể cả ở giáo viên [[S-SH-24]]. Não tách đôi nói về người đã cắt thể chai, không nói về kiểu người [[S-SH-06]].',
  },
  {
    id: 'sh-2-6', topic: t2, kind: 'th',
    q: 'Một trung tâm quảng cáo khóa học "mở khóa 90% bộ não chưa dùng tới". Lý lẽ nào bác bỏ tiền đề của quảng cáo này?',
    options: [
      'Con người thật ra dùng 20% não, nên khóa học chỉ nói sai con số.',
      'Tổn thương ở hầu như vùng nào cũng có thể gây hậu quả, và hình chụp cho thấy hoạt động ở khắp não.',
      'Bán cầu trái làm phần lớn công việc, nên cần "mở khóa" bán cầu phải trước.',
      'Phần não chưa dùng sẽ được mở khi ngủ, nên cần ngủ nhiều hơn.',
    ],
    answer: 1,
    explain: '"Chỉ dùng 10% não" là ngộ nhận nổi tiếng [[S-NM-13]] [[S-SH-24]]. Nếu 90% não không dùng, phần lớn tổn thương lẽ ra không gây hậu quả gì; hình chụp não cũng cho thấy hoạt động ở khắp não (lý lẽ theo nhận định chung).',
  },

  // ===== Bài 3: Nghiên cứu não, tính dẻo, gen và môi trường =====
  {
    id: 'sh-3-1', topic: t3, kind: 'kt',
    q: 'Ca bệnh H.M. (Scoville và Milner, 1957) cho thấy điều gì?',
    options: [
      'Hồi hải mã và vùng lân cận rất cần để tạo ký ức mới.',
      'Mất hồi hải mã làm mất phần lớn ký ức cũ và khả năng nói.',
      'Trí nhớ nằm gọn ở tiểu não.',
      'Phẫu thuật não làm trí thông minh giảm mạnh.',
    ],
    answer: 0,
    explain: 'Sau khi bị cắt bỏ phần trong thùy thái dương hai bên, gồm phần lớn hồi hải mã, H.M. gần như không ghi nhớ được sự việc mới [[S-SH-08]]. Theo giáo trình, ông vẫn nói chuyện bình thường và nhớ nhiều chuyện cũ.',
  },
  {
    id: 'sh-3-2', topic: t3, kind: 'kt',
    q: 'So với fMRI, điểm mạnh chính của EEG là gì?',
    options: [
      'Cho biết chính xác tín hiệu đến từ vùng sâu nào trong não.',
      'Bắt được thay đổi rất nhanh theo thời gian.',
      'Đọc được người đang nghĩ gì trong đời sống hằng ngày.',
      'Đo trực tiếp lượng máu giàu oxy ở từng vùng não.',
    ],
    answer: 1,
    explain: 'EEG ghi dao động điện trên da đầu, mạnh về thời gian nhưng khó xác định nguồn; fMRI đo thay đổi máu giàu oxy, rõ về vị trí nhưng chậm. Không phương pháp nào đọc được ý nghĩ (nhận định chung theo giáo trình [[S-NM-02]]).',
  },
  {
    id: 'sh-3-3', topic: t3, kind: 'th',
    q: 'Báo đăng: "Chụp fMRI thấy vùng X sáng lên khi người ta nhìn ảnh người yêu: các nhà khoa học tìm ra trung tâm tình yêu." Lời nhận xét nào thận trọng nhất?',
    options: [
      'Đúng, vì vùng nào sáng lên thì vùng đó gây ra cảm xúc ấy.',
      'Đúng, và từ nay có thể chụp não để biết một người có đang yêu ai đó thật lòng hay không.',
      'Sai, vì fMRI đo trực tiếp suy nghĩ nên không cần suy luận.',
      'Đây mới là tương quan; vùng X có thể tham gia nhiều việc khác.',
    ],
    answer: 3,
    explain: 'Hình chụp não chủ yếu cho thấy tương quan, thường là trung bình nhóm; một vùng tham gia nhiều việc, nên suy ngược từ "vùng sáng" ra một cảm xúc cụ thể rất dễ sai (nhận định chung).',
  },
  {
    id: 'sh-3-4', topic: t3, kind: 'th',
    q: 'Nghiên cứu tài xế taxi London (Maguire, 2000) thấy phần sau hồi hải mã của tài xế lớn hơn, càng lâu năm càng lớn. Kết luận nào phù hợp với thiết kế nghiên cứu?',
    options: [
      'Đã chứng minh rằng lái taxi là nguyên nhân làm hồi hải mã lớn lên.',
      'Kết quả phù hợp với ý kinh nghiệm thay đổi não, nhưng đây là nghiên cứu tương quan, mẫu nhỏ.',
      'Chứng minh người có hồi hải mã lớn thì nên đi lái taxi.',
      'Cho thấy hồi hải mã không liên quan đến định hướng không gian.',
    ],
    answer: 1,
    explain: 'Đây là nghiên cứu tương quan với mẫu nhỏ [[S-SH-09]]; mối liên hệ với số năm lái xe làm giả thuyết "kinh nghiệm thay đổi não" hợp lý hơn nhưng chưa phải bằng chứng nhân quả trọn vẹn. Nghiên cứu tung hứng có đo trước, đo sau và có nhóm so sánh (người không tập), mẫu nhỏ, nên ủng hộ mạnh hơn; trang này chưa đối chiếu bài gốc về cách chia nhóm [[S-SH-10]].',
  },
  {
    id: 'sh-3-5', topic: t3, kind: 'th',
    q: 'Chị Mai đọc rằng một đặc điểm tính khí có hệ số di truyền khoảng 50%, rồi nói: "Vậy một nửa tính nóng của thằng Tôm là do gen." Chỗ sai là gì?',
    options: [
      'Hệ số di truyền nói về khác biệt trong một quần thể, không chia được tính cách của một người.',
      'Con số đúng phải cao hơn nhiều, vì tính cách gần như do gen quyết định.',
      'Hệ số di truyền dùng cho chiều cao chứ không dùng cho tâm lý.',
      'Phải nhân đôi con số vì Tôm có cả gen của bố lẫn của mẹ.',
    ],
    answer: 0,
    explain: 'Hệ số di truyền là phần trăm khác biệt giữa các người trong một quần thể, ở một môi trường, có thể quy cho khác biệt gen; nó không nói về một người [[S-SH-12]]. Hầu hết đặc điểm có cả phần di truyền và phần môi trường [[S-SH-11]].',
  },
  {
    id: 'sh-3-6', topic: t3, kind: 'kt',
    q: 'Nghiên cứu của Border và cộng sự (2019) về các "gen ứng viên" cho trầm cảm cho thấy gì?',
    options: [
      'Đã xác định được một gen gây trầm cảm ở hầu hết người bệnh.',
      'Gen vận chuyển serotonin quyết định ai sẽ bị trầm cảm khi gặp khó khăn.',
      'Trên mẫu lớn, các gen ứng viên kinh điển không được ủng hộ.',
      'Trầm cảm được xác định là không liên quan đến di truyền.',
    ],
    answer: 2,
    explain: 'Kiểm tra trên nhiều mẫu lớn, các gen ứng viên kinh điển và giả thuyết "gen cộng hoàn cảnh" không được ủng hộ [[S-SH-13]]. Điều này không có nghĩa di truyền không liên quan; với đặc điểm phức tạp, phần di truyền đến từ rất nhiều gen nhỏ (nhận định chung) [[S-SH-11]].',
  },
];
