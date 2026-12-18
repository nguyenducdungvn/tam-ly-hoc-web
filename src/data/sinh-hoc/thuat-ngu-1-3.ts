// Thuật ngữ Anh–Việt Học phần 3 (Tâm lý học sinh học), chủ đề 1–3. Định dạng như src/data/thuat-ngu.ts nhưng course = 'sinh-hoc'.
// Kiểu khai báo cục bộ, tương thích với Term trong src/data/thuat-ngu.ts (tệp đó gộp danh sách này vào bảng thuật ngữ chung).
// Mỗi thuật ngữ xuất hiện in đậm kèm tiếng Anh trong bài tương ứng (slug trong src/content/sinh-hoc/).
export interface TermSH {
  vi: string;
  en: string;
  def: string;
  course: 'sinh-hoc';
  bai: string;
}

const b1 = '01-no-ron-va-tin-hieu-than-kinh';
const b2 = '02-he-than-kinh-va-cac-vung-nao';
const b3 = '03-nghien-cuu-nao-tinh-deo-gen-va-moi-truong';
const k = 'sinh-hoc' as const;

export const terms: TermSH[] = [
  // Bài 1
  { vi: 'nơ-ron', en: 'neuron', def: 'Tế bào thần kinh, chuyên nhận, xử lý và truyền tín hiệu.', course: k, bai: b1 },
  { vi: 'tế bào thần kinh đệm', en: 'glial cells', def: 'Các tế bào quanh nơ-ron: nâng đỡ, nuôi dưỡng, dọn dẹp, bảo vệ; một số loại tạo bao myelin. Số lượng xấp xỉ số nơ-ron.', course: k, bai: b1 },
  { vi: 'đuôi gai', en: 'dendrite', def: 'Các nhánh ngắn của nơ-ron, nhận tín hiệu từ nơ-ron khác.', course: k, bai: b1 },
  { vi: 'thân tế bào', en: 'cell body', def: 'Còn gọi là soma. Phần chứa nhân của nơ-ron, giữ tế bào sống và cộng dồn tín hiệu nhận được.', course: k, bai: b1 },
  { vi: 'sợi trục', en: 'axon', def: 'Sợi dài dẫn tín hiệu đi xa khỏi thân tế bào.', course: k, bai: b1 },
  { vi: 'bao myelin', en: 'myelin sheath', def: 'Lớp bọc nhiều đoạn quanh sợi trục, do tế bào đệm tạo ra, giúp tín hiệu đi nhanh hơn.', course: k, bai: b1 },
  { vi: 'cúc tận cùng', en: 'axon terminal', def: 'Đầu tận cùng của sợi trục, nơi giải phóng chất dẫn truyền thần kinh.', course: k, bai: b1 },
  { vi: 'điện thế nghỉ', en: 'resting potential', def: 'Chênh lệch điện giữa trong và ngoài nơ-ron khi nơ-ron không phát xung.', course: k, bai: b1 },
  { vi: 'kênh ion', en: 'ion channel', def: '"Cánh cửa" trên màng tế bào cho từng loại ion đi qua.', course: k, bai: b1 },
  { vi: 'ngưỡng', en: 'threshold', def: 'Mức thay đổi điện thế mà khi đạt tới thì nơ-ron phát điện thế hoạt động.', course: k, bai: b1 },
  { vi: 'điện thế hoạt động', en: 'action potential', def: 'Đợt đảo chiều điện thế rất ngắn lan dọc sợi trục khi nơ-ron vượt ngưỡng (Hodgkin và Huxley mô tả).', course: k, bai: b1 },
  { vi: 'nguyên tắc tất cả hoặc không', en: 'all-or-none principle', def: 'Vượt ngưỡng thì xung phát đủ độ lớn, chưa tới ngưỡng thì không phát.', course: k, bai: b1 },
  { vi: 'xi-náp', en: 'synapse', def: 'Chỗ tiếp nối giữa hai nơ-ron (hoặc nơ-ron với cơ), nơi tín hiệu được chuyển đi.', course: k, bai: b1 },
  { vi: 'khe xi-náp', en: 'synaptic cleft', def: 'Khoảng hở rất hẹp giữa cúc tận cùng và nơ-ron nhận.', course: k, bai: b1 },
  { vi: 'chất dẫn truyền thần kinh', en: 'neurotransmitter', def: 'Chất hóa học do nơ-ron giải phóng để truyền tín hiệu qua xi-náp.', course: k, bai: b1 },
  { vi: 'thụ thể', en: 'receptor', def: 'Phân tử trên màng tế bào nhận, nơi chất dẫn truyền gắn vào như chìa tra vào ổ khóa.', course: k, bai: b1 },
  { vi: 'tác động kích thích', en: 'excitatory', def: 'Tác động làm nơ-ron nhận dễ phát xung hơn.', course: k, bai: b1 },
  { vi: 'tác động ức chế', en: 'inhibitory', def: 'Tác động làm nơ-ron nhận khó phát xung hơn.', course: k, bai: b1 },
  { vi: 'glutamate', en: 'glutamate', def: 'Chất dẫn truyền kích thích phổ biến nhất trong não; tham gia vào học và ghi nhớ.', course: k, bai: b1 },
  { vi: 'GABA', en: 'gamma-aminobutyric acid', def: 'Chất dẫn truyền ức chế chính trong não; giúp "hãm" hoạt động, giữ cân bằng.', course: k, bai: b1 },
  { vi: 'acetylcholine', en: 'acetylcholine', def: 'Chất dẫn truyền giúp co cơ ở chỗ nối thần kinh với cơ; trong não tham gia chú ý và trí nhớ.', course: k, bai: b1 },
  { vi: 'dopamine', en: 'dopamine', def: 'Chất dẫn truyền tham gia vận động, động cơ, học qua phần thưởng; không phải "chất hạnh phúc".', course: k, bai: b1 },
  { vi: 'serotonin', en: 'serotonin', def: 'Chất dẫn truyền tham gia điều hòa tâm trạng, giấc ngủ, ăn uống, tiêu hóa và nhiều chức năng khác.', course: k, bai: b1 },
  { vi: 'noradrenaline', en: 'norepinephrine', def: 'Chất dẫn truyền tham gia tỉnh táo, cảnh giác, phản ứng khi gặp nguy hiểm hoặc căng thẳng.', course: k, bai: b1 },
  { vi: 'tái hấp thu', en: 'reuptake', def: 'Nơ-ron gửi thu hồi chất dẫn truyền từ khe xi-náp để dùng lại.', course: k, bai: b1 },
  { vi: 'tổng quan ô', en: 'umbrella review', def: 'Bài tổng hợp lại các tổng quan hệ thống và phân tích gộp đã có về một câu hỏi.', course: k, bai: b1 },
  { vi: 'cung phản xạ', en: 'reflex arc', def: 'Đường tín hiệu từ thụ thể qua tủy sống tới cơ, cho phép phản ứng nhanh trước khi não ý thức.', course: k, bai: b1 },
  // Bài 2
  { vi: 'hệ thần kinh trung ương', en: 'central nervous system', def: 'Viết tắt CNS. Gồm não và tủy sống.', course: k, bai: b2 },
  { vi: 'não', en: 'brain', def: 'Cơ quan thần kinh trong hộp sọ; cùng tủy sống tạo thành hệ thần kinh trung ương.', course: k, bai: b2 },
  { vi: 'tủy sống', en: 'spinal cord', def: 'Phần thần kinh trung ương nằm trong cột sống, nối não với cơ thể; một số phản xạ hoàn tất tại đây.', course: k, bai: b2 },
  { vi: 'hệ thần kinh ngoại biên', en: 'peripheral nervous system', def: 'Viết tắt PNS. Các dây thần kinh nối hệ trung ương với phần còn lại của cơ thể.', course: k, bai: b2 },
  { vi: 'hệ thần kinh cơ thể', en: 'somatic nervous system', def: 'Phần ngoại biên đưa cảm giác về trung ương và đưa lệnh tới các cơ điều khiển theo ý muốn.', course: k, bai: b2 },
  { vi: 'hệ thần kinh tự chủ', en: 'autonomic nervous system', def: 'Phần ngoại biên điều hòa nhịp tim, nhịp thở, tiêu hóa, tiết mồ hôi mà ta thường không chủ ý điều khiển.', course: k, bai: b2 },
  { vi: 'hệ thần kinh giao cảm', en: 'sympathetic nervous system', def: 'Nhánh tự chủ chuẩn bị cơ thể đối phó thử thách: tim nhanh, thở nhanh, tiêu hóa chậm lại.', course: k, bai: b2 },
  { vi: 'hệ đối giao cảm', en: 'parasympathetic nervous system', def: 'Nhánh tự chủ đưa cơ thể về trạng thái nghỉ ngơi, hồi phục.', course: k, bai: b2 },
  { vi: 'thân não', en: 'brainstem', def: 'Phần nối tủy sống với não (hành não, cầu não, não giữa); tham gia điều hòa thở, nhịp tim, tỉnh táo.', course: k, bai: b2 },
  { vi: 'hành não', en: 'medulla', def: 'Phần thấp nhất của thân não, nối với tủy sống; tham gia điều hòa thở và nhịp tim.', course: k, bai: b2 },
  { vi: 'cầu não', en: 'pons', def: 'Phần giữa của thân não, nằm trên hành não.', course: k, bai: b2 },
  { vi: 'não giữa', en: 'midbrain', def: 'Phần trên của thân não, nối với các cấu trúc phía trên.', course: k, bai: b2 },
  { vi: 'tiểu não', en: 'cerebellum', def: 'Phần não phía sau dưới, giúp phối hợp cử động, thăng bằng, học kỹ năng vận động.', course: k, bai: b2 },
  { vi: 'đồi thị', en: 'thalamus', def: 'Trạm trung chuyển phần lớn thông tin cảm giác lên vỏ não.', course: k, bai: b2 },
  { vi: 'vùng dưới đồi', en: 'hypothalamus', def: 'Vùng nhỏ điều hòa đói, khát, thân nhiệt, nhịp ngủ thức và điều khiển nội tiết qua tuyến yên.', course: k, bai: b2 },
  { vi: 'hệ viền', en: 'limbic system', def: 'Tên gọi chung (khá lỏng) cho nhóm cấu trúc liên quan cảm xúc, động cơ, trí nhớ.', course: k, bai: b2 },
  { vi: 'hồi hải mã', en: 'hippocampus', def: 'Cấu trúc sâu trong thùy thái dương, quan trọng cho việc tạo ký ức mới và định hướng không gian.', course: k, bai: b2 },
  { vi: 'hạch hạnh nhân', en: 'amygdala', def: 'Cụm nhỏ gần hồi hải mã, tham gia nhận ra điều đáng chú ý về cảm xúc, nhất là đe dọa.', course: k, bai: b2 },
  { vi: 'đại não', en: 'cerebrum', def: 'Phần lớn nhất của não người, gồm hai bán cầu.', course: k, bai: b2 },
  { vi: 'thùy', en: 'lobes', def: 'Các phần lớn của mỗi bán cầu: trán, đỉnh, thái dương, chẩm.', course: k, bai: b2 },
  { vi: 'vỏ não', en: 'cerebral cortex', def: 'Lớp ngoài cùng nhiều nếp nhăn của đại não.', course: k, bai: b2 },
  { vi: 'bán cầu não', en: 'cerebral hemispheres', def: 'Hai nửa trái và phải của đại não.', course: k, bai: b2 },
  { vi: 'thể chai', en: 'corpus callosum', def: 'Bó sợi thần kinh lớn nối hai bán cầu.', course: k, bai: b2 },
  { vi: 'thùy trán', en: 'frontal lobe', def: 'Thùy phía trước: lập kế hoạch, ra quyết định, kiềm chế hành vi, vận động theo ý muốn.', course: k, bai: b2 },
  { vi: 'thùy đỉnh', en: 'parietal lobe', def: 'Thùy phía trên: cảm giác thân thể, định hướng không gian, chú ý.', course: k, bai: b2 },
  { vi: 'thùy thái dương', en: 'temporal lobe', def: 'Thùy hai bên: nghe, hiểu lời nói, nhận ra khuôn mặt và đồ vật, trí nhớ.', course: k, bai: b2 },
  { vi: 'thùy chẩm', en: 'occipital lobe', def: 'Thùy phía sau: xử lý thông tin thị giác.', course: k, bai: b2 },
  { vi: 'vỏ não trước trán', en: 'prefrontal cortex', def: 'Phần trước nhất của thùy trán, liên quan cân nhắc hậu quả, trì hoãn mong muốn, điều chỉnh cách cư xử.', course: k, bai: b2 },
  { vi: 'đột quỵ', en: 'stroke', def: 'Tình trạng một vùng não bị thiếu máu nuôi (hoặc chảy máu), dân gian gọi là tai biến mạch máu não.', course: k, bai: b2 },
  { vi: 'não tách đôi', en: 'split-brain', def: 'Tình trạng hai bán cầu không trao đổi được với nhau sau khi cắt thể chai để chữa động kinh.', course: k, bai: b2 },
  { vi: 'bộ diễn giải', en: 'interpreter', def: 'Theo Gazzaniga, chức năng của bán cầu trái tạo ra lời giải thích hợp lý cho hành vi, kể cả khi không biết nguyên nhân thật.', course: k, bai: b2 },
  // Bài 3
  { vi: 'chứng quên thuận chiều', en: 'anterograde amnesia', def: 'Không tạo được ký ức mới sau tổn thương, như trường hợp bệnh nhân H.M.', course: k, bai: b3 },
  { vi: 'điện não đồ', en: 'electroencephalography', def: 'Viết tắt EEG. Ghi dao động điện trên da đầu do hoạt động của nhiều nơ-ron; rất nhanh về thời gian, khó biết nguồn.', course: k, bai: b3 },
  { vi: 'chụp cộng hưởng từ chức năng', en: 'functional magnetic resonance imaging', def: 'Viết tắt fMRI. Đo thay đổi lượng máu giàu oxy ở các vùng não; khá rõ vị trí, chậm và gián tiếp.', course: k, bai: b3 },
  { vi: 'tính dẻo của não', en: 'neuroplasticity', def: 'Khả năng hệ thần kinh thay đổi cấu trúc và cách hoạt động theo kinh nghiệm, học tập, tổn thương.', course: k, bai: b3 },
  { vi: 'tăng cường dài hạn', en: 'long-term potentiation', def: 'Viết tắt LTP. Xi-náp truyền tín hiệu mạnh hơn trong thời gian dài sau kích thích lặp lại; phát hiện trên thỏ, là cơ chế ứng viên cho việc học.', course: k, bai: b3 },
  { vi: 'gen', en: 'gene', def: 'Đoạn trong chuỗi DNA mang thông tin để cơ thể tạo ra các phân tử cần thiết.', course: k, bai: b3 },
  { vi: 'di truyền học hành vi', en: 'behavioral genetics', def: 'Ngành nghiên cứu khác biệt về gen và môi trường liên quan thế nào tới khác biệt trong hành vi.', course: k, bai: b3 },
  { vi: 'nghiên cứu sinh đôi', en: 'twin study', def: 'So sánh mức giống nhau của cặp sinh đôi cùng trứng và khác trứng để ước lượng phần di truyền và phần môi trường.', course: k, bai: b3 },
  { vi: 'sinh đôi cùng trứng', en: 'identical twins', def: 'Còn gọi là monozygotic twins. Cặp sinh đôi có bộ gen gần như giống hệt nhau.', course: k, bai: b3 },
  { vi: 'sinh đôi khác trứng', en: 'fraternal twins', def: 'Còn gọi là dizygotic twins. Cặp sinh đôi giống nhau về gen ở mức trung bình như anh chị em ruột.', course: k, bai: b3 },
  { vi: 'hệ số di truyền', en: 'heritability', def: 'Phần khác biệt giữa các người trong một quần thể, ở một môi trường, quy được cho khác biệt gen; không nói về một người.', course: k, bai: b3 },
];
