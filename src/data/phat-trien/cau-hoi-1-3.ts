// Câu tự kiểm tra Học phần 2 (Tâm lý học phát triển suốt đời), chủ đề 1–3.
// Cùng cấu trúc với src/data/nhap-mon-cau-hoi.ts. kind 'th' = câu tình huống (vận dụng).
// topic là slug bài trong src/content/phat-trien/. Đáp án: chỉ số (0 = A) trong options.
// Kiểm tỉ lệ đáp án đúng là phương án dài nhất: npm run dem-dap-an -- src/data/phat-trien/cau-hoi-1-3.ts
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t1 = '01-phat-trien-suot-doi-la-gi';
const t2 = '02-thai-ky-so-sinh-va-nhung-nam-dau';
const t3 = '03-tuoi-mam-non-va-tuoi-di-hoc';

export const questions: Question[] = [
  // ===== Bài 1: Phát triển suốt đời là gì =====
  {
    id: 'pq1-1', topic: t1, kind: 'kt',
    q: 'Theo quan điểm phát triển suốt đời của Baltes, phát hiện nào sau đây là đúng?',
    options: [
      'Phát triển chủ yếu diễn ra trước 18 tuổi, sau đó con người chỉ giữ nguyên rồi suy giảm dần.',
      'Tuổi trẻ là đỉnh cao, mọi lứa tuổi khác được đo bằng khoảng cách so với đỉnh ấy.',
      'Ở mọi lứa tuổi đều có cả được và mất.',
      'Tuổi già chỉ có mất mát, không còn gì để phát triển thêm.',
    ],
    answer: 2,
    explain: 'Baltes nhấn mạnh phát triển kéo dài cả đời và luôn là sự kết hợp giữa được và mất ở mọi lứa tuổi; không có lứa tuổi nào là "đỉnh" duy nhất [[S-PD-02]].',
  },
  {
    id: 'pq1-2', topic: t1, kind: 'kt',
    q: 'Trong mô hình sinh thái của Bronfenbrenner, mối liên hệ giữa gia đình và trường học của một đứa trẻ (ví dụ bố mẹ trao đổi với cô giáo) thuộc vòng nào?',
    options: [
      'Trung hệ (mesosystem).',
      'Vi hệ (microsystem), vì cả gia đình và trường đều là nơi trẻ tiếp xúc hằng ngày.',
      'Vĩ hệ (macrosystem).',
      'Ngoại hệ (exosystem), vì trẻ không trực tiếp tham gia cuộc trao đổi.',
    ],
    answer: 0,
    explain: 'Vi hệ là từng môi trường trẻ trực tiếp tiếp xúc; mối liên hệ giữa các vi hệ với nhau (nhà và trường) là trung hệ [[S-PD-04]].',
  },
  {
    id: 'pq1-3', topic: t1, kind: 'th',
    q: 'Một nghiên cứu đo trí nhớ của nhóm 25 tuổi và nhóm 70 tuổi trong cùng một tháng, thấy nhóm 70 tuổi làm kém hơn, rồi kết luận "tuổi tác làm giảm trí nhớ chừng ấy". Vấn đề lớn nhất của kết luận này là gì?',
    options: [
      'Nghiên cứu theo dõi dọc luôn cho kết quả sai nên không nên dùng.',
      'Mẫu có cả nam và nữ, nên mọi khác biệt giữa hai nhóm tuổi đều chỉ là do giới tính chứ không liên quan đến tuổi hay thế hệ.',
      'Hai nhóm chỉ cách nhau 45 tuổi, quá ngắn để thấy thay đổi.',
      'Đây là thiết kế cắt ngang: khác biệt có thể do thế hệ (học vấn, điều kiện sống), không chỉ do tuổi.',
    ],
    answer: 3,
    explain: 'Thiết kế cắt ngang so sánh các nhóm tuổi khác nhau cùng lúc, nên trộn lẫn tác động của tuổi với khác biệt đoàn hệ. Nghiên cứu Seattle cho thấy kết quả cắt ngang và theo dõi dọc có thể khác nhau [[S-PD-19]].',
  },
  {
    id: 'pq1-4', topic: t1, kind: 'th',
    q: 'Bố của anh Tuấn hơn 70 tuổi, nói "già rồi, học dùng điện thoại làm gì". Nhận xét nào phù hợp nhất với quan điểm phát triển suốt đời?',
    options: [
      'Đúng vậy, sau 60 tuổi não không thể học thêm điều gì mới nữa.',
      'Tính dẻo vẫn còn ở tuổi già; cách học có thể cần điều chỉnh, và việc có học hay không là lựa chọn của ông.',
      'Ông nên bị bắt học mỗi tối cho đến khi thành thạo, vì học là bắt buộc.',
      'Chỉ người có gen tốt mới học được khi về già, nên không cần thử.',
    ],
    answer: 1,
    explain: 'Baltes coi tính dẻo là đặc điểm của mọi lứa tuổi, dù giới hạn của nó thay đổi theo tuổi [[S-PD-02]]. Tôn trọng lựa chọn của người cao tuổi cũng là điều bài nhấn mạnh.',
  },
  {
    id: 'pq1-5', topic: t1, kind: 'kt',
    q: 'Một em 13 tuổi ở Việt Nam được gọi theo những cách nào dưới đây là đúng?',
    options: [
      'Vừa là trẻ em theo Luật Trẻ em, vừa là vị thành niên theo WHO.',
      'Chỉ là vị thành niên, vì đã qua tuổi trẻ em theo mọi định nghĩa của luật.',
      'Chỉ là trẻ em, vì WHO bắt đầu tính tuổi vị thành niên từ 15.',
      'Là người thành niên theo cả luật Việt Nam và WHO.',
    ],
    answer: 0,
    explain: 'Luật Trẻ em 2016: trẻ em là người dưới 16 tuổi [[S-PD-30]]; WHO: vị thành niên là 10–19 tuổi [[S-ND-08]]. Hai mốc phục vụ mục đích khác nhau và đều là quy ước.',
  },
  {
    id: 'pq1-6', topic: t1, kind: 'th',
    q: 'Trong bữa cơm, cô Hương nói: "Con bé cứng đầu là do gen nhà nội", chú Bình cãi: "Không, là do bà chiều quá." Theo cách nhìn của tâm lý học phát triển hiện nay, nên hiểu thế nào?',
    options: [
      'Cô Hương đúng, vì tính cách hoàn toàn do di truyền quyết định từ lúc sinh ra.',
      'Chú Bình đúng, vì trẻ con như tờ giấy trắng, người lớn vẽ gì thành nấy.',
      'Bẩm sinh và môi trường cùng tác động, đan vào nhau.',
      'Không thể nói gì, vì tâm lý học chưa từng bàn về chuyện này.',
    ],
    answer: 2,
    explain: 'Các giáo trình phát triển hiện nay trình bày bẩm sinh và môi trường cùng tác động và ảnh hưởng lẫn nhau; câu hỏi "gen hay nuôi dạy" thường được thay bằng "chúng phối hợp thế nào" [[S-PD-01]]. Đây là nhận định chung của giáo trình.',
  },

  // ===== Bài 2: Thai kỳ, sơ sinh và những năm đầu =====
  {
    id: 'pq2-1', topic: t2, kind: 'kt',
    q: 'Khái niệm "giao bóng – đỡ bóng" (serve and return) mô tả điều gì?',
    options: [
      'Một bài tập thể dục cho trẻ dưới 3 tuổi để phát triển vận động tinh của bàn tay.',
      'Vòng tương tác qua lại: trẻ phát tín hiệu, người lớn để ý và đáp lại.',
      'Cách cho trẻ chơi bóng để luyện phản xạ sớm.',
      'Phương pháp dạy trẻ thuộc chữ cái trước khi biết nói.',
    ],
    answer: 1,
    explain: 'Theo Center on the Developing Child (Harvard), trẻ "giao bóng" bằng ánh mắt, tiếng bập bẹ, cử chỉ; người lớn "đỡ bóng" bằng cách đáp lại. Những vòng qua lại ấy giúp xây kết nối thần kinh, ngôn ngữ và kỹ năng xã hội [[S-PD-09]].',
  },
  {
    id: 'pq2-2', topic: t2, kind: 'kt',
    q: 'Thí nghiệm của Harlow với khỉ con và hai "mẹ" nhân tạo gợi ý điều gì?',
    options: [
      'Khỉ con gắn với "mẹ" nào cho sữa, bất kể chất liệu.',
      'Khỉ con không cần "mẹ" nào nếu được cho ăn đầy đủ và đúng giờ.',
      'Gắn bó chỉ hình thành ở loài người, không có ở loài khỉ.',
      'An ủi tiếp xúc quan trọng hơn việc chỉ được cho ăn.',
    ],
    answer: 3,
    explain: 'Khỉ con dành phần lớn thời gian bám "mẹ" bọc vải, kể cả khi sữa ở "mẹ" dây thép; Harlow cho rằng an ủi tiếp xúc quan trọng hơn chỉ cho ăn [[S-PD-07]]. Ngày nay thí nghiệm này bị phê phán về đạo đức với động vật.',
  },
  {
    id: 'pq2-3', topic: t2, kind: 'th',
    q: 'Bé Su 9 tháng, khi bà lấy khăn che con gấu bông, bé lật khăn ra tìm. Theo Piaget, hành vi này cho thấy bé đang hình thành điều gì?',
    options: [
      'Tính thường tồn của đối tượng.',
      'Khái niệm bảo toàn về khối lượng và thể tích.',
      'Thuyết tâm trí về niềm tin sai của người khác.',
      'Tính tự coi mình là trung tâm ở tuổi mẫu giáo.',
    ],
    answer: 0,
    explain: 'Trong giai đoạn cảm giác – vận động, trẻ dần hiểu đồ vật vẫn tồn tại khi bị che khuất (tính thường tồn của đối tượng) [[S-PD-05]]. Bảo toàn, thuyết tâm trí và tính tự coi mình là trung tâm thuộc các nội dung của tuổi lớn hơn.',
  },
  {
    id: 'pq2-4', topic: t2, kind: 'th',
    q: 'Chị Mai đọc trên mạng về các "kiểu gắn bó", rồi thấy con 14 tháng hôm nay không chạy ra đón mình khi đi làm về. Chị lo con "gắn bó né tránh". Lời khuyên nào phù hợp nhất với bài học?',
    options: [
      'Chị nên tự làm lại "tình huống lạ" ở nhà mỗi tuần để theo dõi kiểu gắn bó.',
      'Chị nên bỏ việc ngay để ở nhà, vì đi làm khiến con không gắn bó.',
      'Kiểu gắn bó là khái niệm nghiên cứu đo bằng quy trình chuẩn hóa; một lần quan sát ở nhà không nói lên "kiểu" của con.',
      'Chị nên để ông bà trông con ít đi, vì trẻ chỉ gắn bó được với một người.',
    ],
    answer: 2,
    explain: 'Tình huống lạ là quy trình nghiên cứu chuẩn hóa do người được đào tạo thực hiện [[S-ND-06]]; không dùng để tự xếp loại con. Trẻ có thể gắn bó với nhiều người chăm sóc (nhận định chung của giáo trình). Nếu lo lắng kéo dài, hỏi bác sĩ nhi khoa.',
  },
  {
    id: 'pq2-5', topic: t2, kind: 'kt',
    q: 'Phân tích tổng hợp của van IJzendoorn và Kroonenberg (1988) về "tình huống lạ" ở nhiều nước cho thấy điều gì?',
    options: [
      'Mọi nước có tỉ lệ các kiểu gắn bó giống hệt nhau, chứng tỏ gắn bó không liên quan văn hóa.',
      'Tỉ lệ các kiểu gắn bó khác nhau giữa các nước và giữa các nghiên cứu trong cùng một nước.',
      'Trẻ châu Á không hình thành gắn bó với người chăm sóc.',
      'Chỉ trẻ ở Mỹ mới có kiểu gắn bó an toàn.',
    ],
    answer: 1,
    explain: 'Tổng hợp này cho thấy tỉ lệ các kiểu gắn bó khác nhau giữa và trong các nước [[S-PD-08]], nên không thể lấy chuẩn của một nơi áp cho mọi nơi.',
  },
  {
    id: 'pq2-6', topic: t2, kind: 'th',
    q: 'Một người bán hàng quảng cáo: "Cho bé nghe nhạc Mozart mỗi ngày, bé sẽ thông minh vượt trội." Phản hồi nào dựa trên bằng chứng?',
    options: [
      'Đúng, nghe nhạc cổ điển là cách nhanh nhất để tăng chỉ số thông minh lâu dài.',
      'Đúng, nhưng chỉ khi mẹ bắt đầu cho nghe từ lúc còn mang thai và duy trì đều đặn mỗi ngày ít nhất vài giờ cho tới khi bé đi học.',
      'Đúng với trẻ trai, không đúng với trẻ gái.',
      'Đây là ngộ nhận phổ biến; nghe nhạc cùng con có thể vui nhưng không làm trẻ thông minh hơn như lời đồn.',
    ],
    answer: 3,
    explain: '"Hiệu ứng Mozart" làm trẻ thông minh hơn là ngộ nhận được bàn trong sách về ngộ nhận tâm lý học đại chúng [[S-NM-13]]. Điều có ích là tương tác qua lại khi cùng nghe, cùng hát [[S-PD-09]].',
  },

  // ===== Bài 3: Tuổi mầm non và tuổi đi học =====
  {
    id: 'pq3-1', topic: t3, kind: 'th',
    q: 'Bé Bống 5 tuổi thấy mẹ đổ sữa từ cốc thấp, rộng sang cốc cao, hẹp, rồi nói "giờ nhiều sữa hơn". Theo Piaget, bé chưa có điều gì?',
    options: [
      'Khái niệm bảo toàn.',
      'Tính thường tồn của đối tượng, nên tưởng sữa đã biến mất khỏi cốc cũ.',
      'Khả năng chơi giả vờ và dùng biểu tượng.',
      'Gắn bó an toàn với mẹ, nên tranh giành đồ ăn.',
    ],
    answer: 0,
    explain: 'Trẻ ở giai đoạn tiền thao tác thường tập trung vào một chiều (chiều cao) và chưa hiểu lượng vẫn giữ nguyên khi hình dạng đổi, tức chưa có khái niệm bảo toàn [[S-PD-05]]. Phê bình: với bài tập quen thuộc và câu hỏi rõ, nhiều trẻ làm được sớm hơn.',
  },
  {
    id: 'pq3-2', topic: t3, kind: 'kt',
    q: 'Vùng phát triển gần nhất (ZPD) của Vygotsky là gì?',
    options: [
      'Những gì trẻ đã tự làm được thành thạo mà không cần ai giúp.',
      'Khu vực trong não bộ phát triển nhanh nhất ở tuổi tiểu học, quyết định khả năng học tập của trẻ sau này.',
      'Khoảng giữa điều trẻ tự làm được và điều trẻ làm được khi có người giúp.',
      'Những kỹ năng trẻ chưa thể học dù có người giúp đến đâu.',
    ],
    answer: 2,
    explain: 'Vygotsky mô tả vùng phát triển gần nhất là khoảng cách giữa điều trẻ tự làm được và điều trẻ làm được với sự hướng dẫn của người lớn hoặc bạn giỏi hơn [[S-PD-06]].',
  },
  {
    id: 'pq3-3', topic: t3, kind: 'th',
    q: 'Tí học lớp 4 đang bí bài văn tả cảnh. Cách nào gần nhất với tinh thần vùng phát triển gần nhất?',
    options: [
      'Bố đọc một bài văn mẫu cho Tí chép, để Tí có điểm cao và đỡ mất thời gian.',
      'Bố hỏi gợi ý về điều Tí đã thấy, nghe; để Tí tự viết, bớt dần gợi ý.',
      'Bố bảo "Lớn rồi, tự làm đi", rồi đi xem tivi.',
      'Bố cho Tí học thêm thật nhiều giờ, càng nhiều càng tốt, bất kể nội dung.',
    ],
    answer: 1,
    explain: 'Giúp đúng mức, nhắm vào điều trẻ "sắp làm được" rồi giảm dần hỗ trợ, gần với tinh thần Vygotsky [[S-PD-06]]. Làm hộ hay để mặc đều bỏ lỡ vùng này.',
  },
  {
    id: 'pq3-4', topic: t3, kind: 'kt',
    q: 'Bài tập niềm tin sai (Wimmer và Perner, 1983) kiểm tra điều gì ở trẻ?',
    options: [
      'Trẻ có nói dối được không khi bị người lớn hỏi dồn.',
      'Trẻ có nhớ được đồ vật bị chuyển đến đâu sau nhiều phút.',
      'Trẻ có đếm được số đồ vật trong hai hộp hay không.',
      'Trẻ có hiểu người khác có thể tin điều sai, khác điều trẻ biết.',
    ],
    answer: 3,
    explain: 'Bài tập niềm tin sai là cách kiểm tra thuyết tâm trí: trẻ phải tách điều mình biết (đồ đã bị chuyển) khỏi điều nhân vật tin (đồ vẫn ở chỗ cũ) [[S-PD-10]].',
  },
  {
    id: 'pq3-5', topic: t3, kind: 'th',
    q: 'Anh Khoa xem video về "thí nghiệm kẹo dẻo" và định thử với con 4 tuổi để "biết trước con có thành công không". Thông tin nào phù hợp nhất để chia sẻ với anh?',
    options: [
      'Thí nghiệm này chứng minh chắc chắn trẻ chờ được sẽ thành công, nên anh cứ thử.',
      'Bản làm lại năm 2018 thấy mối liên hệ yếu hơn nhiều khi tính đến hoàn cảnh gia đình.',
      'Thí nghiệm chỉ đúng nếu dùng đúng loại kẹo dẻo như bản gốc ở Mỹ.',
      'Kết quả chỉ áp dụng cho trẻ trên 10 tuổi, nên con anh còn quá nhỏ để thử.',
    ],
    answer: 1,
    explain: 'Watts, Duncan và Quan (2018) làm lại theo khái niệm và thấy mối liên hệ giữa khả năng chờ đợi lúc nhỏ với kết quả về sau yếu hơn nhiều khi tính đến hoàn cảnh gia đình [[S-PD-12]]. Một bài tập lúc 4 tuổi không định đoạt tương lai.',
  },
  {
    id: 'pq3-6', topic: t3, kind: 'kt',
    q: 'Phát biểu nào về các kiểu nuôi dạy của Baumrind là chính xác nhất?',
    options: [
      'Đó là công cụ chẩn đoán đã được chuẩn hóa để xác định chính xác cha mẹ nào đang nuôi con sai cách và cần can thiệp.',
      'Kết quả đã được chứng minh giống hệt nhau ở mọi nền văn hóa trên thế giới.',
      'Nghiên cứu chủ yếu ở mẫu Mỹ; mối liên hệ ở văn hóa khác còn được bàn luận.',
      'Kiểu dễ dãi được Baumrind coi là tốt nhất vì ấm áp với con.',
    ],
    answer: 2,
    explain: 'Baumrind (1966) mô tả các kiểu độc đoán, dễ dãi và có thẩm quyền, lập luận cho kiểu có thẩm quyền; nghiên cứu chủ yếu ở Mỹ và mối liên hệ có thể khác ở văn hóa khác [[S-PD-11]] [[S-NM-11]]. Đây là mô tả xu hướng, không phải nhãn chẩn đoán.',
  },
];
