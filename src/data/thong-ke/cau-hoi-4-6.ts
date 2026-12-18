// Câu tự kiểm tra Học phần 5, chủ đề 4–6. Mỗi chủ đề >= 6 câu, >= 30% câu tình huống (kind 'th').
// topic là slug bài giảng trong src/content/thong-ke/. Đáp án: chỉ số (0 = A) trong options.
// Có thể dùng [[S-TK-xx]], [[S-PP-xx]] trong giải thích.
// Nhân vật trong câu tình huống là hư cấu; mọi con số là số giả để minh họa.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t4 = '04-mau-tong-the-va-khoang-tin-cay';
const t5 = '05-kiem-dinh-gia-thuyet-va-gia-tri-p';
const t6 = '06-do-lon-hieu-ung-va-doc-con-so-trong-tin';

export const questions: Question[] = [
  // ===== Bài 4: Mẫu, tổng thể và khoảng tin cậy =====
  {
    id: 'tk-4-01', topic: t4, kind: 'kt',
    q: 'Sai số lấy mẫu là gì?',
    options: [
      'Lỗi do người làm khảo sát ghi nhầm câu trả lời của người tham gia khi nhập vào bảng tính trên máy.',
      'Chênh lệch giữa con số của mẫu và giá trị thật, do tình cờ chọn trúng những người này.',
      'Phần lệch có hệ thống do chỉ hỏi những người dễ tiếp cận nhất, như người ở gần hay người quen.',
      'Khoảng cách giữa câu trả lời của từng người với trung bình của cả mẫu đã hỏi.',
    ],
    answer: 1,
    explain: 'Sai số lấy mẫu là dao động do may rủi khi chỉ hỏi một phần tổng thể; nó nhỏ đi khi mẫu lớn lên. Lệch có hệ thống do cách chọn người là sai lệch chọn mẫu, mẫu lớn không sửa được. Khoảng cách của từng người tới trung bình là chuyện độ phân tán (bài 2).',
  },
  {
    id: 'tk-4-02', topic: t4, kind: 'kt',
    q: 'Với mẫu ngẫu nhiên, nếu tăng cỡ mẫu từ 100 lên 400 người thì sai số chuẩn của trung bình thay đổi thế nào?',
    options: [
      'Giảm còn khoảng một phần tư, vì cỡ mẫu tăng bốn lần.',
      'Gần như không đổi, vì độ lệch chuẩn của tổng thể vẫn vậy.',
      'Giảm còn khoảng một nửa, vì căn bậc hai của 4 là 2.',
      'Tăng lên, vì có thêm nhiều người khác nhau trong mẫu.',
    ],
    answer: 2,
    explain: 'Sai số chuẩn bằng độ lệch chuẩn chia căn bậc hai của cỡ mẫu. Căn 100 là 10, căn 400 là 20, nên sai số chuẩn giảm một nửa. Muốn chính xác gấp đôi phải hỏi gấp bốn số người.',
  },
  {
    id: 'tk-4-03', topic: t4, kind: 'kt',
    q: 'Câu nào diễn đạt đúng ý nghĩa của "khoảng tin cậy 95%" theo cách thống kê thông thường?',
    options: [
      '95% số người trong tổng thể có giá trị nằm trong khoảng đã tính được.',
      'Con số ở chính giữa khoảng trùng với giá trị thật trong 95% số trường hợp.',
      'Khoảng đã tính đến cả sai số lấy mẫu lẫn sai lệch do cách chọn người tham gia.',
      'Nếu lặp lại việc lấy mẫu và tính khoảng nhiều lần, khoảng 95% số khoảng sẽ chứa giá trị thật.',
    ],
    answer: 3,
    explain: 'Con số 95% thuộc về phương pháp: lặp lại nhiều lần thì khoảng 95% số khoảng bắt được giá trị thật [[S-TK-02]] [[S-TK-04]]. Khoảng tin cậy nói về một con số của cả nhóm (như trung bình), không nói về từng người, và chỉ tính sai số lấy mẫu.',
  },
  {
    id: 'tk-4-04', topic: t4, kind: 'th',
    q: 'Chị L. (nhân vật hư cấu) hỏi 600 công nhân sống ở khu nhà trọ cạnh công ty về thời gian đi làm, rồi báo cáo khoảng tin cậy 95% rất hẹp cho cả công ty 3.000 người. Nhận xét nào hợp lý nhất?',
    options: [
      'Khoảng hẹp chỉ cho thấy sai số lấy mẫu nhỏ; mẫu vẫn có thể lệch vì toàn người ở gần.',
      'Khoảng hẹp cho thấy kết quả đã đại diện tốt cho thời gian đi làm của cả 3.000 người trong công ty.',
      'Vì đã hỏi hơn 500 người nên sai lệch chọn mẫu đã được loại bỏ.',
      'Nên đổi sang khoảng tin cậy 99% để sửa phần lệch do cách chọn người.',
    ],
    answer: 0,
    explain: 'Khoảng tin cậy chỉ đo dao động do may rủi. Hỏi toàn người ở cạnh công ty là sai lệch chọn mẫu: con số bị kéo về một phía, và mẫu lớn hay khoảng rộng hơn không sửa được điều đó.',
  },
  {
    id: 'tk-4-05', topic: t4, kind: 'th',
    q: 'Một bảng xếp hạng tỉ lệ học sinh giỏi của các trường trong tỉnh cho thấy nhóm đứng đầu phần lớn là trường rất ít học sinh, và nhóm đứng cuối cũng vậy. Cách giải thích nào hợp lý nhất?',
    options: [
      'Trường nhỏ dạy tốt hơn hẳn, vì vậy cần nhân rộng mô hình trường nhỏ cho tất cả các xã trong tỉnh.',
      'Trường lớn tuyển sinh rộng nên có nhiều học sinh yếu hơn trường nhỏ.',
      'Tỉ lệ của trường ít học sinh dao động mạnh theo may rủi, nên dễ rơi vào cả hai đầu bảng.',
      'Bảng xếp hạng tính sai vì đáng ra phải dùng trung vị thay cho tỉ lệ.',
    ],
    answer: 2,
    explain: 'Nhóm nhỏ có sai số chuẩn lớn, nên con số của chúng hay rất cao hoặc rất thấp chỉ vì may rủi. Tin rằng con số của nhóm nhỏ phản ánh đúng thực chất là niềm tin vào "luật số nhỏ" [[S-TK-14]].',
  },
  {
    id: 'tk-4-06', topic: t4, kind: 'th',
    q: 'Một khảo sát chọn ngẫu nhiên 1.000 người: 48% chọn phương án A, 52% chọn phương án B, "sai số ±3%". Cách đọc nào hợp lý nhất?',
    options: [
      'B đã vượt 50% nên được đa số người dân ủng hộ.',
      'Có 3% người trả lời không trung thực nên kết quả lệch 3%.',
      'Sai số ±3% áp dụng như nhau cho riêng từng nhóm tuổi, từng giới tính và từng tỉnh trong mẫu.',
      'Chênh lệch 4 điểm nằm trong tầm dao động do lấy mẫu; chưa nên nói B được ưa hơn.',
    ],
    answer: 3,
    explain: 'Mỗi con số có biên sai số khoảng ±3 điểm, nên B có thể thấp hơn 50% và A có thể cao hơn. Biên sai số đo dao động do lấy mẫu, không đo sự trung thực; nhóm con nhỏ hơn có biên sai số lớn hơn.',
  },
  {
    id: 'tk-4-07', topic: t4, kind: 'kt',
    q: 'Để trung bình hay trung vị của nhiều ước đoán ("trí tuệ đám đông") gần sự thật, điều kiện nào quan trọng nhất?',
    options: [
      'Trong nhóm có ít nhất một chuyên gia.',
      'Các ước đoán được đưa ra độc lập, không ai nghe người khác trước.',
      'Cả nhóm bàn bạc kỹ với nhau rồi thống nhất một con số chung mà ai cũng đồng ý.',
      'Nhóm dưới mười người để dễ tính toán.',
    ],
    answer: 1,
    explain: 'Lỗi của từng người chỉ bù trừ cho nhau khi các ước đoán độc lập; nếu mọi người nghe theo một người, lỗi đi cùng chiều. Galton thấy trung vị của gần tám trăm lượt đoán cân nặng con bò rất gần cân nặng thật [[S-TK-10]].',
  },

  // ===== Bài 5: Kiểm định giả thuyết và giá trị p =====
  {
    id: 'tk-5-01', topic: t5, kind: 'kt',
    q: 'Giá trị p là gì?',
    options: [
      'Xác suất giả thuyết không là đúng, tính từ dữ liệu đã thu.',
      'Xác suất kết quả sẽ lặp lại theo cùng hướng nếu một nhóm khác làm lại nghiên cứu y như vậy.',
      'Xác suất, nếu giả thuyết không là đúng, thu được kết quả ít nhất cũng xa như đã thấy.',
      'Mức khác biệt giữa hai nhóm, tính bằng phần trăm.',
    ],
    answer: 2,
    explain: 'p được tính bên trong giả định "giả thuyết không là đúng". Nó không phải xác suất của giả thuyết, không phải xác suất lặp lại, và không đo độ lớn hiệu ứng [[S-TK-03]] [[S-TK-04]] [[S-TK-12]].',
  },
  {
    id: 'tk-5-02', topic: t5, kind: 'th',
    q: 'H. (nhân vật hư cấu) tung một đồng xu 10 lần được 9 mặt sấp. Với đồng xu cân đối, khả năng lệch ít nhất như vậy về một trong hai phía là 22 trên 1.024, khoảng 0,021. Câu nào đúng?',
    options: [
      'Nếu đồng xu cân đối, kết quả lệch như vậy hoặc hơn chỉ xảy ra khoảng 2% số lần.',
      'Có khoảng 2% khả năng đây là một đồng xu cân đối.',
      'Có khoảng 98% khả năng đồng xu này bị lệch, nghiêng về phía ra mặt sấp nhiều hơn mặt ngửa.',
      'Tung thêm 10 lần nữa, khoảng 98% khả năng lại ra nhiều mặt sấp.',
    ],
    answer: 0,
    explain: 'p = 0,021 nói về mức hiếm của dữ liệu trong thế giới "đồng xu cân đối", không phải xác suất đồng xu cân đối hay lệch [[S-TK-12]]. Đa số đồng xu là đồng xu bình thường, nên rất có thể đây vẫn là đồng xu bình thường gặp may.',
  },
  {
    id: 'tk-5-03', topic: t5, kind: 'kt',
    q: 'Một nghiên cứu so hai nhóm và được p = 0,30. Cách hiểu nào đúng?',
    options: [
      'Đã chứng minh hai nhóm không khác nhau.',
      'Có 30% khả năng hai nhóm thật sự khác nhau, và 70% khả năng hai nhóm như nhau.',
      'Hiệu ứng có thật nhưng nhỏ hơn 0,3 độ lệch chuẩn.',
      'Dữ liệu chưa đủ để loại bỏ khả năng khác biệt chỉ do may rủi.',
    ],
    answer: 3,
    explain: '"Không có ý nghĩa thống kê" không có nghĩa là "không có khác biệt": có thể mẫu quá nhỏ để thấy. p cũng không phải xác suất của giả thuyết nào và không đo độ lớn hiệu ứng [[S-TK-03]] [[S-TK-04]].',
  },
  {
    id: 'tk-5-04', topic: t5, kind: 'kt',
    q: 'Sai lầm loại II là gì?',
    options: [
      'Kết luận chưa thấy hiệu ứng trong khi hiệu ứng có thật.',
      'Kết luận có hiệu ứng trong khi thực ra không có, giống chuông báo cháy kêu nhầm.',
      'Tính nhầm giá trị p do nhập sai dữ liệu vào máy.',
      'Báo cáo kết quả có ý nghĩa nhưng quên ghi cỡ mẫu.',
    ],
    answer: 0,
    explain: 'Sai lầm loại I là báo động giả (dương tính giả); sai lầm loại II là bỏ sót một hiệu ứng có thật. Lực thống kê là khả năng không mắc sai lầm loại II [[S-TK-05]].',
  },
  {
    id: 'tk-5-05', topic: t5, kind: 'th',
    q: 'Một nhóm sinh viên định so hai cách ôn thi, mỗi cách 12 người, và đoán trước hiệu ứng nếu có thì nhỏ. Góp ý nào đúng nhất?',
    options: [
      'Cỡ mẫu không quan trọng nếu dùng đúng kiểm định t.',
      'Nên hạ mức ý nghĩa xuống 0,01 để kết quả đáng tin hơn.',
      'Nên chia nhỏ thêm theo giới tính và theo lớp để tăng lực thống kê cho từng nhóm con.',
      'Lực thống kê sẽ thấp: dễ bỏ sót hiệu ứng, và nếu thấy thì dễ bị phóng đại.',
    ],
    answer: 3,
    explain: 'Lực phụ thuộc vào độ lớn hiệu ứng, cỡ mẫu và mức ý nghĩa [[S-TK-05]]. Mẫu nhỏ, hiệu ứng nhỏ cho lực thấp; khi kết quả "có ý nghĩa" xuất hiện, độ lớn hiệu ứng thường bị phóng đại [[S-PP-21]]. Hạ ngưỡng hay chia nhỏ nhóm còn làm lực thấp hơn.',
  },
  {
    id: 'tk-5-06', topic: t5, kind: 'th',
    q: 'Một bản tin viết: "Chương trình có hiệu quả ở trẻ lớn (p = 0,02) nhưng không hiệu quả ở trẻ nhỏ (p = 0,20)." Nhận xét nào đúng?',
    options: [
      'Chương trình có tác dụng với trẻ lớn, không có tác dụng với trẻ nhỏ.',
      'Chưa thể nói hai nhóm tuổi khác nhau khi chưa kiểm tra trực tiếp khác biệt giữa chúng.',
      'Kết quả ở trẻ nhỏ cho thấy chương trình gây hại nhẹ.',
      'Trẻ nhỏ cần tham gia gấp đôi thời gian để thấy hiệu quả.',
    ],
    answer: 1,
    explain: 'Một kết quả có ý nghĩa và một kết quả không có ý nghĩa chưa chắc khác nhau có ý nghĩa [[S-TK-15]]. Muốn so hai nhóm phải kiểm định chính khác biệt giữa chúng.',
  },
  {
    id: 'tk-5-07', topic: t5, kind: 'kt',
    q: 'Muốn biết tỉ lệ học sinh trả lời "thích đọc sách" có khác nhau giữa học sinh thành phố và nông thôn không (dữ liệu là số em trả lời có hoặc không), kiểm định nào thường được dùng?',
    options: [
      'Kiểm định t, vì so hai nhóm học sinh.',
      'Phân tích phương sai, vì có nhiều học sinh.',
      'Kiểm định khi bình phương, vì dữ liệu là số người theo từng loại.',
      'Tính hệ số tương quan giữa điểm văn và điểm toán của học sinh hai vùng.',
    ],
    answer: 2,
    explain: 'Kiểm định khi bình phương dùng cho dữ liệu đếm theo loại. Kiểm định t so trung bình hai nhóm; phân tích phương sai (ANOVA) so trung bình từ ba nhóm trở lên.',
  },

  // ===== Bài 6: Độ lớn hiệu ứng và đọc con số trong tin =====
  {
    id: 'tk-6-01', topic: t6, kind: 'kt',
    q: 'Nhóm A có điểm trung bình 62, nhóm B 56; độ lệch chuẩn trong mỗi nhóm khoảng 12 điểm. d của Cohen khoảng bao nhiêu?',
    options: ['0,2', '0,5', '6 điểm', '1,2'],
    answer: 1,
    explain: 'd = (62 − 56) / 12 = 6 / 12 = 0,5. Chênh lệch thô là 6 điểm; chia cho độ lệch chuẩn để được con số không phụ thuộc thang điểm.',
  },
  {
    id: 'tk-6-02', topic: t6, kind: 'kt',
    q: 'Các mốc d = 0,2; 0,5; 0,8 cho hiệu ứng "nhỏ, vừa, lớn" nên được hiểu thế nào?',
    options: [
      'Là quy ước Cohen đề xuất làm điểm tựa; lớn hay nhỏ còn tùy bối cảnh.',
      'Là ngưỡng các tạp chí quy định để một bài được đăng.',
      'Được tính ra từ trung bình của hàng nghìn nghiên cứu tâm lý học trên khắp thế giới.',
      'Là mốc dành cho nghiên cứu y học, không dùng trong tâm lý học.',
    ],
    answer: 0,
    explain: 'Cohen đề xuất các mốc này như quy ước [[S-TK-05]]. Một hiệu ứng nhỏ có thể đáng giá nếu biện pháp rẻ, an toàn và áp dụng cho rất nhiều người.',
  },
  {
    id: 'tk-6-03', topic: t6, kind: 'th',
    q: 'Một khảo sát 20.000 học sinh thấy nhóm dùng điện thoại sau 23 giờ ngủ ít hơn nhóm kia trung bình 2 phút mỗi đêm, p < 0,001. Cách đọc nào hợp lý nhất?',
    options: [
      'p rất nhỏ nên đây là một hiệu ứng lớn, quan trọng.',
      'Mẫu lớn như vậy đã chứng minh điện thoại gây ngủ ít.',
      '99,9% học sinh dùng điện thoại khuya ngủ ít hơn bạn.',
      'Khác biệt khó do may rủi nhưng rất nhỏ; cần hỏi 2 phút có đáng kể không.',
    ],
    answer: 3,
    explain: 'Với mẫu rất lớn, khác biệt rất nhỏ vẫn có p rất nhỏ; p không đo độ lớn hay tầm quan trọng [[S-TK-03]]. Đây cũng là nghiên cứu tương quan, nên chưa nói được nhân quả.',
  },
  {
    id: 'tk-6-04', topic: t6, kind: 'th',
    q: 'Một tin viết "giảm 50% nguy cơ" và chú thích: nhóm không dùng có 4 trên 1.000 người gặp vấn đề, nhóm dùng có 2 trên 1.000. Mức giảm nguy cơ tuyệt đối là bao nhiêu?',
    options: [
      '50 trên 1.000 người, tức 5 điểm phần trăm.',
      'Một nửa số người dùng sẽ tránh được vấn đề.',
      '2 trên 1.000 người (0,2 điểm phần trăm).',
      '2 trên 100 người, tức là 2 điểm phần trăm.',
    ],
    answer: 2,
    explain: 'Giảm tuyệt đối: 4/1.000 − 2/1.000 = 2/1.000 = 0,2 điểm phần trăm. Giảm tương đối: 2/4 = 50%. Nguy cơ tương đối dễ làm người đọc đánh giá quá cao lợi ích [[S-TK-06]].',
  },
  {
    id: 'tk-6-05', topic: t6, kind: 'th',
    q: 'Tiếp câu trên (nguy cơ giảm từ 4 xuống 2 trên 1.000 người), số người cần dùng biện pháp để có thêm một người tránh được vấn đề là khoảng bao nhiêu?',
    options: ['Khoảng 2 người', 'Khoảng 50 người', 'Khoảng 5.000 người', 'Khoảng 500 người'],
    answer: 3,
    explain: 'Số người cần điều trị = 1 / mức giảm nguy cơ tuyệt đối = 1 / 0,002 = 500. Con số này không tự nói biện pháp nên dùng hay không; quyết định cần cân nhắc chi phí, tác dụng phụ và hỏi chuyên gia.',
  },
  {
    id: 'tk-6-06', topic: t6, kind: 'kt',
    q: '"Tần số tự nhiên" là cách trình bày nào?',
    options: [
      'Đếm bằng số người trên một tổng cụ thể, như "9 trên 98 người".',
      'Làm tròn các phần trăm về số chẵn chục cho dễ nhớ.',
      'Báo cáo riêng con số xuất hiện nhiều lần nhất trong dữ liệu.',
      'Dùng tần số của âm thanh để minh họa số liệu cho người khiếm thị.',
    ],
    answer: 0,
    explain: 'Trình bày bằng số người (ví dụ 10 trên 1.000 người có vấn đề, 9 người trong số đó có kết quả dương tính) giúp suy luận đúng hơn so với phần trăm có điều kiện [[S-TK-07]] [[S-TK-06]].',
  },
  {
    id: 'tk-6-07', topic: t6, kind: 'th',
    q: 'Trên một biểu đồ rừng, khoảng tin cậy của cả năm nghiên cứu đều cắt qua đường số 0, nhưng hình thoi kết quả gộp thì nằm hẳn bên phải số 0. Cách đọc nào đúng?',
    options: [
      'Hiệu ứng không tồn tại, vì từng nghiên cứu khi đứng riêng đều không có ý nghĩa thống kê.',
      'Các nghiên cứu mâu thuẫn nhau nên phép gộp đã tính sai.',
      'Gộp lại, các nghiên cứu cho một ước lượng chung chính xác hơn từng nghiên cứu.',
      'Nên bỏ các nghiên cứu nhỏ và chỉ đọc nghiên cứu lớn nhất.',
    ],
    answer: 2,
    explain: 'Từng nghiên cứu nhỏ có khoảng tin cậy rộng; gộp lại thì khoảng hẹp hơn. "Không có ý nghĩa" ở từng nghiên cứu không có nghĩa là "không có hiệu ứng". Phân tích gộp vẫn có giới hạn, như thiên lệch xuất bản.',
  },
];
