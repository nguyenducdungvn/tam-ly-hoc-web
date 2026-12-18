// Dữ liệu cho các minh họa của Học phần 2 (SPEC §13c, §15). Mọi câu chữ lấy từ bài giảng tương ứng
// trong src/content/phat-trien/ và các nguồn đã có ở docs/SOURCES.md. Chủ dự án sửa chữ ở đây, không cần đụng mã giao diện.

/** slug bài chuyên sâu Học phần 2 theo số thứ tự bài. */
export const baiPT: Record<number, string> = {
  1: '01-phat-trien-suot-doi-la-gi',
  2: '02-thai-ky-so-sinh-va-nhung-nam-dau',
  3: '03-tuoi-mam-non-va-tuoi-di-hoc',
  4: '04-tuoi-vi-thanh-nien',
  5: '05-tuoi-truong-thanh',
  6: '06-tuoi-gia-va-cuoi-doi',
};

/** Mã nguồn mà mỗi minh họa dẫn (để trang bài thêm vào mục "Nguồn" nếu bài chưa liệt kê). */
export const nguonMinhHoaPT: Record<string, string[]> = {
  'sinh-thai': ['S-PD-04'],
  'dong-doi': ['S-ND-25', 'S-PD-05'],
  'linh-hoat-ket-tinh': ['S-PD-18', 'S-PD-19'],
  'niem-tin-sai': ['S-PD-10'],
};

// ---------- Mô hình sinh thái (bài 1) ----------
export interface VongSinhThai {
  key: string;
  ten: string;
  en: string;
  /** Ý nghĩa của vòng (theo bài 1). */
  y: string;
  /** Ví dụ gia đình Việt lấy từ bài 1 (bé Na là nhân vật hư cấu). */
  vd: string;
  /** Vòng do giáo trình về sau bổ sung, không có trong sách 1979. */
  boSung?: boolean;
}
export const vongSinhThai: VongSinhThai[] = [
  {
    key: 'vi', ten: 'Vi hệ', en: 'microsystem',
    y: 'Những nơi và những người trẻ trực tiếp tiếp xúc hằng ngày: gia đình, lớp học, nhóm bạn, người trông trẻ.',
    vd: 'Với bé Na: bố mẹ, bà nội, cô giáo, bạn cùng bàn.',
  },
  {
    key: 'trung', ten: 'Trung hệ', en: 'mesosystem',
    y: 'Mối liên hệ giữa các vi hệ với nhau.',
    vd: 'Bố mẹ có nói chuyện với cô giáo không? Bà nội và mẹ có thống nhất cách dỗ Na đi ngủ không? Nhà và trường "nói cùng một tiếng" hay mâu thuẫn nhau.',
  },
  {
    key: 'ngoai', ten: 'Ngoại hệ', en: 'exosystem',
    y: 'Những môi trường trẻ không trực tiếp tham gia nhưng vẫn ảnh hưởng tới trẻ.',
    vd: 'Công ty của bố bắt tăng ca suốt mùa cuối năm, bố về nhà muộn và mệt, ít thời gian đọc truyện cùng Na. Na chưa bao giờ đến công ty bố, nhưng công ty ấy vẫn chạm tới buổi tối của Na.',
  },
  {
    key: 'vi-mo', ten: 'Vĩ hệ', en: 'macrosystem',
    y: 'Văn hóa, giá trị, luật lệ, điều kiện kinh tế chung của xã hội.',
    vd: 'Quan niệm coi trọng việc học, tục lệ ông bà ở cùng con cháu, chính sách giáo dục, mức sống chung của đất nước.',
  },
  {
    key: 'thoi-gian', ten: 'Hệ thời gian', en: 'chronosystem', boSung: true,
    y: 'Những thay đổi theo thời gian, như một lần chuyển nhà, bố mẹ chia tay, hay một biến cố lớn của xã hội.',
    vd: 'Nhiều giáo trình hiện nay vẽ thêm vòng này. Bài chưa có nguồn đã đối chiếu cho phần bổ sung, nên chỉ nêu như cách trình bày thường gặp.',
  },
];

