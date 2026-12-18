// Thuật ngữ Anh–Việt. Trang /thuat-ngu/ tự sinh từ đây. Mỗi mục: định nghĩa ngắn và bài có thuật ngữ
// (slug trong src/content/<học phần>/). Thuật ngữ phải xuất hiện (kèm tiếng Anh) trong bài tương ứng.
// Học phần 1 viết ngay trong tệp này; Học phần 2 ở src/data/phat-trien/thuat-ngu-1-3.ts và thuat-ngu-4-6.ts;
// Học phần 3 ở src/data/sinh-hoc/thuat-ngu-1-3.ts và thuat-ngu-4-6.ts; Học phần 4 ở src/data/pp-nghien-cuu/thuat-ngu-1-3.ts và thuat-ngu-4-6.ts;
// Học phần 5 ở src/data/thong-ke/thuat-ngu-1-3.ts và thuat-ngu-4-6.ts; Học phần 6 ở src/data/tu-duy-dao-duc/thuat-ngu-1-3.ts và thuat-ngu-4-6.ts.
import { terms as pt13 } from './phat-trien/thuat-ngu-1-3';
import { terms as pt46 } from './phat-trien/thuat-ngu-4-6';
import { terms as sh13 } from './sinh-hoc/thuat-ngu-1-3';
import { terms as sh46 } from './sinh-hoc/thuat-ngu-4-6';
import { terms as pp13 } from './pp-nghien-cuu/thuat-ngu-1-3';
import { terms as pp46 } from './pp-nghien-cuu/thuat-ngu-4-6';
import { terms as tk13 } from './thong-ke/thuat-ngu-1-3';
import { terms as tk46 } from './thong-ke/thuat-ngu-4-6';
import { terms as td13 } from './tu-duy-dao-duc/thuat-ngu-1-3';
import { terms as td46 } from './tu-duy-dao-duc/thuat-ngu-4-6';

export type TermCourse = 'nhap-mon' | 'phat-trien' | 'sinh-hoc' | 'pp-nghien-cuu' | 'thong-ke' | 'tu-duy-dao-duc';
export interface Term {
  vi: string;
  en: string;
  def: string;
  course: TermCourse;
  bai: string;
}

const b1 = '01-tam-ly-hoc-la-gi';
const b2 = '02-khoi-dau-khoa-hoc';
const b3 = '03-phan-tam-hoc-va-gestalt';
const b4 = '04-hanh-vi-va-nhan-van';
const b5 = '05-cac-goc-nhin-hien-dai';
const b6 = '06-tam-ly-hoc-hom-nay';
const k = 'nhap-mon' as const;

