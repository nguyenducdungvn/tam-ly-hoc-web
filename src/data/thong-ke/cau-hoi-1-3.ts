// Câu tự kiểm tra Học phần 5 (Thống kê cho tâm lý học), chủ đề 1–3.
// Cùng cấu trúc với src/data/pp-nghien-cuu/cau-hoi-1-3.ts. kind 'th' = câu tình huống (vận dụng).
// topic là slug bài trong src/content/thong-ke/. Đáp án: chỉ số (0 = A) trong options.
// Kiểm tỉ lệ đáp án đúng là phương án dài nhất: npm run dem-dap-an -- src/data/thong-ke/cau-hoi-1-3.ts
// Nhân vật, tin tức và số liệu trong câu hỏi đều là hư cấu, số giả để minh họa; mọi phép tính đã được tính lại.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t1 = '01-du-lieu-bien-va-bieu-do';
const t2 = '02-trung-tam-va-do-phan-tan';
const t3 = '03-tuong-quan-hoi-quy-va-nhung-cai-bay';

export const questions: Question[] = [
  // ===== Bài 1: Dữ liệu, biến và biểu đồ =====
  {
    id: 'tk-1-01', topic: t1, kind: 'kt',
    q: 'Câu nào thuộc thống kê suy luận (inferential statistics) chứ không chỉ là thống kê mô tả?',
    options: [
      '40 học sinh lớp 11A ngủ trung bình 6,9 tiếng một đêm, thấp hơn lớp 11B ngủ trung bình 7,2 tiếng.',
      'Biểu đồ tần suất cho thấy giờ ngủ của lớp hơi lệch về phía ít ngủ.',
      'Tám trên hai mươi học sinh ngủ 7 tiếng, tức 40%.',
      'Từ mẫu 40 em, ước lượng giờ ngủ của học sinh cả thành phố kèm mức sai có thể có.',
    ],
    answer: 3,
    explain: 'Thống kê mô tả tóm tắt những gì đã đo (A, B, C). Thống kê suy luận đi từ mẫu đến tổng thể và cho biết kết luận có thể sai đến đâu vì may rủi; bài 4 và 5 sẽ bàn kỹ.',
  },
  {
    id: 'tk-1-02', topic: t1, kind: 'kt',
    q: 'Biến nào dưới đây là biến định tính (categorical variable)?',
    options: [
      'Thời gian phản ứng khi bấm nút, tính bằng mili giây, trong một thí nghiệm.',
      'Tỉnh nơi sinh.',
      'Số lần đi khám bệnh trong một năm.',
      'Số giờ ngủ đêm qua.',
    ],
    answer: 1,
    explain: 'Tỉnh nơi sinh chia người vào các nhóm, giá trị chỉ là nhãn (thang định danh của Stevens [[S-PP-02]]). Ba biến còn lại là con số đo một lượng có nghĩa, tức biến định lượng.',
  },
  {
    id: 'tk-1-03', topic: t1, kind: 'kt',
    q: 'Điểm nào phân biệt biểu đồ tần suất (histogram) với biểu đồ cột (bar chart)?',
    options: [
      'Nó dành cho biến định lượng chia khoảng; các cột đứng sát nhau.',
      'Biểu đồ tần suất vẽ cột nằm ngang từ trái sang phải, còn biểu đồ cột vẽ cột đứng từ dưới lên.',
      'Biểu đồ tần suất vẽ phần trăm, biểu đồ cột vẽ số người.',
      'Biểu đồ tần suất dùng cho số liệu theo thời gian.',
    ],
    answer: 0,
    explain: 'Biểu đồ cột dành cho các nhóm của biến định tính (đổi thứ tự được, cột tách rời). Biểu đồ tần suất chia trục số thành các khoảng liền nhau nên cột sát nhau và giữ thứ tự. Cả hai đều có thể vẽ số người hay phần trăm.',
  },
  {
    id: 'tk-1-04', topic: t1, kind: 'kt',
    q: 'Phân bố thu nhập thường được mô tả là "lệch phải". Điều đó nghĩa là gì?',
    options: [
      'Đa số có thu nhập vừa phải, một số ít rất cao tạo đuôi dài phía số lớn.',
      'Đỉnh của biểu đồ nằm ở phía bên phải.',
      'Đa số người có thu nhập cao, một số ít người có thu nhập rất thấp ở phía bên trái biểu đồ.',
      'Hai nửa trái phải gần như soi gương nhau.',
    ],
    answer: 0,
    explain: 'Tên độ lệch đặt theo phía cái đuôi, không phải phía cái đỉnh. Lệch phải: đuôi dài về phía số lớn. Phương án B nhầm theo phía đỉnh; C mô tả lệch trái; D là phân bố đối xứng.',
  },
  {
    id: 'tk-1-05', topic: t1, kind: 'th',
    q: 'Lớp của Đạt (hư cấu) có 20 học sinh, 5 em đi xe buýt. Lớp bên cạnh có 40 học sinh, 8 em đi xe buýt. Nhận xét nào đúng?',
    options: [
      'Lớp bên cạnh có tỉ lệ đi xe buýt cao hơn, vì có 8 em.',
      'Hai lớp có tỉ lệ như nhau vì đều là số ít.',
      'Không so được vì hai lớp có sĩ số khác nhau.',
      'Lớp của Đạt có tỉ lệ cao hơn: 25% so với 20%.',
    ],
    answer: 3,
    explain: 'Tần suất = tần số chia tổng: 5/20 = 25%, 8/40 = 20%. Tần suất giúp so các nhóm có cỡ khác nhau; số người nhiều hơn chưa chắc tỉ lệ cao hơn.',
  },
  {
    id: 'tk-1-06', topic: t1, kind: 'th',
    q: 'Một bản tin (hư cấu) vẽ tỉ lệ hài lòng của công ty X là 50% và công ty Y là 52%; trục dọc bắt đầu từ 48%. Cột của Y trông cao gấp đôi cột của X. Đọc thế nào cho đúng?',
    options: [
      'Y có tỉ lệ hài lòng cao gấp đôi X, đúng như hình.',
      'Không kết luận được gì vì biểu đồ không ghi số người được hỏi.',
      'Chênh nhau 2 điểm phần trăm; hình "gấp đôi" do trục không bắt đầu từ 0.',
      'Y hơn X khoảng 4 điểm phần trăm, vì nhìn trên hình cột của Y cao hơn cột của X đúng 4 đơn vị.',
    ],
    answer: 2,
    explain: 'Với trục bắt đầu từ 48, cột X cao 50 − 48 = 2, cột Y cao 52 − 48 = 4: trông như gấp đôi, trong khi chênh lệch thật là 2 điểm phần trăm. Cắt trục đôi khi hợp lý với biểu đồ đường (nhiệt độ cơ thể), miễn là ghi rõ; với biểu đồ cột thì dễ gây hiểu lầm.',
  },
  {
    id: 'tk-1-07', topic: t1, kind: 'th',
    q: 'Ghi giờ ra khỏi nhà buổi sáng của cả một con hẻm (hư cấu), biểu đồ tần suất có một đỉnh lúc 5 giờ và một đỉnh lúc 6 giờ 45. Việc nên làm tiếp theo là gì?',
    options: [
      'Báo cáo giờ trung bình của cả hẻm là đủ.',
      'Bỏ nhóm ra khỏi nhà lúc 5 giờ vì họ là ngoại lệ.',
      'Tìm xem hai nhóm ấy là ai và mô tả riêng từng nhóm.',
      'Vẽ lại với khoảng rộng hơn cho còn một đỉnh.',
    ],
    answer: 2,
    explain: 'Phân bố hai đỉnh thường gợi ý hai nhóm khác nhau bị trộn chung. Giờ trung bình của cả hẻm có thể rơi vào lúc gần như không ai ra khỏi nhà. Bỏ một nhóm hay chia khoảng để che hình dạng đều làm mất thông tin.',
  },
  {
    id: 'tk-1-08', topic: t1, kind: 'kt',
    q: 'Bộ tứ Anscombe (Anscombe\'s quartet) dạy điều gì?',
    options: [
      'Muốn có tương quan đáng tin cần ít nhất bốn bộ dữ liệu.',
      'Cùng trung bình, độ phân tán và tương quan vẫn có thể là những hình rất khác nhau; hãy vẽ ra xem.',
      'Đường hồi quy là cách tóm tắt dữ liệu tốt hơn biểu đồ.',
      'Dữ liệu tâm lý học thường chia thành bốn dạng phân bố, mỗi dạng cần một cách tính hệ số tương quan riêng.',
    ],
    answer: 1,
    explain: 'Anscombe (1973) tạo bốn bộ dữ liệu có cùng các số liệu tóm tắt và cùng đường hồi quy nhưng vẽ ra rất khác nhau [[S-TK-09]]. Datasaurus đẩy ý này xa hơn [[S-TK-16]].',
  },

  // ===== Bài 2: Trung tâm và độ phân tán =====
  {
    id: 'tk-2-01', topic: t2, kind: 'kt',
    q: 'Trung vị (median) của bốn số 10, 4, 8, 6 là bao nhiêu?',
    options: [
      '6, số nhỏ thứ hai',
      '7, trung bình của hai số đứng giữa',
      '8, vì 8 là số đứng giữa khi viết theo thứ tự đề bài cho',
      '5',
    ],
    answer: 1,
    explain: 'Xếp thứ tự: 4, 6, 8, 10. Số lượng chẵn nên trung vị là trung bình của hai số giữa: (6 + 8) / 2 = 7. Ở đây trung bình cũng bằng 7 (tổng 28 chia 4).',
  },
  {
    id: 'tk-2-02', topic: t2, kind: 'th',
    q: 'Chín nhân viên (hư cấu) có lương 6, 7, 8, 8, 9, 10, 11, 12, 15 triệu. Thêm giám đốc lương 200 triệu. Điều gì xảy ra?',
    options: [
      'Trung vị tăng mạnh vì có thêm người, còn trung bình gần như đứng yên ở khoảng 9,6 triệu.',
      'Cả trung bình và trung vị đều tăng gấp ba.',
      'Yếu vị đổi thành 200.',
      'Trung bình từ khoảng 9,6 lên 28,6; trung vị chỉ từ 9 lên 9,5.',
    ],
    answer: 3,
    explain: 'Trung bình: 86/9 ≈ 9,56 rồi 286/10 = 28,6. Trung vị: người thứ 5 là 9, rồi trung bình của 9 và 10 là 9,5. Yếu vị vẫn là 8. Trung bình bị giá trị ngoại lai kéo mạnh, trung vị thì không.',
  },
  {
    id: 'tk-2-03', topic: t2, kind: 'kt',
    q: 'Nói gần đúng, độ lệch chuẩn (standard deviation) cho biết điều gì?',
    options: [
      'Khoảng cách giữa giá trị lớn nhất và nhỏ nhất.',
      'Tỉ lệ người có giá trị lệch khỏi mức bình thường.',
      'Con số trung bình của nhóm có thể sai lệch so với giá trị thật của tổng thể đến đâu.',
      'Mỗi giá trị thường cách trung bình bao xa.',
    ],
    answer: 3,
    explain: 'Độ lệch chuẩn là căn bậc hai của trung bình các bình phương độ lệch so với trung bình; ý nghĩa gần đúng là "mỗi giá trị thường cách trung bình bao xa". A là khoảng biến thiên.',
  },
  {
    id: 'tk-2-04', topic: t2, kind: 'kt',
    q: 'Năm điểm 4, 6, 7, 8, 10 có trung bình 7. Nếu chia cho số người (5), độ lệch chuẩn bằng bao nhiêu?',
    options: [
      '1,6',
      '6 điểm, vì 10 − 4 = 6',
      '2 điểm',
      '4 điểm',
    ],
    answer: 2,
    explain: 'Độ lệch: −3, −1, 0, 1, 3. Bình phương: 9, 1, 0, 1, 9, tổng 20. Chia 5 được phương sai 4; căn bậc hai được 2. (Nếu chia cho n − 1 = 4 thì được căn của 5, khoảng 2,24.) 6 là khoảng biến thiên; 4 là phương sai.',
  },
  {
    id: 'tk-2-05', topic: t2, kind: 'th',
    q: 'Bích (hư cấu) được 75 điểm bài A (lớp: trung bình 60, độ lệch chuẩn 15) và 7 điểm bài B (lớp: trung bình 6, độ lệch chuẩn 0,5). So với lớp, bài nào Bích nổi bật hơn?',
    options: [
      'Bài A, vì 75 lớn hơn 7.',
      'Bài B: z = (7 − 6) / 0,5 = 2, còn bài A chỉ có z = (75 − 60) / 15 = 1.',
      'Như nhau, vì cả hai đều trên trung bình.',
      'Không so được vì hai bài khác thang điểm.',
    ],
    answer: 1,
    explain: 'Bài A: (75 − 60) / 15 = 1. Bài B: (7 − 6) / 0,5 = 2. Điểm z đưa hai thang khác nhau về cùng đơn vị "số độ lệch chuẩn", nên so được; bài B nổi bật hơn so với lớp.',
  },
  {
    id: 'tk-2-06', topic: t2, kind: 'kt',
    q: 'Chiều cao một nhóm (số giả) có phân bố gần chuẩn, trung bình 165 cm, độ lệch chuẩn 6 cm. Khoảng nào chứa khoảng 95% số người?',
    options: [
      '159 đến 171 cm',
      'Từ 160 đến 170 cm, tức 165 ± 5',
      '147–183 cm',
      '153 đến 177 cm',
    ],
    answer: 3,
    explain: 'Theo quy tắc 68–95–99,7, khoảng 95% nằm trong hai độ lệch chuẩn: 165 ± 12, tức 153 đến 177 cm. 159–171 là một độ lệch chuẩn (khoảng 68%); 147–183 là ba (khoảng 99,7%).',
  },
  {
    id: 'tk-2-07', topic: t2, kind: 'kt',
    q: 'Bé được báo ở bách phân vị 70 về chiều cao so với trẻ cùng tuổi, cùng giới. Nghĩa là gì?',
    options: [
      'Khoảng 70% trẻ cùng nhóm thấp hơn hoặc bằng bé.',
      'Bé đã đạt được 70% chiều cao chuẩn của trẻ cùng tuổi.',
      'Bé cao hơn chiều cao trung bình của trẻ cùng tuổi 70 phần trăm.',
      'Bé có khoảng 70% khả năng sẽ cao hơn mức trung bình khi đến tuổi trưởng thành.',
    ],
    answer: 0,
    explain: 'Bách phân vị là phần trăm người trong nhóm so sánh có giá trị thấp hơn hoặc bằng. Nó không phải tỉ lệ phần trăm của một "chuẩn", không phải dự đoán, và tự nó không phải chẩn đoán.',
  },
  {
    id: 'tk-2-08', topic: t2, kind: 'th',
    q: 'Một bản tin (hư cấu): "Thu nhập bình quân của người làm nghề tự do là 20 triệu; một nửa số người được hỏi kiếm từ 12 triệu trở xuống." Suy luận nào hợp lý nhất?',
    options: [
      'Phân bố có thể lệch phải: một số ít người thu nhập rất cao kéo trung bình lên trên trung vị.',
      'Bản tin có lỗi tính toán vì trung bình và trung vị phải bằng nhau.',
      'Phân bố có thể lệch trái: nhiều người có thu nhập rất thấp đã kéo con số trung bình xuống dưới trung vị.',
      'Đa số người làm tự do kiếm khoảng 20 triệu.',
    ],
    answer: 0,
    explain: 'Trung bình (20) lớn hơn trung vị (12) là dấu hiệu lệch phải: đuôi dài phía số lớn kéo trung bình lên. Trung bình và trung vị chỉ gần bằng nhau khi phân bố gần đối xứng. Mức của người điển hình gần với trung vị hơn.',
  },

  // ===== Bài 3: Tương quan, hồi quy và những cái bẫy =====
  {
    id: 'tk-3-01', topic: t3, kind: 'kt',
    q: 'Giữa r = −0,7 và r = +0,4, tương quan nào chặt chẽ hơn?',
    options: [
      'r = −0,7, vì độ lớn khi bỏ dấu là 0,7 lớn hơn 0,4.',
      'r = +0,4, vì tương quan dương mạnh hơn.',
      'Như nhau, vì dấu khác nhau nên không so được.',
      'r = +0,4, vì −0,7 nhỏ hơn 0,4.',
    ],
    answer: 0,
    explain: 'Dấu của r cho biết chiều; độ lớn khi bỏ dấu cho biết mức chặt chẽ. 0,7 > 0,4 nên r = −0,7 chặt hơn, dù là tương quan âm.',
  },
  {
    id: 'tk-3-02', topic: t3, kind: 'kt',
    q: 'Một nghiên cứu (hư cấu) báo r = 0,6 giữa giờ tự học và điểm thi. Hệ số xác định r² bằng bao nhiêu, và nên hiểu thế nào?',
    options: [
      '0,6: giờ tự học quyết định 60% điểm của mỗi người.',
      '1,2: vì r² bằng hai lần r.',
      '0,36: cứ 100 người thì có khoảng 36 người mà điểm thi do chính giờ tự học gây ra.',
      '0,36: ở mức cả nhóm, khoảng 36% độ biến thiên của điểm đi cùng giờ tự học.',
    ],
    answer: 3,
    explain: '0,6 × 0,6 = 0,36. r² là con số về cả nhóm, không nói về từng người, không nói "bao nhiêu người", và không chứng minh nhân quả.',
  },
  {
    id: 'tk-3-03', topic: t3, kind: 'kt',
    q: 'Vì sao những người đạt điểm cao nhất ở lần thi thứ nhất thường có điểm thấp hơn ở lần thi thứ hai?',
    options: [
      'Vì họ chủ quan sau khi đạt điểm cao.',
      'Vì đề lần thi thứ hai thường được ra khó hơn.',
      'Vì điểm gồm năng lực và may rủi; phần may ở lần đầu thường không lặp lại.',
      'Vì sau mỗi lần thi, điểm của cả lớp dần co cụm lại, khoảng cách giữa người cao và người thấp hẹp đi.',
    ],
    answer: 2,
    explain: 'Hồi quy về trung bình: nhóm được chọn vì điểm cực cao thường có cả năng lực cao lẫn vận may; vận may không giữ được nên lần sau, tính trung bình, điểm gần trung bình hơn. Cả lớp không "dồn về giữa" vì lần nào cũng có người mới gặp may [[S-TK-11]].',
  },
  {
    id: 'tk-3-04', topic: t3, kind: 'th',
    q: 'Người hướng dẫn bay nhận thấy: khen một lần hạ cánh rất êm thì lần sau thường kém hơn; chê một lần hạ cánh rất tồi thì lần sau thường khá hơn. Theo Tversky và Kahneman, lời giải thích chính là gì?',
    options: [
      'Khen khiến học viên chủ quan và lơ là, còn chê khiến học viên tập trung và cố gắng hơn ở lần sau.',
      'Học viên giỏi bị áp lực khi được khen trước mặt người khác.',
      'Người hướng dẫn chấm điểm khắt khe hơn sau khi đã khen.',
      'Hồi quy về trung bình: lần rất tốt hay rất tồi có phần may rủi, lần sau thường gần mức thường.',
    ],
    answer: 3,
    explain: 'Tversky và Kahneman (1974) dùng ví dụ này để minh họa việc bỏ qua hồi quy về trung bình [[S-UD-03]]. Mẫu hình khen–tụt, chê–lên xuất hiện ngay cả khi lời khen chê không có tác dụng gì.',
  },
  {
    id: 'tk-3-05', topic: t3, kind: 'th',
    q: 'Một trường (hư cấu) thấy: ở cả hai ngành, nữ có tỉ lệ đỗ cao hơn nam; nhưng tính chung toàn trường, nữ có tỉ lệ đỗ thấp hơn nam. Lời giải thích hợp lý nhất là gì?',
    options: [
      'Nữ nộp nhiều hơn vào ngành khó đỗ, nên tỉ lệ chung của nữ bị kéo xuống.',
      'Có lỗi cộng số liệu, vì kết quả gộp toàn trường phải đi cùng chiều với kết quả của từng ngành.',
      'Trường thiên vị nam ở khâu tổng hợp kết quả.',
      'Số nữ nộp đơn quá ít nên tỉ lệ không đáng tin.',
    ],
    answer: 0,
    explain: 'Đây là nghịch lý Simpson: ngành (biến thứ ba) liên quan đến cả giới (ai nộp vào đâu) lẫn khả năng đỗ. Bickel và cộng sự (1975) giải thích số liệu Berkeley theo cách này [[S-TK-08]].',
  },
  {
    id: 'tk-3-06', topic: t3, kind: 'th',
    q: 'Một công ty (hư cấu) chỉ tuyển người có điểm phỏng vấn từ 9/10 trở lên. Trong số nhân viên, điểm phỏng vấn gần như không tương quan với hiệu quả làm việc. Kết luận nào thận trọng nhất?',
    options: [
      'Phỏng vấn không dự đoán được hiệu quả làm việc, nên bỏ phỏng vấn.',
      'Chỉ có người điểm cao (giới hạn khoảng), nên tương quan trông yếu hơn so với mọi ứng viên.',
      'Người điểm phỏng vấn cao làm việc kém hơn người điểm thấp.',
      'Cần thêm nhân viên vào mẫu để r tăng lên.',
    ],
    answer: 1,
    explain: 'Giới hạn khoảng: những người điểm thấp, nơi phỏng vấn có thể phân biệt rõ nhất, không có trong dữ liệu. Tương quan trong một nhóm đã chọn lọc có thể yếu hơn nhiều so với cả tổng thể ứng viên.',
  },
  {
    id: 'tk-3-07', topic: t3, kind: 'kt',
    q: 'Điểm giữa kỳ và cuối kỳ có r = 0,5 (số giả). Một học sinh có điểm giữa kỳ z = 2. Dự đoán tốt nhất cho điểm z cuối kỳ là bao nhiêu?',
    options: [
      'z = 2, giữ nguyên như giữa kỳ',
      'z = 1',
      '0',
      'z = 0,5',
    ],
    answer: 1,
    explain: 'Khi cả hai biến đổi sang điểm z, điểm z dự đoán = r × điểm z gốc = 0,5 × 2 = 1: vẫn trên trung bình nhưng gần trung bình hơn. Chỉ khi r = 1 dự đoán mới bằng 2; khi r = 0 dự đoán là 0.',
  },
];
