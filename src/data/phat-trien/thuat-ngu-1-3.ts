// Thuật ngữ Anh–Việt Học phần 2, chủ đề 1–3. Định dạng như src/data/thuat-ngu.ts nhưng course = 'phat-trien'.
// Kiểu khai báo cục bộ, tương thích với Term trong src/data/thuat-ngu.ts (tệp đó gộp danh sách này vào bảng thuật ngữ chung).
// Mỗi thuật ngữ xuất hiện in đậm kèm tiếng Anh trong bài tương ứng (slug trong src/content/phat-trien/).
export interface TermPT {
  vi: string;
  en: string;
  def: string;
  course: 'phat-trien';
  bai: string;
}

const b1 = '01-phat-trien-suot-doi-la-gi';
const b2 = '02-thai-ky-so-sinh-va-nhung-nam-dau';
const b3 = '03-tuoi-mam-non-va-tuoi-di-hoc';
const k = 'phat-trien' as const;

export const terms: TermPT[] = [
  // Bài 1
  { vi: 'tâm lý học phát triển', en: 'developmental psychology', def: 'Ngành nghiên cứu con người thay đổi và giữ ổn định thế nào qua các lứa tuổi.', course: k, bai: b1 },
  { vi: 'phát triển suốt đời', en: 'life-span development', def: 'Quan điểm cho rằng phát triển kéo dài từ lúc sinh đến cuối đời, nhiều chiều, có được có mất, có tính dẻo, gắn với bối cảnh (Baltes).', course: k, bai: b1 },
  { vi: 'nhiều chiều', en: 'multidimensional', def: 'Phát triển gồm nhiều mặt (cơ thể, nhận thức, cảm xúc, xã hội) không thay đổi cùng nhau như một khối.', course: k, bai: b1 },
  { vi: 'nhiều hướng', en: 'multidirectional', def: 'Cùng lúc có mặt tăng, mặt giảm, mặt giữ nguyên.', course: k, bai: b1 },
  { vi: 'được và mất', en: 'gains and losses', def: 'Ở mọi lứa tuổi, phát triển luôn kết hợp cả điều có thêm và điều mất đi.', course: k, bai: b1 },
  { vi: 'tính dẻo', en: 'plasticity', def: 'Khả năng thay đổi của một người trong những điều kiện khác nhau; còn ở mọi lứa tuổi, dù giới hạn thay đổi theo tuổi.', course: k, bai: b1 },
  { vi: 'đoàn hệ', en: 'cohort', def: 'Nhóm người sinh ra cùng giai đoạn, cùng trải qua những điều kiện lịch sử tương tự.', course: k, bai: b1 },
  { vi: 'bẩm sinh và môi trường', en: 'nature and nurture', def: 'Hai nguồn ảnh hưởng tới phát triển (di truyền, sinh học và kinh nghiệm, nuôi dạy); cùng tác động và đan vào nhau.', course: k, bai: b1 },
  { vi: 'mô hình sinh thái', en: 'ecological model', def: 'Mô hình của Bronfenbrenner xếp môi trường quanh đứa trẻ thành các vòng lồng nhau.', course: k, bai: b1 },
  { vi: 'vi hệ', en: 'microsystem', def: 'Những nơi và người trẻ trực tiếp tiếp xúc hằng ngày: gia đình, lớp học, bạn bè.', course: k, bai: b1 },
  { vi: 'trung hệ', en: 'mesosystem', def: 'Mối liên hệ giữa các vi hệ với nhau, ví dụ giữa nhà và trường.', course: k, bai: b1 },
  { vi: 'ngoại hệ', en: 'exosystem', def: 'Môi trường trẻ không trực tiếp tham gia nhưng vẫn ảnh hưởng tới trẻ, ví dụ nơi làm việc của cha mẹ.', course: k, bai: b1 },
  { vi: 'vĩ hệ', en: 'macrosystem', def: 'Văn hóa, giá trị, luật lệ, điều kiện kinh tế chung của xã hội.', course: k, bai: b1 },
  { vi: 'hệ thời gian', en: 'chronosystem', def: 'Chiều thay đổi theo thời gian (biến cố, chuyển tiếp) mà nhiều giáo trình thêm vào mô hình sinh thái.', course: k, bai: b1 },
  { vi: 'thiết kế cắt ngang', en: 'cross-sectional design', def: 'Đo cùng lúc nhiều nhóm tuổi rồi so sánh; nhanh nhưng lẫn khác biệt giữa các thế hệ.', course: k, bai: b1 },
  { vi: 'thiết kế theo dõi dọc', en: 'longitudinal design', def: 'Theo dõi cùng một nhóm người qua nhiều năm; thấy được thay đổi của chính họ nhưng tốn kém, có người bỏ cuộc.', course: k, bai: b1 },
  { vi: 'thiết kế kết hợp', en: 'sequential design', def: 'Theo dõi nhiều đoàn hệ qua thời gian, kết hợp ưu điểm của cắt ngang và theo dõi dọc.', course: k, bai: b1 },
  { vi: 'vị thành niên', en: 'adolescence', def: 'Theo WHO là độ tuổi 10–19.', course: k, bai: b1 },
  // Bài 2
  { vi: 'giai đoạn trước sinh', en: 'prenatal development', def: 'Thời kỳ phát triển trong bụng mẹ, từ thụ thai đến khi sinh.', course: k, bai: b2 },
  { vi: 'giao bóng – đỡ bóng', en: 'serve and return', def: 'Vòng tương tác qua lại: trẻ phát tín hiệu, người lớn để ý và đáp lại; giúp xây kết nối thần kinh, ngôn ngữ, kỹ năng xã hội.', course: k, bai: b2 },
  { vi: 'giai đoạn cảm giác – vận động', en: 'sensorimotor stage', def: 'Giai đoạn đầu (khoảng 0–2 tuổi) theo Piaget: trẻ hiểu thế giới qua giác quan và hành động.', course: k, bai: b2 },
  { vi: 'tính thường tồn của đối tượng', en: 'object permanence', def: 'Hiểu rằng đồ vật và con người vẫn tồn tại khi không nhìn thấy.', course: k, bai: b2 },
  { vi: 'lý thuyết gắn bó', en: 'attachment theory', def: 'Lý thuyết của Bowlby về mối liên hệ cảm xúc giữa trẻ và người chăm sóc như một nhu cầu cơ bản.', course: k, bai: b2 },
  { vi: 'gắn bó', en: 'attachment', def: 'Mối liên hệ cảm xúc bền chặt giữa trẻ và người chăm sóc; trẻ tìm đến họ khi bất an.', course: k, bai: b2 },
  { vi: 'chỗ dựa an toàn', en: 'secure base', def: 'Người gắn bó mà trẻ dựa vào để yên tâm rời đi khám phá rồi quay lại.', course: k, bai: b2 },
  { vi: 'an ủi tiếp xúc', en: 'contact comfort', def: 'Cảm giác được ôm ấp, êm ái; thí nghiệm của Harlow gợi ý nó quan trọng hơn chỉ cho ăn trong gắn bó.', course: k, bai: b2 },
  { vi: 'tình huống lạ', en: 'Strange Situation', def: 'Quy trình nghiên cứu chuẩn hóa của Ainsworth để quan sát gắn bó ở trẻ khoảng 1 tuổi.', course: k, bai: b2 },
  { vi: 'kiểu gắn bó', en: 'attachment patterns', def: 'Các dạng phản ứng của trẻ được mô tả trong nghiên cứu gắn bó; là khái niệm nghiên cứu, không phải nhãn cho một đứa trẻ.', course: k, bai: b2 },
  { vi: 'gắn bó an toàn', en: 'secure attachment', def: 'Trẻ tìm đến người chăm sóc khi họ quay lại, được dỗ thì bình tĩnh và chơi tiếp.', course: k, bai: b2 },
  { vi: 'gắn bó né tránh', en: 'avoidant attachment', def: 'Kiểu gắn bó không an toàn trong đó trẻ có vẻ ít tìm đến người chăm sóc khi họ quay lại.', course: k, bai: b2 },
  { vi: 'gắn bó chống đối, lo âu', en: 'resistant / ambivalent attachment', def: 'Kiểu gắn bó không an toàn trong đó trẻ rất bất an, vừa đòi gần vừa khó dỗ khi người chăm sóc quay lại.', course: k, bai: b2 },
  { vi: 'tâm lý xã hội', en: 'psychosocial', def: 'Cách Erikson gọi các giai đoạn phát triển gắn với thách thức trong quan hệ với người khác và xã hội.', course: k, bai: b2 },
  { vi: 'tin tưởng hay nghi ngờ', en: 'trust versus mistrust', def: 'Giai đoạn đầu (khoảng năm đầu) theo Erikson: nhu cầu được đáp ứng ổn định giúp trẻ tin cậy thế giới.', course: k, bai: b2 },
  { vi: 'tự chủ hay xấu hổ, hoài nghi', en: 'autonomy versus shame and doubt', def: 'Giai đoạn thứ hai (khoảng 1–3 tuổi) theo Erikson: trẻ muốn tự làm, tự chọn.', course: k, bai: b2 },
  // Bài 3
  { vi: 'giai đoạn tiền thao tác', en: 'preoperational stage', def: 'Giai đoạn thứ hai (khoảng 2–7 tuổi) theo Piaget: dùng biểu tượng, chơi giả vờ, nhưng chưa có thao tác logic vững vàng.', course: k, bai: b3 },
  { vi: 'biểu tượng', en: 'symbols', def: 'Thứ đại diện cho thứ khác: từ ngữ, hình vẽ, đồ vật trong trò chơi giả vờ.', course: k, bai: b3 },
  { vi: 'chơi giả vờ', en: 'pretend play', def: 'Trò chơi trong đó trẻ để vật này đóng vai vật khác, người này đóng vai người khác.', course: k, bai: b3 },
  { vi: 'tập trung một chiều', en: 'centration', def: 'Chỉ chú ý vào một khía cạnh nổi bật, bỏ qua các khía cạnh khác.', course: k, bai: b3 },
  { vi: 'bảo toàn', en: 'conservation', def: 'Hiểu rằng lượng một thứ giữ nguyên khi hình dạng đổi, nếu không thêm hay bớt.', course: k, bai: b3 },
  { vi: 'tính tự coi mình là trung tâm', en: 'egocentrism', def: 'Khó hình dung sự việc từ góc nhìn người khác; không có nghĩa là ích kỷ.', course: k, bai: b3 },
  { vi: 'giai đoạn thao tác cụ thể', en: 'concrete operational stage', def: 'Giai đoạn thứ ba (khoảng 7–11 tuổi) theo Piaget: suy luận logic với sự vật cụ thể.', course: k, bai: b3 },
  { vi: 'vùng phát triển gần nhất', en: 'zone of proximal development (ZPD)', def: 'Khoảng giữa điều trẻ tự làm được và điều trẻ làm được khi có người giúp (Vygotsky).', course: k, bai: b3 },
  { vi: 'giàn giáo', en: 'scaffolding', def: 'Hình ảnh hỗ trợ nhiều lúc đầu rồi bớt dần khi trẻ làm được; do các nhà nghiên cứu sau phát triển từ ý Vygotsky.', course: k, bai: b3 },
  { vi: 'lời nói riêng', en: 'private speech', def: 'Lời trẻ tự nói với mình khi chơi, làm việc; theo hướng Vygotsky giúp trẻ tự điều khiển hành động.', course: k, bai: b3 },
  { vi: 'thuyết tâm trí', en: 'theory of mind', def: 'Hiểu rằng mình và người khác có mong muốn, ý định, niềm tin riêng, và niềm tin của người khác có thể sai.', course: k, bai: b3 },
  { vi: 'niềm tin sai', en: 'false belief', def: 'Niềm tin không khớp với thực tế; bài tập niềm tin sai kiểm tra trẻ có hiểu người khác có thể tin điều sai không.', course: k, bai: b3 },
  { vi: 'kiểu nuôi dạy độc đoán', en: 'authoritarian', def: 'Đòi hỏi vâng lời, quy tắc cứng, ít giải thích và lắng nghe (Baumrind).', course: k, bai: b3 },
  { vi: 'kiểu nuôi dạy dễ dãi', en: 'permissive', def: 'Ấm áp, chấp nhận nhưng ít yêu cầu và giới hạn (Baumrind).', course: k, bai: b3 },
  { vi: 'kiểu nuôi dạy có thẩm quyền', en: 'authoritative', def: 'Giới hạn rõ ràng kèm giải thích, lắng nghe, tôn trọng ý con (Baumrind).', course: k, bai: b3 },
  { vi: 'trì hoãn sự thỏa mãn', en: 'delay of gratification', def: 'Chờ đợi để nhận phần thưởng lớn hơn về sau thay vì phần thưởng nhỏ ngay lập tức.', course: k, bai: b3 },
  { vi: 'tái lặp về khái niệm', en: 'conceptual replication', def: 'Kiểm tra lại cùng câu hỏi nghiên cứu bằng cách làm hoặc dữ liệu khác với nghiên cứu gốc.', course: k, bai: b3 },
  { vi: 'chủ động hay mặc cảm tội lỗi', en: 'initiative versus guilt', def: 'Giai đoạn Erikson ở tuổi mẫu giáo: trẻ muốn tự khởi xướng, bày trò, đặt kế hoạch.', course: k, bai: b3 },
  { vi: 'siêng năng hay tự ti', en: 'industry versus inferiority', def: 'Giai đoạn Erikson ở tuổi tiểu học: trẻ học kỹ năng, cảm giác "mình làm được" hoặc thua kém.', course: k, bai: b3 },
];