// ---------- Dòng đời: Erikson và Piaget (bài 4, dùng nội dung bài 2–6) ----------
export interface MocDoi {
  key: string;
  /** Nhóm: giai đoạn tâm lý xã hội của Erikson hay giai đoạn nhận thức của Piaget. */
  loai: 'erikson' | 'piaget';
  so: number;
  ten: string;
  en: string;
  /** Tuổi luôn ghi "khoảng". */
  tuoi: string;
  text: string;
  nguon: string;
  /** Bài trình bày giai đoạn này (0 = học phần chưa trình bày chi tiết). */
  bai: number;
  /** Vị trí trên trục dòng đời, 0–100 (chỉ để vẽ, không phải tỉ lệ tuổi). */
  tu: number;
  den: number;
}
export const mocDoi: MocDoi[] = [
  { key: 'e1', loai: 'erikson', so: 1, ten: 'Tin tưởng hay nghi ngờ', en: 'trust versus mistrust', tuoi: 'khoảng năm đầu', bai: 2, nguon: 'S-ND-25', tu: 0, den: 8,
    text: 'Khi nhu cầu được đáp ứng một cách ổn định, trẻ hình thành cảm giác rằng thế giới và con người đáng tin cậy.' },
  { key: 'e2', loai: 'erikson', so: 2, ten: 'Tự chủ hay xấu hổ, hoài nghi', en: 'autonomy versus shame and doubt', tuoi: 'khoảng 1–3 tuổi', bai: 2, nguon: 'S-ND-25', tu: 8, den: 18,
    text: 'Trẻ muốn tự làm, tự ăn, tự đi, tự chọn; được khuyến khích trong giới hạn an toàn thì hình thành cảm giác tự chủ. Bé hai tuổi nhất định "con tự xúc!" là chuyện phát triển bình thường, không phải "bướng".' },
  { key: 'e3', loai: 'erikson', so: 3, ten: 'Chủ động hay mặc cảm tội lỗi', en: 'initiative versus guilt', tuoi: 'khoảng tuổi mẫu giáo', bai: 3, nguon: 'S-ND-25', tu: 18, den: 28,
    text: 'Trẻ muốn tự khởi xướng, bày trò, đặt kế hoạch ("con với bạn làm nhà bằng chăn nhé"). Được khuyến khích trong giới hạn an toàn, trẻ hình thành cảm giác chủ động.' },
  { key: 'e4', loai: 'erikson', so: 4, ten: 'Siêng năng hay tự ti', en: 'industry versus inferiority', tuoi: 'khoảng tuổi tiểu học', bai: 3, nguon: 'S-ND-25', tu: 28, den: 40,
    text: 'Trẻ học các kỹ năng ở trường và ở nhà, và so sánh mình với bạn. Cảm giác "mình làm được" giúp hình thành tính siêng năng; bị so sánh liên tục có thể dẫn tới cảm giác thua kém.' },
  { key: 'e5', loai: 'erikson', so: 5, ten: 'Bản sắc và mơ hồ vai trò', en: 'identity vs. role confusion', tuoi: 'khoảng tuổi vị thành niên', bai: 4, nguon: 'S-ND-25', tu: 40, den: 52,
    text: 'Đi tìm cảm nhận tương đối thống nhất về "mình là ai, mình coi trọng điều gì, mình muốn đi về đâu". Thử nhiều vai, nghi ngờ, đổi ý một thời gian là điều bình thường.' },
  { key: 'e6', loai: 'erikson', so: 6, ten: 'Gần gũi và cô lập', en: 'intimacy vs. isolation', tuoi: 'khoảng tuổi trẻ', bai: 5, nguon: 'S-ND-25', tu: 52, den: 64,
    text: 'Xây dựng những quan hệ thân thiết, sâu sắc (tình yêu, tình bạn, quan hệ tin cậy) mà không đánh mất chính mình.' },
  { key: 'e7', loai: 'erikson', so: 7, ten: 'Sáng tạo và trì trệ', en: 'generativity vs. stagnation', tuoi: 'khoảng tuổi trung niên', bai: 5, nguon: 'S-ND-25', tu: 64, den: 82,
    text: 'Chăm lo cho thế hệ sau và đóng góp điều gì đó vượt ra ngoài bản thân: nuôi dạy con cháu, kèm cặp đồng nghiệp trẻ, làm việc có ích cho cộng đồng.' },
  { key: 'e8', loai: 'erikson', so: 8, ten: 'Toàn vẹn và tuyệt vọng', en: 'integrity vs. despair', tuoi: 'khoảng tuổi già', bai: 6, nguon: 'S-ND-25', tu: 82, den: 100,
    text: 'Nhìn lại cuộc đời: thấy cuộc đời ấy, với cả điều được và chưa được, có ý nghĩa và chấp nhận được, hay chủ yếu thấy tiếc nuối. Hầu hết mọi người có cả hai cảm giác ở những mức độ khác nhau.' },
  { key: 'p1', loai: 'piaget', so: 1, ten: 'Cảm giác – vận động', en: 'sensorimotor stage', tuoi: 'khoảng 0–2 tuổi', bai: 2, nguon: 'S-PD-05', tu: 0, den: 14,
    text: 'Trẻ hiểu thế giới qua giác quan và hành động. Nhiều nghiên cứu về sau cho rằng trẻ có thể hiểu sớm hơn Piaget mô tả.' },
  { key: 'p2', loai: 'piaget', so: 2, ten: 'Tiền thao tác', en: 'preoperational stage', tuoi: 'khoảng 2–7 tuổi', bai: 3, nguon: 'S-PD-05', tu: 14, den: 30,
    text: 'Trẻ dùng biểu tượng, chơi giả vờ, nhưng dễ bị một khía cạnh nổi bật đánh lừa.' },
  { key: 'p3', loai: 'piaget', so: 3, ten: 'Thao tác cụ thể', en: 'concrete operational stage', tuoi: 'khoảng 7–11 tuổi', bai: 3, nguon: 'S-PD-05', tu: 30, den: 42,
    text: 'Trẻ suy luận logic được với sự vật cụ thể. Nhiều nghiên cứu sau cho rằng trẻ thường làm được sớm hơn khi bài tập quen thuộc và dễ hiểu.' },
  { key: 'p4', loai: 'piaget', so: 4, ten: 'Giai đoạn thứ tư', en: 'formal operational stage', tuoi: 'sau giai đoạn thao tác cụ thể', bai: 0, nguon: 'S-PD-05', tu: 42, den: 54,
    text: 'Piaget mô tả bốn giai đoạn; học phần này mới trình bày chi tiết ba giai đoạn đầu (bài 2 và bài 3). Hãy đọc thêm giáo trình tiếng Việt S-PD-01 nếu muốn tìm hiểu giai đoạn thứ tư.' },
];