const termsNhapMon: Term[] = [
  // Bài 1
  { vi: 'tâm lý học', en: 'psychology', def: 'Khoa học nghiên cứu hành vi và các quá trình tinh thần.', course: k, bai: b1 },
  { vi: 'hành vi', en: 'behavior', def: 'Điều người khác có thể quan sát được ở một người hay một con vật.', course: k, bai: b1 },
  { vi: 'quá trình tinh thần', en: 'mental processes', def: 'Các quá trình bên trong như chú ý, nhớ, nghĩ, cảm; chỉ suy ra được từ lời kể, hành vi hoặc phép đo.', course: k, bai: b1 },
  { vi: 'giả thuyết', en: 'hypothesis', def: 'Một nhận định đủ cụ thể để kiểm tra bằng dữ liệu, có thể bị dữ liệu cho thấy là sai.', course: k, bai: b1 },
  { vi: 'bằng chứng thực nghiệm', en: 'empirical evidence', def: 'Dữ liệu thu thập từ quan sát hoặc thí nghiệm có kiểm soát, dùng để thử giả thuyết.', course: k, bai: b1 },
  { vi: 'lẽ thường', en: 'common sense', def: 'Kho kinh nghiệm sống thường ngày; hữu ích nhưng hay mâu thuẫn và khó bị bác bỏ.', course: k, bai: b1 },
  { vi: 'tương quan', en: 'correlation', def: 'Hai điều cùng thay đổi với nhau; chưa chắc cái này gây ra cái kia.', course: k, bai: b1 },
  { vi: 'nhân quả', en: 'causation', def: 'Quan hệ trong đó một yếu tố thực sự gây ra thay đổi ở yếu tố khác.', course: k, bai: b1 },
  { vi: 'mẫu', en: 'sample', def: 'Nhóm người thực sự tham gia một nghiên cứu.', course: k, bai: b1 },
  { vi: 'tái lặp', en: 'replication', def: 'Nhóm nghiên cứu khác làm lại và xem có thấy kết quả tương tự không.', course: k, bai: b1 },
  { vi: 'thiên lệch "biết rồi mà"', en: 'hindsight bias', def: 'Xu hướng tin rằng mình đã lường trước được kết quả sau khi đã biết nó.', course: k, bai: b1 },
  { vi: 'ngộ nhận', en: 'myth', def: 'Quan niệm phổ biến nghe có lý nhưng không đúng hoặc thiếu bằng chứng (ví dụ "chỉ dùng 10% bộ não").', course: k, bai: b1 },
  // Bài 2
  { vi: 'nội quan', en: 'introspection', def: 'Quan sát và báo cáo cẩn thận trải nghiệm của chính mình; điểm yếu là rất chủ quan.', course: k, bai: b2 },
  { vi: 'ý thức', en: 'consciousness', def: 'Trải nghiệm tức thời của một người về điều đang thấy, nghe, cảm.', course: k, bai: b2 },
  { vi: 'cấu trúc luận', en: 'structuralism', def: 'Hướng phân tích ý thức thành các yếu tố cơ bản.', course: k, bai: b2 },
  { vi: 'chức năng luận', en: 'functionalism', def: 'Hướng hỏi tâm trí và hành vi giúp con người làm được gì để thích nghi.', course: k, bai: b2 },
  // Bài 3
  { vi: 'phân tâm học', en: 'psychoanalysis', def: 'Hướng do Freud khởi xướng, nhấn mạnh quá trình vô thức và ảnh hưởng của trải nghiệm sớm.', course: k, bai: b3 },
  { vi: 'vô thức', en: 'the unconscious', def: 'Phần đời sống tinh thần diễn ra ngoài tầm ý thức nhưng được cho là vẫn ảnh hưởng đến hành vi (theo phân tâm học).', course: k, bai: b3 },
  { vi: 'cơ chế phòng vệ', en: 'defense mechanisms', def: 'Cách tâm trí "tự bảo vệ" trước điều khó chịu, theo phân tâm học; chưa được kiểm chứng đầy đủ.', course: k, bai: b3 },
  { vi: 'khó bị bác bỏ', en: 'unfalsifiable', def: 'Lời giải thích khớp với mọi kết quả nên không thể thiết kế thí nghiệm cho thấy nó sai.', course: k, bai: b3 },
  { vi: 'tâm lý học tâm động học', en: 'psychodynamic psychology', def: 'Nhóm hướng hiện đại quan tâm đến cảm xúc, quan hệ và động cơ ít được nhận ra.', course: k, bai: b3 },
  { vi: 'tâm lý học Gestalt', en: 'Gestalt psychology', def: 'Trường phái cho rằng ta tri giác các tổng thể có tổ chức, không chỉ cộng các mảnh cảm giác.', course: k, bai: b3 },
  { vi: 'chuyển động biểu kiến', en: 'apparent motion', def: 'Hiện tượng thấy chuyển động dù chỉ có các hình tĩnh xuất hiện lần lượt.', course: k, bai: b3 },
  { vi: 'nguyên tắc tổ chức tri giác', en: 'perceptual organization', def: 'Các quy tắc ta dùng để nhìn sự vật thành nhóm và hình trọn vẹn (gần nhau, giống nhau, khép kín, hình và nền).', course: k, bai: b3 },
  { vi: 'gần nhau', en: 'proximity', def: 'Nguyên tắc: những thứ nằm gần nhau được nhìn như một nhóm.', course: k, bai: b3 },
  { vi: 'giống nhau', en: 'similarity', def: 'Nguyên tắc: những thứ giống nhau được nhìn như một nhóm.', course: k, bai: b3 },
  { vi: 'khép kín', en: 'closure', def: 'Nguyên tắc: ta "tự điền" chỗ trống để thấy một hình trọn vẹn.', course: k, bai: b3 },
  { vi: 'hình và nền', en: 'figure-ground', def: 'Ta tách một vật nổi lên làm hình, phần còn lại làm nền.', course: k, bai: b3 },
  // Bài 4
  { vi: 'hành vi chủ nghĩa', en: 'behaviorism', def: 'Hướng chủ trương nghiên cứu khách quan hành vi quan sát được.', course: k, bai: b4 },
  { vi: 'tâm lý học nhân văn', en: 'humanistic psychology', def: 'Hướng nhấn mạnh trải nghiệm chủ quan, giá trị và tiềm năng phát triển của con người.', course: k, bai: b4 },
  { vi: 'điều kiện hóa cổ điển', en: 'classical conditioning', def: 'Một kích thích trung tính, lặp lại cùng kích thích tự nhiên, dần tự gây ra phản ứng.', course: k, bai: b4 },
  { vi: 'điều kiện hóa thao tác', en: 'operant conditioning', def: 'Hậu quả của hành vi làm hành vi đó tăng hoặc giảm.', course: k, bai: b4 },
  { vi: 'củng cố', en: 'reinforcement', def: 'Hậu quả làm cho hành vi có xu hướng lặp lại nhiều hơn.', course: k, bai: b4 },
  { vi: 'dập tắt', en: 'extinction', def: 'Trong điều kiện hóa, liên kết yếu dần khi kích thích có điều kiện (ví dụ tiếng chuông) lặp lại mà không còn đi kèm kích thích tự nhiên (thức ăn).', course: k, bai: b4 },
  { vi: 'lắng nghe tích cực', en: 'active listening', def: 'Cách nghe để hiểu người đối diện, phản hồi lại điều nghe được, không phán xét; do Rogers và Farson mô tả năm 1957.', course: k, bai: b4 },
  { vi: 'tự thể hiện', en: 'self-actualization', def: 'Trong cách trình bày phổ biến về Maslow: nhu cầu phát huy hết khả năng của mình (có sách gọi là hiện thực hóa bản thân).', course: k, bai: b4 },
  { vi: 'trị liệu bằng trò chuyện', en: 'talk therapy', def: 'Cách trị liệu chủ yếu dựa vào trò chuyện giữa nhà trị liệu và người được giúp đỡ.', course: k, bai: b4 },
  { vi: 'trừng phạt', en: 'punishment', def: 'Hậu quả khó chịu làm cho hành vi có xu hướng giảm đi.', course: k, bai: b4 },
  // Bài 5
  { vi: 'cách mạng nhận thức', en: 'cognitive revolution', def: 'Giai đoạn từ giữa thế kỷ 20 khi ngành quay lại nghiên cứu quá trình tinh thần bằng phương pháp khách quan.', course: k, bai: b5 },
  { vi: 'xử lý thông tin', en: 'information processing', def: 'Ẩn dụ xem tâm trí như hệ thống nhận, giữ và biến đổi thông tin.', course: k, bai: b5 },
  { vi: 'cơ sở sinh học', en: 'biological basis', def: 'Phần não, hệ thần kinh, hormone, gen liên quan đến hành vi.', course: k, bai: b5 },
  { vi: 'tiến hóa', en: 'evolution', def: 'Quá trình thay đổi qua nhiều thế hệ; trong tâm lý học, góc nhìn hỏi hành vi có chức năng sinh tồn gì (còn tranh cãi).', course: k, bai: b5 },
  { vi: 'góc văn hóa và xã hội', en: 'sociocultural perspective', def: 'Góc nhìn nhấn mạnh ảnh hưởng của gia đình, nhóm và văn hóa lên suy nghĩ và hành vi.', course: k, bai: b5 },
  { vi: 'mô hình sinh học, tâm lý, xã hội', en: 'biopsychosocial model', def: 'Khung nhìn một hiện tượng qua ba nhóm yếu tố cùng lúc: sinh học, tâm lý, xã hội.', course: k, bai: b5 },
  { vi: 'đa nguyên', en: 'pluralistic', def: 'Nhiều góc nhìn được dùng đồng thời, tùy câu hỏi.', course: k, bai: b5 },
  // Bài 6
  { vi: 'tâm lý học tích cực', en: 'positive psychology', def: 'Hướng nghiên cứu điểm mạnh, hạnh phúc và ý nghĩa sống, không chỉ bệnh lý.', course: k, bai: b6 },
  { vi: 'tư duy phát triển', en: 'growth mindset', def: 'Niềm tin rằng năng lực có thể phát triển qua nỗ lực; hiệu quả trong nghiên cứu lớn là nhỏ.', course: k, bai: b6 },
  { vi: 'khủng hoảng tái lặp', en: 'replication crisis', def: 'Giai đoạn ngành nhận ra nhiều kết quả không lặp lại được như bản gốc.', course: k, bai: b6 },
  { vi: 'khoa học mở', en: 'open science', def: 'Các cách làm giúp người khác kiểm tra nghiên cứu: công bố kế hoạch, chia sẻ dữ liệu, làm lại nghiên cứu.', course: k, bai: b6 },
  { vi: 'WEIRD', en: 'WEIRD', def: 'Western, Educated, Industrialized, Rich, Democratic (phương Tây, có học vấn, công nghiệp hóa, giàu có, dân chủ): cách gọi của Henrich, Heine và Norenzayan cho các xã hội mà phần lớn mẫu nghiên cứu đến từ đó, hạn chế khi khái quát.', course: k, bai: b6 },
  { vi: 'tự kiểm tra', en: 'practice testing', def: 'Tự trả lời câu hỏi để nhớ lại, thay vì chỉ đọc lại; kỹ thuật học hữu ích cao.', course: k, bai: b6 },
  { vi: 'học giãn cách', en: 'distributed practice', def: 'Chia việc học thành nhiều lần cách nhau thay vì học dồn một lần.', course: k, bai: b6 },
];

