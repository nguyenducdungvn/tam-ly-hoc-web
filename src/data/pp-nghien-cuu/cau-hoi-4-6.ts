// Câu tự kiểm tra Học phần 4, chủ đề 4–6. Mỗi chủ đề >= 5 câu, >= 2 câu tình huống (kind 'th').
// topic là slug bài giảng trong src/content/pp-nghien-cuu/. Đáp án: chỉ số (0 = A) trong options.
// Có thể dùng [[S-PP-xx]], [[S-NM-xx]], [[S-SH-xx]], [[S-PD-xx]] trong giải thích.
// Nhân vật trong câu tình huống là hư cấu.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t4 = '04-thuc-nghiem';
const t5 = '05-dao-duc-nghien-cuu-voi-con-nguoi';
const t6 = '06-tai-lap-khoa-hoc-mo-va-doc-bai-bao';

export const questions: Question[] = [
  // ===== Bài 4: Thực nghiệm =====
  {
    id: 'pp-4-1', topic: t4, kind: 'kt',
    q: 'Trong một thực nghiệm, biến độc lập là gì?',
    options: [
      'Kết quả được đo để xem có thay đổi hay không.',
      'Yếu tố nhà nghiên cứu chủ động thay đổi giữa các nhóm.',
      'Một yếu tố lẫn vào, thay đổi cùng lúc với điều đang được thử.',
      'Đặc điểm của người tham gia mà nhà nghiên cứu ghi lại trước khi bắt đầu thử.',
    ],
    answer: 1,
    explain: 'Biến độc lập là cái nhà nghiên cứu "vặn"; kết quả được đo là biến phụ thuộc; yếu tố lẫn vào cùng lúc là biến nhiễu. Đây là khái niệm phương pháp cơ bản [[S-NM-02]].',
  },
  {
    id: 'pp-4-2', topic: t4, kind: 'kt',
    q: 'Vì sao phân nhóm ngẫu nhiên (bốc thăm) giúp kết luận về nhân quả?',
    options: [
      'Vì nó giúp mẫu nghiên cứu đại diện cho dân số của cả một quốc gia hay một vùng.',
      'Vì nhờ nó hai nhóm giống hệt nhau, nên khỏi cần đến nhóm đối chứng nữa.',
      'Vì các đặc điểm, kể cả cái không đo được, có xu hướng chia đều giữa các nhóm.',
      'Vì người tham gia sẽ không đoán được mình ở nhóm nào trong suốt nghiên cứu.',
    ],
    answer: 2,
    explain: 'Bốc thăm làm các đặc điểm (kể cả đặc điểm không biết đến) có xu hướng chia đều, nên khác biệt về kết quả khó đổ cho biến nhiễu. Nó không làm hai nhóm giống hệt (nhóm nhỏ vẫn có thể lệch do may rủi), và khác với mẫu ngẫu nhiên (giúp mẫu giống tổng thể). Không cho người tham gia biết mình ở nhóm nào là làm mù, một kỹ thuật khác.',
  },
  {
    id: 'pp-4-3', topic: t4, kind: 'th',
    q: 'Anh K. (nhân vật hư cấu) thấy học sinh tự đăng ký câu lạc bộ chạy bộ có điểm cao hơn các bạn khác và kết luận "chạy bộ làm học giỏi". Vấn đề chính của kết luận này là gì?',
    options: [
      'Học sinh tự chọn tham gia, nên những em vốn chăm, nề nếp có thể dồn vào nhóm chạy bộ.',
      'Chạy bộ buổi sáng làm học sinh mệt, nên điểm thật ra phải thấp hơn mới hợp lý.',
      'Điểm trung bình môn không phải là thước đo có thể dùng trong nghiên cứu khoa học.',
      'Anh K. dạy thể dục, không dạy môn văn hóa, nên không được phép nghiên cứu điểm học tập.',
    ],
    answer: 0,
    explain: 'Khi người tham gia tự chọn nhóm, những đặc điểm như tính nề nếp, giờ ngủ, sự quan tâm của gia đình có thể dồn về một nhóm: đó là biến nhiễu. Muốn kết luận nhân quả cần phân nhóm ngẫu nhiên (minh họa bốc thăm trong bài 4).',
  },
  {
    id: 'pp-4-4', topic: t4, kind: 'th',
    q: 'Một nhóm thử một ứng dụng luyện trí nhớ, có nhóm dùng ứng dụng thật và nhóm dùng bản giả. Người chấm bài kiểm tra trí nhớ biết ai thuộc nhóm nào. Theo bài học từ con ngựa Hans, nên sửa thế nào?',
    options: [
      'Bỏ nhóm dùng bản giả đi để tiết kiệm chi phí và thời gian.',
      'Cho người tham gia biết rõ mình đang dùng bản thật hay bản giả.',
      'Để chính người thiết kế ứng dụng chấm bài vì họ hiểu ứng dụng nhất.',
      'Để người chấm không biết ai ở nhóm nào cho đến khi chấm xong.',
    ],
    answer: 3,
    explain: 'Con ngựa Hans chỉ trả lời đúng khi người hỏi biết đáp án: người biết có thể vô tình làm lộ [[S-PP-06]]. Làm mù người chấm (tiến tới mù đôi) giúp chặn kỳ vọng lọt vào kết quả [[S-PP-05]]. Người thiết kế ứng dụng là người có kỳ vọng mạnh nhất.',
  },
  {
    id: 'pp-4-5', topic: t4, kind: 'kt',
    q: 'Levitt và List (2011) phân tích lại dữ liệu gốc của các thí nghiệm chiếu sáng ở nhà máy Hawthorne. Họ thấy gì?',
    options: [
      'Năng suất tăng mạnh mỗi khi ánh sáng thay đổi, xác nhận câu chuyện quen thuộc.',
      'Dữ liệu không ủng hộ rõ câu chuyện "bị quan sát thì làm tốt hơn" như vẫn kể.',
      'Công nhân làm kém đi rõ rệt khi biết mình đang được các nhà nghiên cứu theo dõi.',
      'Ánh sáng mạnh là nguyên nhân chính làm tăng năng suất lao động trong nhà máy.',
    ],
    answer: 1,
    explain: 'Dữ liệu gốc không ủng hộ rõ "hiệu ứng Hawthorne" như vẫn được kể [[S-PP-07]]. Vì vậy không nên trình bày hiệu ứng này như một kết quả vững; bài học phương pháp (nhóm đối chứng cũng cần được chú ý như nhóm thực nghiệm) vẫn còn giá trị.',
  },
  {
    id: 'pp-4-6', topic: t4, kind: 'th',
    q: 'Một thí nghiệm rất chặt chẽ (phân nhóm ngẫu nhiên, mù đôi) làm với 80 sinh viên đại học ở Mỹ, trong phòng thí nghiệm 15 phút. Chị D. (nhân vật hư cấu) muốn áp dụng ngay cho công nhân một nhà máy ở Bình Dương. Câu hỏi nào cần đặt ra trước tiên?',
    options: [
      'Hiệu lực ngoại: kết quả có còn đúng với người khác, hoàn cảnh khác không.',
      'Hiệu lực nội: trong thí nghiệm, có đúng biến độc lập gây ra kết quả không.',
      'Thí nghiệm có dùng giả dược dạng viên thuốc như trong nghiên cứu y học không.',
      'Người tham gia có biết trước tên của người làm thí nghiệm hay không.',
    ],
    answer: 0,
    explain: 'Thiết kế chặt chẽ cho hiệu lực nội cao, nhưng sinh viên Mỹ trong phòng thí nghiệm ngắn khác xa công nhân Việt Nam trong ca làm việc thật. Đó là câu hỏi hiệu lực ngoại, gần với giới hạn mẫu WEIRD [[S-NM-11]].',
  },
  {
    id: 'pp-4-7', topic: t4, kind: 'kt',
    q: 'So với nghiên cứu tài xế taxi London, điều gì trong thử nghiệm của Erickson và cộng sự (2011) với 120 người lớn tuổi cho phép nói mạnh hơn về chiều nhân quả?',
    options: [
      'Mẫu gồm người lớn tuổi thay vì tài xế còn đang đi làm.',
      'Nghiên cứu dùng máy chụp não, còn nghiên cứu taxi chỉ dùng bảng hỏi tự báo cáo.',
      'Kết quả được đăng trên một tạp chí có uy tín và được nhiều người trích dẫn.',
      'Người tham gia được phân ngẫu nhiên vào nhóm tập aerobic hoặc nhóm đối chứng.',
    ],
    answer: 3,
    explain: 'Erickson và cộng sự phân ngẫu nhiên 120 người lớn tuổi; nhóm tập aerobic có hồi hải mã trước lớn hơn khoảng 2% sau khoảng một năm, nhóm đối chứng giảm [[S-SH-32]]. Nghiên cứu taxi chỉ cho thấy tương quan [[S-SH-09]] (và cũng dùng chụp não). Uy tín tạp chí không thay được thiết kế.',
  },

  // ===== Bài 5: Đạo đức nghiên cứu với con người =====
  {
    id: 'pp-5-1', topic: t5, kind: 'kt',
    q: 'Báo cáo Belmont (1979) nêu ba nguyên tắc nào?',
    options: [
      'Bảo mật, ẩn danh, giải thích sau nghiên cứu.',
      'Khách quan, trung thực, công bố đầy đủ kết quả.',
      'Tự nguyện, miễn phí, có phê duyệt của nhà nước.',
      'Tôn trọng con người, hành thiện, công bằng.',
    ],
    answer: 3,
    explain: 'Ba nguyên tắc của Báo cáo Belmont là tôn trọng con người, hành thiện (làm lợi, tránh hại), công bằng; ứng với xin đồng ý có hiểu biết, cân nhắc rủi ro và lợi ích, chọn người tham gia công bằng [[S-PP-10]].',
  },
  {
    id: 'pp-5-2', topic: t5, kind: 'kt',
    q: 'Theo dòng thời gian của CDC, điều nào mô tả đúng nghiên cứu Tuskegee?',
    options: [
      'Nghiên cứu kéo dài vài tháng và được dừng ngay khi penicillin trở thành điều trị chuẩn.',
      'Người tham gia được giải thích đầy đủ và ký đồng ý, nhưng sau đó không được trả tiền.',
      'Kéo dài 1932–1972; người mắc bệnh không được cho penicillin dù đã là điều trị chuẩn.',
      'Là một thí nghiệm tâm lý học về sự vâng lời, làm với sinh viên ở một trường đại học.',
    ],
    answer: 2,
    explain: 'Nghiên cứu Tuskegee kéo dài 1932–1972 với 600 người đàn ông da đen (399 mắc bệnh, 201 không); không xin đồng ý; penicillin là điều trị chuẩn từ 1943 nhưng không được cho; dừng sau khi báo chí đưa tin; Tổng thống Hoa Kỳ xin lỗi năm 1997 [[S-PP-13]].',
  },
  {
    id: 'pp-5-3', topic: t5, kind: 'th',
    q: 'Chị D. (nhân vật hư cấu) làm khảo sát mức căng thẳng trong công ty. Giám đốc muốn bảng hỏi ghi họ tên để "biết ai căng thẳng mà báo lên". Cách làm nào phù hợp nhất với bài học?',
    options: [
      'Giữ họ tên nhưng hứa miệng với nhân viên là sẽ không ai xem câu trả lời.',
      'Làm ẩn danh, nói rõ mục đích và quyền bỏ qua câu hỏi, chỉ báo cáo kết quả gộp.',
      'Yêu cầu nhân viên nộp bảng hỏi kèm báo cáo tuần cho đủ số liệu, vì khảo sát nội bộ không cần xin phép.',
      'Để trưởng phòng phỏng vấn trực tiếp từng người, ghi lại rồi gửi danh sách cho giám đốc.',
    ],
    answer: 1,
    explain: 'Tôn trọng con người và hành thiện: nói rõ mục đích, cho quyền từ chối, giảm rủi ro cho người trả lời [[S-PP-10]] [[S-PP-12]]. Với chuyện nhạy cảm, hỏi ẩn danh còn giúp giảm thiên lệch mong muốn xã hội, nên dữ liệu đáng tin hơn [[S-PP-04]].',
  },
  {
    id: 'pp-5-4', topic: t5, kind: 'th',
    q: 'Một bài đăng trên mạng viết: "Thí nghiệm nhà tù Stanford chứng minh ai được trao quyền cũng tự biến thành kẻ tàn ác." Nhận xét nào phù hợp với bài học?',
    options: [
      'Đúng, vì thí nghiệm đã phải dừng sớm, chứng tỏ hành vi tàn ác xuất hiện rất nhanh và tự phát ở người bình thường.',
      'Đúng, nhưng chỉ áp dụng cho sinh viên nam ở Mỹ vào thời điểm đó.',
      'Không dùng được làm bằng chứng như vậy: người đóng cai ngục đã được hướng dẫn cách hành xử.',
      'Sai, vì thí nghiệm chưa từng được làm; đó là một câu chuyện hư cấu.',
    ],
    answer: 2,
    explain: 'Phân tích tư liệu lưu trữ của Le Texier cho thấy người đóng vai cai ngục được hướng dẫn và chịu kỳ vọng của người làm thí nghiệm [[S-PP-09]]. Vì vậy thí nghiệm không thể dùng làm bằng chứng rằng con người tự trở nên tàn ác. Thí nghiệm có thật, nhưng cách kể phổ biến cần được xem lại.',
  },
  {
    id: 'pp-5-5', topic: t5, kind: 'kt',
    q: 'Theo quy tắc đạo đức của APA (mục 8.07), lừa dối trong nghiên cứu chỉ được chấp nhận khi nào?',
    options: [
      'Khi thật cần, không có cách khác, không gây căng thẳng nặng, và được giải thích sau.',
      'Khi người làm nghiên cứu thấy lừa dối giúp thu dữ liệu nhanh và rẻ hơn nhiều.',
      'Khi người tham gia đã ký giấy đồng ý từ trước, dù chưa được nói gì về mục đích nghiên cứu.',
      'Khi nghiên cứu làm qua mạng, người tham gia không gặp trực tiếp nhà nghiên cứu.',
    ],
    answer: 0,
    explain: 'Mục 8.07: chỉ lừa dối khi cần cho câu hỏi có giá trị và không có cách khác; không lừa dối về điều có thể gây đau đớn thể chất hay căng thẳng nặng; giải thích sự thật càng sớm càng tốt (8.08, giải thích sau nghiên cứu) [[S-PP-12]].',
  },
  {
    id: 'pp-5-6', topic: t5, kind: 'kt',
    q: 'Thông tư 43/2024/TT-BYT của Bộ Y tế quy định về điều gì?',
    options: [
      'Thành lập, tổ chức và hoạt động của Hội đồng đạo đức trong nghiên cứu y sinh học.',
      'Yêu cầu các khảo sát trong gia đình và cơ quan phải được hội đồng xét duyệt.',
      'Cách chấm điểm các bài trắc nghiệm tâm lý trong trường phổ thông.',
      'Đạo đức nghề nghiệp của nhà báo khi đưa tin về nghiên cứu khoa học.',
    ],
    answer: 0,
    explain: 'Thông tư 43/2024/TT-BYT (ban hành 12/12/2024, hiệu lực 01/02/2025) quy định về Hội đồng đạo đức trong nghiên cứu y sinh học [[S-PP-14]]. Phạm vi là nghiên cứu y sinh học; khảo sát nhỏ trong nhà hay cơ quan không thuộc diện này, nhưng các nguyên tắc đạo đức vẫn nên áp dụng.',
  },
  {
    id: 'pp-5-7', topic: t5, kind: 'th',
    q: 'Bác L. (nhân vật hư cấu) nhận cuộc gọi mời "tham gia khảo sát sức khỏe người cao tuổi"; người gọi xin số căn cước và đề nghị chuyển "phí tham gia". Theo bài, bác nên làm gì?',
    options: [
      'Đồng ý ngay, vì tham gia nghiên cứu khoa học là việc tốt cho xã hội.',
      'Đọc số căn cước nhưng chưa chuyển tiền, chờ họ gửi giấy mời qua bưu điện.',
      'Chuyển trước một nửa phí để giữ chỗ, phần còn lại trả khi khảo sát xong.',
      'Dừng lại, không đưa thông tin hay tiền, và hỏi người nhà trước.',
    ],
    answer: 3,
    explain: 'Nghiên cứu đúng nghĩa phải nói rõ mục đích, cho quyền từ chối và rút lui, giữ bí mật [[S-PP-12]]; đòi giấy tờ tùy thân hay tiền là dấu hiệu đáng ngờ (nhận định chung). Dừng lại và hỏi người thân là cách an toàn.',
  },

  // ===== Bài 6: Tái lặp, khoa học mở và cách đọc một bài báo =====
  {
    id: 'pp-6-1', topic: t6, kind: 'kt',
    q: 'Dự án làm lại 100 nghiên cứu tâm lý học của Open Science Collaboration (2015) cho thấy gì?',
    options: [
      'Các kết quả gốc lặp lại với độ lớn tương đương, khẳng định độ tin cậy của ngành.',
      'Tỉ lệ nghiên cứu làm lại cho kết quả có ý nghĩa thấp hơn nhiều so với nghiên cứu gốc.',
      'Phần lớn nghiên cứu gốc là gian lận có chủ ý của các tác giả.',
      'Tâm lý học không phải khoa học thực nghiệm, nên các trường cần ngừng dạy phương pháp nghiên cứu.',
    ],
    answer: 1,
    explain: 'Tỉ lệ nghiên cứu làm lại cho kết quả có ý nghĩa thấp hơn nhiều so với nghiên cứu gốc [[S-NM-10]]. Điều đó không có nghĩa là gian lận hay "tâm lý học toàn sai"; nó cho thấy một kết quả đơn lẻ cần được làm lại trước khi coi là chắc chắn.',
  },
  {
    id: 'pp-6-2', topic: t6, kind: 'kt',
    q: 'Tiền đăng ký (preregistration) là gì?',
    options: [
      'Đăng ký tên tác giả với tạp chí trước khi gửi bài để được ưu tiên đăng nhanh.',
      'Đăng ký người tham gia từ trước, để chắc chắn đủ cỡ mẫu.',
      'Viết và lưu câu hỏi, giả thuyết, kế hoạch phân tích trước khi thấy kết quả.',
      'Nộp dữ liệu thô cho cơ quan nhà nước trước khi công bố kết quả nghiên cứu.',
    ],
    answer: 2,
    explain: 'Tiền đăng ký giúp tách dự đoán (nói trước) khỏi giải thích sau (nhìn dữ liệu rồi mới kể chuyện) [[S-PP-16]]. Nó không cấm khám phá dữ liệu, chỉ yêu cầu gọi đúng tên phần nào là khám phá.',
  },
  {
    id: 'pp-6-3', topic: t6, kind: 'th',
    q: 'Một nhóm đo 15 chỉ số sức khỏe tinh thần; chỉ 1 chỉ số cho khác biệt "có ý nghĩa", và bài báo chỉ nhắc đến chỉ số đó. Điều đáng lo nhất là gì?',
    options: [
      'Đo 15 chỉ số là quá ít, cần đo khoảng 100 chỉ số thì kết quả mới đáng tin cậy.',
      'Chỉ số có ý nghĩa chắc là phát hiện thật, nên 14 chỉ số kia không cần nhắc đến.',
      'Bài báo nên bỏ cả chỉ số có ý nghĩa đó đi để khỏi bị nghi ngờ là gian lận.',
      'Chỉ số ấy có thể "lọt" qua ngưỡng do may rủi, vì thử nhiều mà chỉ báo cáo cái đẹp.',
    ],
    answer: 3,
    explain: 'Thử nhiều thước đo rồi chỉ báo cáo cái "có ý nghĩa" là một lối rẽ trong khu vườn nhiều lối rẽ; linh hoạt không công khai như vậy làm tăng dương tính giả [[S-PP-15]]. Minh họa "nhiều lối rẽ" trong bài cho thấy điều này với dữ liệu giả. Cách đúng là báo cáo đủ 15 chỉ số và nói trước sẽ đo gì.',
  },
  {
    id: 'pp-6-4', topic: t6, kind: 'th',
    q: 'Thông cáo của một trường viết "ăn sáng giúp trẻ học giỏi", dựa trên một nghiên cứu chỉ thấy trẻ ăn sáng đều có điểm cao hơn. Đây là kiểu phóng đại nào Sumner và cộng sự (2014) đã ghi nhận?',
    options: [
      'Suy từ nghiên cứu trên động vật sang con người.',
      'Biến một kết quả tương quan thành câu nói nhân quả.',
      'Báo sai số người tham gia trong nghiên cứu gốc.',
      'Dùng mẫu WEIRD để khái quát sang các nước khác.',
    ],
    answer: 1,
    explain: 'Trong 462 thông cáo của 20 đại học Anh, 33% biến tương quan thành nhân quả, 36% suy từ động vật sang người, 40% có lời khuyên phóng đại; tin báo phóng đại nhiều hơn khi thông cáo đã phóng đại [[S-PP-19]]. "Đi cùng" (tương quan) khác "giúp" (nhân quả).',
  },
  {
    id: 'pp-6-5', topic: t6, kind: 'kt',
    q: 'Theo Button và cộng sự (2013), khi một nghiên cứu mẫu nhỏ có tìm ra kết quả, điều gì hay xảy ra?',
    options: [
      'Kết quả đáng tin hơn vì mẫu nhỏ dễ kiểm soát hơn mẫu lớn trong phòng thí nghiệm.',
      'Độ lớn hiệu ứng thường bị đánh giá thấp, nên cần nhân đôi con số khi đọc.',
      'Độ lớn hiệu ứng báo cáo thường bị phóng đại và kết quả khó lặp lại.',
      'Kết quả chỉ đúng với người tham gia, nhưng độ lớn hiệu ứng thì rất chính xác.',
    ],
    answer: 2,
    explain: 'Mẫu nhỏ, lực thống kê thấp làm độ lớn hiệu ứng bị phóng đại và kết quả khó lặp lại [[S-PP-21]]. Vì vậy những nghiên cứu thú vị nhưng mẫu nhỏ (như tập tung hứng [[S-SH-10]]) nên được đọc như gợi ý.',
  },
  {
    id: 'pp-6-6', topic: t6, kind: 'th',
    q: 'Bác L. (nhân vật hư cấu) chia sẻ tin "ngủ trưa giảm 50% nguy cơ đãng trí". Tin không nói có ai được bốc thăm vào nhóm ngủ trưa hay không. Có thể suy ra điều gì?',
    options: [
      'Nhiều khả năng đây là nghiên cứu tương quan, nên chưa nói được ngủ trưa gây ra giảm đãng trí.',
      'Đây là một thực nghiệm mù đôi, vì người tham gia ngủ ở nhà nên không biết mình đang được nhà khoa học theo dõi.',
      'Con số 50% đủ lớn để chứng minh nhân quả mà không cần nhóm đối chứng.',
      'Tin chưa đáng tin chỉ vì nghiên cứu không do nhà khoa học Việt Nam thực hiện.',
    ],
    answer: 0,
    explain: 'Không ai bốc thăm bắt người ta ngủ trưa nhiều năm, nên nhiều khả năng là tương quan: người ngủ trưa được có thể khác người không ngủ ở nhiều mặt (tuổi, công việc, sức khỏe). Đây là câu hỏi "liên quan hay gây ra?" trong danh sách của bài 6. Quốc tịch nhà khoa học không quyết định độ tin cậy.',
  },
  {
    id: 'pp-6-7', topic: t6, kind: 'kt',
    q: 'Điểm khác biệt chính của báo cáo đăng ký trước (registered report) là gì?',
    options: [
      'Tác giả được sửa giả thuyết sau khi xem kết quả để bài báo mạch lạc hơn.',
      'Bài báo được đăng miễn phí, không cần qua phản biện của nhà khoa học khác.',
      'Nhà báo được đọc kết quả trước khi bài báo khoa học chính thức ra mắt.',
      'Tạp chí xem xét và chấp nhận kế hoạch nghiên cứu trước khi có kết quả.',
    ],
    answer: 3,
    explain: 'Với báo cáo đăng ký trước, tạp chí duyệt kế hoạch trước khi có kết quả [[S-PP-18]], nên quyết định đăng không phụ thuộc vào việc kết quả có "đẹp" hay không. Sửa giả thuyết sau khi xem kết quả là điều hình thức này muốn tránh.',
  },
  {
    id: 'pp-6-8', topic: t6, kind: 'kt',
    q: 'Nên hiểu bài "Vì sao phần lớn kết quả nghiên cứu đã công bố là sai" của Ioannidis (2005) như thế nào?',
    options: [
      'Là phép đo trực tiếp cho thấy hơn một nửa số nghiên cứu y học đã công bố là sai.',
      'Là lý do để thôi đọc nghiên cứu khoa học và dựa vào kinh nghiệm bản thân.',
      'Là bài luận gây tranh luận, nêu điều kiện làm kết quả kém tin cậy.',
      'Là một dự án tái lặp lớn, làm lại hàng trăm nghiên cứu tâm lý học.',
    ],
    answer: 2,
    explain: 'Đây là bài luận dựa trên mô phỏng: kết quả kém tin cậy hơn khi mẫu nhỏ, hiệu ứng nhỏ, thiết kế linh hoạt, có lợi ích liên quan. Bài gây tranh luận, nên được dùng như một quan điểm, không phải số đo [[S-PP-20]]. Dự án làm lại 100 nghiên cứu là của Open Science Collaboration [[S-NM-10]].',
  },
];