// ---------- Trí tuệ linh hoạt và kết tinh (bài 5) ----------
export const triTue = [
  {
    key: 'linh-hoat', ten: 'Trí tuệ linh hoạt', en: 'fluid intelligence',
    y: 'Khả năng suy luận, giải quyết vấn đề mới, nhận ra quy luật trong tình huống chưa gặp bao giờ, không dựa nhiều vào kiến thức đã học.',
    xu: 'Có xu hướng giảm dần từ một thời điểm nào đó ở tuổi trưởng thành.',
    vd: 'Minh cài đặt chiếc điện thoại mới cho ông trong năm phút.',
  },
  {
    key: 'ket-tinh', ten: 'Trí tuệ kết tinh', en: 'crystallized intelligence',
    y: 'Vốn hiểu biết, từ ngữ, kỹ năng và kinh nghiệm tích lũy qua học tập và đời sống.',
    xu: 'Được duy trì hoặc tiếp tục tăng lâu hơn.',
    vd: 'Ông Bảy chỉ cần nghe hai câu là biết ngay ai trong họ đang giận ai và nên nói chuyện với ai trước.',
  },
];

// ---------- Bài tập niềm tin sai (bài 3) ----------
/** Bốn khung tranh. Su và Bo là hai bạn nhỏ hư cấu. */
export const khungNiemTin = [
  'Su và Bo chơi trong phòng. Có một cái giỏ và một cái hộp. Su cất hòn bi vào giỏ.',
  'Su đi ra ngoài. Hòn bi vẫn nằm trong giỏ.',
  'Lúc Su vắng mặt, Bo lấy hòn bi trong giỏ ra và cất sang hộp. Su không nhìn thấy.',
  'Su quay lại và muốn chơi tiếp với hòn bi.',
];