/** Mọi thuật ngữ, theo thứ tự: Học phần 1, 2, 3, 4, 5 rồi 6. Một thuật ngữ có thể xuất hiện ở nhiều bài (nhiều mục). */
export const terms: Term[] = [...termsNhapMon, ...pt13, ...pt46, ...sh13, ...sh46, ...pp13, ...pp46, ...tk13, ...tk46, ...td13, ...td46];

/** Khóa gộp: cùng tên tiếng Việt và tiếng Anh (không phân biệt hoa thường) coi là một thuật ngữ. */
export const khoaThuatNgu = (t: Pick<Term, 'vi' | 'en'>) => `${t.vi.toLowerCase().trim()}|${t.en.toLowerCase().trim()}`;

export interface NhomThuatNgu {
  vi: string;
  en: string;
  /** Định nghĩa của lần xuất hiện đầu tiên (Học phần 1 trước, rồi theo thứ tự bài). */
  def: string;
  /** Các bài có thuật ngữ này. */
  noi: { course: TermCourse; bai: string }[];
}

/** Gộp thuật ngữ trùng (ví dụ "vị thành niên" ở bài 1 và bài 4 Học phần 2): một mục, link tới mọi bài. */
export function nhomThuatNgu(list: Term[] = terms): NhomThuatNgu[] {
  const m = new Map<string, NhomThuatNgu>();
  for (const t of list) {
    const k = khoaThuatNgu(t);
    const g = m.get(k);
    if (g) {
      if (!g.noi.some((n) => n.course === t.course && n.bai === t.bai)) g.noi.push({ course: t.course, bai: t.bai });
    } else m.set(k, { vi: t.vi, en: t.en, def: t.def, noi: [{ course: t.course, bai: t.bai }] });
  }
  return [...m.values()];
}

/** Số thuật ngữ khác nhau của một học phần (đã gộp mục trùng). */
export const soThuatNgu = (course: TermCourse) => nhomThuatNgu(terms.filter((t) => t.course === course)).length;
