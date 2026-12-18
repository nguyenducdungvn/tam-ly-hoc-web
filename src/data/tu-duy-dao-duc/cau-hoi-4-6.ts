// Câu tự kiểm tra Học phần 6 (Tư duy phản biện và đạo đức trong tâm lý học), chủ đề 4–6.
// Cùng cấu trúc với src/data/thong-ke/cau-hoi-4-6.ts. kind 'th' = câu tình huống (vận dụng).
// topic là slug bài trong src/content/tu-duy-dao-duc/. Đáp án: chỉ số (0 = A, 1 = B, 2 = C, 3 = D) trong options.
// Lời giải thích không nhắc chữ cái phương án, để đổi thứ tự phương án không làm sai lời giải thích.
// Kiểm tỉ lệ đáp án đúng là phương án dài nhất: npm run dem-dap-an -- src/data/tu-duy-dao-duc/cau-hoi-4-6.ts
// Nhân vật, tin nhắn, trang web, cửa hàng, ứng dụng và trắc nghiệm trong câu hỏi đều là hư cấu.
export interface Question {
  id: string;
  topic: string;
  kind: 'kt' | 'th';
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

const t4 = '04-tin-sai-lech-va-mang-xa-hoi';
const t5 = '05-dao-duc-nghe-tam-ly';
const t6 = '06-dao-duc-khi-dung-tam-ly-hoc-trong-doi-song';

export const questions: Question[] = [
  // ===== Bài 4: Tin sai lệch và mạng xã hội =====
  {
    id: 'td-4-01', topic: t4, kind: 'kt',
    q: 'Nghiên cứu của Vosoughi và cộng sự (2018) về các chuỗi chia sẻ tin trên Twitter giai đoạn 2006–2017 thấy điều gì?',
    options: [
      'Tin sai và tin đúng lan với tốc độ gần như nhau; khác biệt nằm ở số tài khoản tự động tham gia đăng lại.',
      'Tin sai lan xa, nhanh và rộng hơn tin đúng; con người góp phần lan truyền nhiều hơn bot.',
      'Tin đúng lan xa hơn tin sai vì thường được các tài khoản có uy tín chia sẻ trước.',
      'Tin sai lan nhanh hơn chủ yếu nhờ các tài khoản tự động đăng lại hàng loạt.',
    ],
    answer: 1,
    explain: 'Trên Twitter giai đoạn 2006–2017, tin sai lan xa hơn, nhanh hơn, rộng hơn tin đúng; tin sai thường mới lạ hơn; và con người, không phải bot, góp phần nhiều hơn [[S-TD-06]]. Đây là một nghiên cứu, một nền tảng, một giai đoạn.',
  },
  {
    id: 'td-4-02', topic: t4, kind: 'kt',
    q: 'Ảo tưởng sự thật (illusory truth effect) là gì?',
    options: [
      'Xu hướng tin rằng mình đã đoán trước được kết quả sau khi đã biết kết quả.',
      'Niềm tin rằng tin trên báo giấy đáng tin hơn tin trên mạng xã hội.',
      'Câu được lặp lại nhiều lần dễ được đánh giá là đúng hơn, dù không có thêm bằng chứng.',
      'Cảm giác rằng tin sai đã bị quên hẳn sau khi đọc lời đính chính.',
    ],
    answer: 2,
    explain: 'Hasher, Goldstein và Toppino (1977) thấy những câu được lặp lại qua các lần đánh giá được chấm là đúng hơn những câu chỉ gặp một lần [[S-TD-09]]. Tin rằng mình đã đoán trước kết quả là thiên lệch "biết rồi mà", một hiện tượng khác.',
  },
  {
    id: 'td-4-03', topic: t4, kind: 'kt',
    q: 'Theo tổng quan của Lewandowsky và cộng sự (2012), điều gì giúp lời đính chính một tin sai có tác dụng hơn?',
    options: [
      'Đưa ra một lời giải thích thay thế để lấp chỗ trống mà tin sai để lại.',
      'Nhắc lại tin sai nhiều lần để người nghe nhớ rõ điều gì là sai.',
      'Nói ngắn "tin đó sai" và không giải thích thêm để người nghe khỏi rối.',
      'Đợi một thời gian cho tin sai tự lắng xuống rồi mới lên tiếng đính chính.',
    ],
    answer: 0,
    explain: 'Tin sai thường vẫn ảnh hưởng sau khi bị đính chính. Lời đính chính hiệu quả hơn khi đưa ra lời giải thích thay thế và khi người ta được cảnh báo trước [[S-TD-14]]. Chỉ nói "sai" để lại một lỗ hổng, và đầu óc dễ lấy lại mảnh cũ để lấp.',
  },
  {
    id: 'td-4-04', topic: t4, kind: 'kt',
    q: 'Trong nghiên cứu của Roozenbeek và cộng sự (2022), "tiêm chủng tâm lý" được làm thế nào?',
    options: [
      'Chặn các trang đưa tin sai để người dùng không gặp chúng nữa.',
      'Kiểm chứng từng tin sai một sau khi tin đã lan rộng trên mạng.',
      'Khuyên người dùng tạm nghỉ mạng xã hội trong vài tuần.',
      'Cho xem video ngắn báo trước các thủ thuật thao túng để người xem nhận ra chúng tốt hơn.',
    ],
    answer: 3,
    explain: 'Tiêm chủng tâm lý là báo trước về các thủ thuật thao túng, như cho gặp một liều "yếu" kèm giải thích; người xem video ngắn nhận ra thủ thuật trong nội dung mới tốt hơn [[S-TD-07]]. Cách này dạy thủ thuật, không đi sửa từng tin.',
  },
  {
    id: 'td-4-05', topic: t4, kind: 'th',
    q: 'Anh K. (hư cấu) gặp trang web của một "Trung tâm Nghiên cứu Giấc ngủ" lạ, trông rất chuyên nghiệp. Theo cách đọc ngang, anh nên làm gì trước tiên?',
    options: [
      'Đọc thật kỹ phần "Giới thiệu" và "Đội ngũ" của chính trang đó.',
      'Mở thẻ mới, tìm xem các nguồn khác nói gì về trung tâm này.',
      'Xem trang có biểu tượng chứng nhận và ảnh chuyên gia mặc áo blouse không.',
      'Đếm xem bài viết trên trang có bao nhiêu lượt chia sẻ và bình luận.',
    ],
    answer: 1,
    explain: 'Người kiểm chứng chuyên nghiệp rời trang sớm để xem nơi khác nói gì về ai đứng sau trang, thay vì đọc kỹ trang ấy [[S-TD-10]]. Điều trang tự nói về mình, biểu tượng hay số lượt chia sẻ đều do người làm trang kiểm soát hoặc dễ làm giả.',
  },
  {
    id: 'td-4-06', topic: t4, kind: 'th',
    q: 'Chị M. (hư cấu) dán mẩu giấy "Đúng không? Ai nói?" cạnh máy tính để tự nhắc trước khi chia sẻ tin. Cách này gần nhất với kết quả nghiên cứu nào trong bài?',
    options: [
      'Tin sai lan nhanh hơn tin đúng trên Twitter.',
      'Ảo tưởng sự thật do một câu được lặp lại nhiều lần.',
      'Ảnh hưởng kéo dài của tin sai sau khi đã có lời đính chính.',
      'Nhắc chú ý độ chính xác làm giảm chia sẻ tin sai.',
    ],
    answer: 3,
    explain: 'Pennycook và cộng sự (2021) thấy nhắc người ta nghĩ về độ chính xác làm giảm việc chia sẻ tin sai [[S-TD-08]]. Mẩu giấy là một lời nhắc tự đặt cho mình.',
  },
  {
    id: 'td-4-07', topic: t4, kind: 'th',
    q: 'Bác của Q. (hư cấu) gửi vào nhóm gia đình một tin mà Q. đã kiểm tra và không tìm thấy nguồn nào đáng tin. Cách phản hồi nào hợp với tinh thần của bài nhất?',
    options: [
      'Đăng ngay vào nhóm đường link chứng minh tin sai, kèm lời nhắc cả nhà lần sau đừng tin những gì bác gửi.',
      'Nhắn riêng cho bác, ghi nhận ý tốt, nói chưa tìm thấy nguồn và đưa thông tin thay thế.',
      'Im lặng, vì nói ra thế nào bác cũng sẽ phật lòng.',
      'Gửi bác một danh sách các ngụy biện để bác tự đối chiếu.',
    ],
    answer: 1,
    explain: 'Bài gợi ý nhắn riêng, hỏi thay vì phán, ghi nhận ý tốt và đưa mảnh thay thế, vì đính chính có lời giải thích thay thế thì hiệu quả hơn [[S-TD-14]]. Tư duy phản biện áp dụng cho mình trước, không để bắt lỗi người thân giữa nhóm.',
  },
  {
    id: 'td-4-08', topic: t4, kind: 'th',
    q: 'Bà N. (hư cấu) nói: "Chuyện cá vàng chỉ nhớ được ba giây chắc là đúng, bà nghe ở khắp nơi rồi." Hiện tượng nào có thể đang góp phần vào niềm tin của bà?',
    options: [
      'Ảo tưởng sự thật: nghe lặp lại nhiều làm một câu nghe đúng hơn.',
      'Điểm mù thiên lệch: thấy người khác thiên lệch hơn chính mình.',
      'Hiệu ứng Barnum: thấy một mô tả chung chung là đúng với riêng mình.',
      'Tiêm chủng tâm lý: đã được báo trước về các thủ thuật thao túng.',
    ],
    answer: 0,
    explain: '"Nghe ở khắp nơi" là sự lặp lại, không phải bằng chứng. Sự lặp lại làm câu nói quen hơn và dễ được đánh giá là đúng hơn [[S-TD-09]].',
  },

  // ===== Bài 5: Đạo đức nghề tâm lý =====
  {
    id: 'td-5-01', topic: t5, kind: 'kt',
    q: 'Ý nào KHÔNG thuộc năm nguyên tắc chung trong bộ quy tắc đạo đức của APA?',
    options: [
      'Làm lợi và tránh hại.',
      'Chính trực.',
      'Ưu tiên ý muốn của gia đình.',
      'Tôn trọng quyền và phẩm giá con người.',
    ],
    answer: 2,
    explain: 'Năm nguyên tắc chung là: làm lợi và tránh hại; trung thực và trách nhiệm; chính trực; công bằng; tôn trọng quyền và phẩm giá con người [[S-PP-12]]. "Ưu tiên ý muốn của gia đình" không nằm trong số đó; tôn trọng quyền tự quyết của chính người được giúp mới là một phần của nguyên tắc cuối.',
  },
  {
    id: 'td-5-02', topic: t5, kind: 'kt',
    q: 'Câu nào mô tả đúng bảo mật trong nghề tâm lý theo cách bài học trình bày?',
    options: [
      'Người làm nghề vẫn giữ kín điều được kể khi biết người ấy sắp gây hại nghiêm trọng cho người khác.',
      'Bảo mật là quy định của nghiên cứu, không áp dụng khi tư vấn cho từng người.',
      'Người làm nghề được kể lại chuyện của người được giúp nếu đã giấu tên.',
      'Bảo mật là nền móng của niềm tin nhưng có giới hạn, và giới hạn được nói rõ từ đầu.',
    ],
    answer: 3,
    explain: 'Bảo mật giúp người ta dám kể thật, nhưng có giới hạn, chẳng hạn khi có nguy cơ nghiêm trọng gây hại cho chính người ấy hay người khác; người làm nghề nói rõ giới hạn này ngay từ đầu. Giấu tên chưa đủ nếu người khác vẫn đoán ra.',
  },
  {
    id: 'td-5-03', topic: t5, kind: 'kt',
    q: '"Làm việc trong phạm vi năng lực" (boundaries of competence) nghĩa là gì?',
    options: [
      'Nhận càng nhiều loại vấn đề càng tốt để tích lũy kinh nghiệm nhanh.',
      'Làm những việc mình đã được đào tạo, giám sát, có kinh nghiệm; vượt ra ngoài thì chuyển gửi.',
      'Làm việc trong giờ hành chính và tại cơ sở đã được cấp phép.',
      'Đánh giá năng lực trí tuệ của người được giúp trước khi nhận lời.',
    ],
    answer: 1,
    explain: 'Người làm nghề chỉ nhận những việc mình đã được đào tạo và có kinh nghiệm phù hợp; vấn đề vượt ra ngoài thì giới thiệu đến chuyên gia phù hợp (chuyển gửi). Chuyển gửi là một cách chăm sóc, không phải thoái thác.',
  },
  {
    id: 'td-5-04', topic: t5, kind: 'kt',
    q: 'Vì sao nhà tâm lý thường tránh trị liệu cho chính người thân của mình?',
    options: [
      'Vì người thân thường không trả phí đầy đủ cho các buổi trị liệu.',
      'Vì người thân đã quá quen nên không cần được giúp đỡ chuyên môn.',
      'Vì kỹ thuật trị liệu không có tác dụng với người cùng một gia đình.',
      'Vì dễ mất khách quan, người thân khó kể thật, và khó dừng hay chuyển gửi.',
    ],
    answer: 3,
    explain: 'Đây là quan hệ kép: vai trò chuyên môn chồng lên vai trò gia đình, dễ làm mất khách quan, khó nói thật, khó kết thúc, và nếu đi sai hướng thì cả quan hệ gia đình bị tổn thương.',
  },
  {
    id: 'td-5-05', topic: t5, kind: 'th',
    q: 'Chị họ nhờ T. (hư cấu, đang tự học tâm lý) "xem giùm" chồng chị có bị rối loạn nhân cách không, dựa trên lời chị kể. Câu trả lời nào phù hợp nhất?',
    options: [
      '"Nghe chị kể thì giống lắm, chị cho anh làm thêm một bài trắc nghiệm trên mạng nữa cho chắc nhé."',
      '"Em tự học thôi, không đánh giá được ai; nếu căng thẳng kéo dài, chị gặp chuyên gia nhé."',
      '"Em sẽ để ý anh trong vài bữa cơm tới rồi báo lại cho chị."',
      '"Chị gửi em thêm tin nhắn của anh để em phân tích kỹ hơn."',
    ],
    answer: 1,
    explain: 'Người tự học không chẩn đoán, nhất là dựa trên lời kể một phía về người vắng mặt (phạm vi năng lực, công bằng, làm lợi và tránh hại). Quan sát hay đọc tin nhắn của anh rể để "phân tích" còn xâm phạm quyền riêng tư của anh.',
  },
  {
    id: 'td-5-06', topic: t5, kind: 'th',
    q: 'Một người bạn nhắn khuya cho U. (hư cấu): "Dạo này tớ thấy sống chẳng để làm gì. Đừng nói với ai nhé." U. nên làm gì?',
    options: [
      'Hứa giữ bí mật để bạn tiếp tục tin mình, rồi chờ xem thêm vài hôm.',
      'Gửi bạn một bài trắc nghiệm trầm cảm trên mạng để bạn tự biết mình.',
      'Trả lời ngay, hỏi nhẹ nhàng về ý nghĩ làm hại bản thân, ở bên bạn, giúp bạn tìm người thân và chuyên gia; nguy hiểm thì gọi 113 hoặc 115.',
      'Khuyên bạn đi ngủ sớm, sáng mai chuyện sẽ khác.',
    ],
    answer: 2,
    explain: 'Khi có dấu hiệu nguy cơ tự hại, giữ bí mật không còn là tôn trọng. Hãy ở bên, khuyến khích tìm người thật và chuyên gia [[S-ND-24]]; khi nguy hiểm đến tính mạng, gọi 113 hoặc 115 [[S-ND-27]] [[S-ND-28]].',
  },
  {
    id: 'td-5-07', topic: t5, kind: 'th',
    q: 'Một trang mạng quảng cáo "chuyên gia tâm lý trị liệu chấn thương sau 3 buổi", không ghi nơi đào tạo hay giấy phép. Câu hỏi nào nên đặt ra trước tiên?',
    options: [
      'Giá mỗi buổi có rẻ hơn những nơi khác không?',
      'Trang có nhiều lượt theo dõi và bình luận khen không?',
      'Người ấy nói chuyện trong video có dễ nghe, dễ hiểu không?',
      'Người ấy được đào tạo ở đâu, có giấy phép hay chứng chỉ phù hợp không?',
    ],
    answer: 3,
    explain: 'Ở Việt Nam, tâm lý lâm sàng là chức danh phải có giấy phép hành nghề [[S-UD-04]]. Lượt theo dõi hay cách nói chuyện hấp dẫn không cho biết người ấy có được đào tạo để giúp người đang gặp khó khăn thật hay không.',
  },
  {
    id: 'td-5-08', topic: t5, kind: 'kt',
    q: 'Theo bài, nên dùng kết quả của một bài trắc nghiệm tâm lý trên mạng như thế nào?',
    options: [
      'Coi đó là gợi ý để đi hỏi chuyên gia, không phải kết luận về mình.',
      'Coi đó là chẩn đoán nếu bài trắc nghiệm có nhiều câu hỏi và nhiều lượt người làm.',
      'Bỏ qua, vì thông tin tâm lý trên mạng không có giá trị gì.',
      'Chia sẻ kết quả để người thân biết cách đối xử với mình.',
    ],
    answer: 0,
    explain: 'Thông tin trên mạng có thể giúp nhận ra mình cần hỏi ai đó, nhưng một danh sách dấu hiệu đủ rộng thì ai đọc cũng thấy đúng (hiệu ứng Barnum [[S-TD-03]]). Số câu hay số lượt làm không biến một bài trắc nghiệm thành đánh giá chuyên môn.',
  },

  // ===== Bài 6: Đạo đức khi dùng tâm lý học trong đời sống =====
  {
    id: 'td-6-01', topic: t6, kind: 'kt',
    q: 'Phép thử nào trong bài giúp phân biệt thuyết phục với thao túng?',
    options: [
      'Cách làm có khiến người kia đồng ý nhanh hơn và ít thắc mắc hơn cách thông thường không.',
      'Cách làm còn hiệu quả không nếu người kia biết rõ mình đang bị tác động thế nào.',
      'Người tác động có bằng cấp tâm lý hay không.',
      'Cách làm có dùng đến cảm xúc hay không.',
    ],
    answer: 1,
    explain: 'Nếu một cách tác động chỉ hiệu quả khi người kia không biết, đó là dấu hiệu của thao túng. Thuyết phục vẫn có thể dùng cảm xúc, miễn là trung thực và người kia vẫn tự quyết.',
  },
  {
    id: 'td-6-02', topic: t6, kind: 'kt',
    q: 'Theo Thaler và Sunstein, "cú hích" (nudge) là gì?',
    options: [
      'Sắp xếp cách lựa chọn hiện ra để người ta dễ chọn điều tốt mà vẫn tự do chọn khác.',
      'Cấm những lựa chọn có hại để bảo vệ người dùng.',
      'Thưởng tiền cho người chọn điều có lợi cho sức khỏe của họ.',
      'Nhắc đi nhắc lại một lời khuyên qua tin nhắn, thông báo, quảng cáo cho đến khi người ta chịu làm theo.',
    ],
    answer: 0,
    explain: 'Cú hích thay đổi kiến trúc lựa chọn chứ không cấm hay thưởng; người ta vẫn tự do chọn khác [[S-TD-20]].',
  },
  {
    id: 'td-6-03', topic: t6, kind: 'th',
    q: 'Một trang mua sắm hiện đồng hồ "Giá sốc còn 09:59", và đồng hồ chạy lại từ đầu mỗi lần tải lại trang. Đây là gì?',
    options: [
      'Một cú hích vì lợi ích của người mua.',
      'Một cách báo giá minh bạch thường gặp ở các trang bán hàng có uy tín.',
      'Một mẫu thiết kế lừa tạo áp lực thời gian giả.',
      'Một lỗi kỹ thuật vô hại của trang, không ảnh hưởng gì đến quyết định mua.',
    ],
    answer: 2,
    explain: 'Đồng hồ đếm ngược giả là một mẫu thiết kế lừa đã được ghi nhận trên các trang mua sắm [[S-TD-12]]. Thông tin không thật và tạo áp lực khiến người mua khó dừng lại suy nghĩ.',
  },
  {
    id: 'td-6-04', topic: t6, kind: 'kt',
    q: 'Ý nào nằm trong khuyến cáo năm 2025 của APA về chatbot AI và ứng dụng chăm sóc tinh thần?',
    options: [
      'Không dựa vào chatbot thay cho trị liệu; chatbot không được giả làm chuyên gia.',
      'Chatbot có thể thay nhà trị liệu nếu người dùng thấy dễ chịu khi trò chuyện với nó.',
      'Trẻ em nên tâm sự với chatbot thay vì làm phiền cha mẹ.',
      'Nên kể thật nhiều thông tin riêng để chatbot hiểu mình rõ hơn và đưa lời khuyên sát hơn.',
    ],
    answer: 0,
    explain: 'Khuyến cáo của APA: không dựa vào chatbot thay trị liệu, tránh phụ thuộc, bảo vệ thông tin riêng, chatbot không được giả làm chuyên gia, bảo vệ trẻ em và người dễ tổn thương [[S-TD-15]].',
  },
  {
    id: 'td-6-05', topic: t6, kind: 'kt',
    q: 'Nguyên tắc nào nằm trong sáu nguyên tắc của WHO (2021) về AI trong y tế?',
    options: [
      'Bảo vệ quyền tự quyết của con người.',
      'Ưu tiên tốc độ ra mắt sản phẩm mới.',
      'Giữ kín cách AI hoạt động để bảo vệ bí mật kinh doanh.',
      'Để AI tự quyết định cách điều trị khi bác sĩ bận.',
    ],
    answer: 0,
    explain: 'Sáu nguyên tắc của WHO: bảo vệ quyền tự quyết; vì sức khỏe, an toàn và lợi ích chung; minh bạch, giải thích được; có trách nhiệm; bao trùm, công bằng; đáp ứng và bền vững [[S-TD-16]]. Giữ kín cách AI hoạt động đi ngược nguyên tắc minh bạch.',
  },
  {
    id: 'td-6-06', topic: t6, kind: 'th',
    q: 'Con trai anh Đ. (hư cấu, 12 tuổi) hay tâm sự với chatbot chuyện bị bạn trêu. Cách phản ứng nào hợp với bài nhất?',
    options: [
      'Lấy điện thoại của con và đọc các cuộc trò chuyện để nắm tình hình.',
      'Mặc kệ, vì chatbot không phán xét nên còn tốt hơn nói chuyện với người.',
      'Cấm dùng điện thoại cho đến khi con hết bị bạn trêu.',
      'Hỏi để hiểu, giải thích AI là gì, cùng thỏa thuận và khuyến khích con kể với một người thật.',
    ],
    answer: 3,
    explain: 'Chatbot không thay được người thật và chuyên gia; trẻ em cần được bảo vệ nhiều hơn [[S-TD-15]]. Hỏi để hiểu giúp cha mẹ biết con đang thiếu gì; đọc trộm tin nhắn hay cấm đoán dễ làm con giấu chuyện. Chuyện bị bắt nạt cần một người thật biết.',
  },
  {
    id: 'td-6-07', topic: t6, kind: 'th',
    q: 'Một bài trắc nghiệm "Bạn mệt mỏi đến mức nào?" đòi đăng nhập bằng tài khoản mạng xã hội và quyền đọc danh sách bạn bè trước khi cho xem kết quả. Điều đáng lo nhất là gì?',
    options: [
      'Bài trắc nghiệm có quá ít câu hỏi.',
      'Kết quả có thể làm người làm thấy buồn.',
      'Bài đòi nhiều dữ liệu hơn mức cần, và dữ liệu tâm lý có thể bị lưu, dùng ngoài ý muốn.',
      'Giao diện bài trắc nghiệm khó dùng trên điện thoại đời cũ.',
    ],
    answer: 2,
    explain: 'Dữ liệu về cảm xúc, mệt mỏi, quan hệ bạn bè có thể nói nhiều về đời sống tinh thần của một người. Trước khi dùng, hãy hỏi dữ liệu lưu ở đâu, ai được đọc, có xóa được không. Bài trắc nghiệm trên mạng cũng không phải đánh giá chuyên môn.',
  },
  {
    id: 'td-6-08', topic: t6, kind: 'th',
    q: 'Căng tin cơ quan của chị V. (hư cấu) đặt trái cây ở đầu quầy ngang tầm mắt, đồ chiên ở cuối quầy; món nào cũng vẫn bán. Theo bài, đây là gì?',
    options: [
      'Thao túng, vì người ăn không được hỏi ý trước khi bày quầy.',
      'Mẫu thiết kế lừa, vì dùng vị trí đặt món để tác động lựa chọn của người mua.',
      'Cú hích: sắp xếp để dễ chọn điều tốt mà vẫn tự do chọn khác.',
      'Cấm đoán gián tiếp các món không tốt cho sức khỏe.',
    ],
    answer: 2,
    explain: 'Không có cách bày quầy nào trung lập. Ở đây thông tin là thật, ai cũng chọn được món khác, và cách sắp xếp hướng tới lợi ích của chính người ăn: đó là cú hích [[S-TD-20]], không phải mẫu thiết kế lừa.',
  },
];
