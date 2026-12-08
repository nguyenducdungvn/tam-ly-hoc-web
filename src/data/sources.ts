// Nguồn dùng trên các trang giới thiệu. Bản đầy đủ (kèm mức chắc chắn và ghi chú) nằm ở docs/SOURCES.md; hai nơi phải khớp nhau.
// Mức kiểm chứng (field level): "doi" = agent chủ đã đối chiếu 08/12/2026 (Crossref/trang gốc); "kinh-dien" = tài liệu kinh điển chưa đối chiếu bản gốc; "tb" = còn cần kiểm một phần.
export interface Source {
  code: string;
  cite: string;
  url?: string;
  level?: 'doi' | 'kinh-dien' | 'tb';
}

const list: Source[] = [
  { code: 'S-QC-01', cite: 'Thông tư 17/2021/TT-BGDĐT, Điều 7 khoản 1a (1 tín chỉ = 50 giờ học tập định mức), trích qua trang thuviennhadat.vn.', url: 'https://thuviennhadat.vn/phap-luat/dao-tao-theo-tin-chi-dai-hoc-la-gi-mot-tin-chi-dai-hoc-hoc-trong-bao-lau-605238.html', level: 'tb' },
  { code: 'S-QC-02', cite: 'Thông tư 17/2021/TT-BGDĐT: cử nhân tối thiểu 120 tín chỉ, tóm tắt tại luatvietnam.vn.', url: 'https://luatvietnam.vn/tin-phap-luat/chuan-chuong-trinh-dao-tao-dai-hoc-tu-07-8-2021-230-31237-article.html', level: 'tb' },
  { code: 'S-CT-01', cite: 'Trường ĐH KHXH&NV, ĐHQG Hà Nội. Chương trình đào tạo cử nhân Tâm lý học hệ chuẩn (QĐ 4433/QĐ-XHNV, 27/11/2019).', url: 'https://ussh.vnu.edu.vn/uploads/ussh/dao-tao/2023_11/ctdt-nganh-tam-ly-hoc-he-chuan.pdf', level: 'tb' },
  { code: 'S-CT-02', cite: 'American Psychological Association (2023). APA Guidelines for the Undergraduate Psychology Major, Version 3.0.', url: 'https://www.apa.org/ed/precollege/undergrad/guidelines-psychology-major.pdf', level: 'tb' },
  { code: 'S-ND-01', cite: 'Rogers, C. R., & Farson, R. E. (1957). Active Listening. Industrial Relations Center, University of Chicago.', level: 'kinh-dien' },
  { code: 'S-ND-02', cite: 'Rosenberg, M. B. (2015). Nonviolent Communication: A Language of Life (3rd ed.). PuddleDancer Press. Trang của tổ chức Center for Nonviolent Communication:', url: 'https://www.cnvc.org/', level: 'kinh-dien' },
  { code: 'S-ND-03', cite: 'Ross, L. (1977). The intuitive psychologist and his shortcomings: Distortions in the attribution process. Advances in Experimental Social Psychology, 10, 173-220.', url: 'https://doi.org/10.1016/S0065-2601(08)60357-3', level: 'doi' },
  { code: 'S-ND-04', cite: 'Spielman, R. M., et al. (2020). Psychology 2e. OpenStax (giáo trình mở). Dùng các chương về phát triển suốt đời và tâm lý học xã hội (số chương cần kiểm thêm).', url: 'https://openstax.org/books/psychology-2e', level: 'tb' },
  { code: 'S-ND-05', cite: 'Bowlby, J. (1969). Attachment and Loss, Vol. 1: Attachment. Basic Books.', level: 'kinh-dien' },
  { code: 'S-ND-06', cite: 'Ainsworth, M. D. S., Blehar, M. C., Waters, E., & Wall, S. (1978). Patterns of Attachment. Lawrence Erlbaum.', level: 'kinh-dien' },
  { code: 'S-ND-07', cite: 'Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. Journal of Personality and Social Psychology, 52(3), 511-524.', url: 'https://doi.org/10.1037/0022-3514.52.3.511', level: 'doi' },
  { code: 'S-ND-08', cite: 'Tổ chức Y tế Thế giới (WHO). Adolescent health (vị thành niên: độ tuổi 10 đến 19).', url: 'https://www.who.int/health-topics/adolescent-health', level: 'doi' },
  { code: 'S-ND-09', cite: 'Steinberg, L. (2005). Cognitive and affective development in adolescence. Trends in Cognitive Sciences, 9(2), 69-74.', url: 'https://doi.org/10.1016/j.tics.2004.12.005', level: 'doi' },
  { code: 'S-ND-10', cite: 'Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. American Psychologist, 55(1), 68-78.', url: 'https://doi.org/10.1037/0003-066X.55.1.68', level: 'doi' },
  { code: 'S-ND-11', cite: 'Arnett, J. J. (2000). Emerging adulthood: A theory of development from the late teens through the twenties. American Psychologist, 55(5), 469-480.', url: 'https://doi.org/10.1037/0003-066X.55.5.469', level: 'doi' },
  { code: 'S-ND-12', cite: 'Hedden, T., & Gabrieli, J. D. E. (2004). Insights into the ageing mind: a view from cognitive neuroscience. Nature Reviews Neuroscience, 5, 87-96.', url: 'https://doi.org/10.1038/nrn1323', level: 'doi' },
  { code: 'S-ND-13', cite: 'Tổ chức Y tế Thế giới (WHO). Dementia (tờ thông tin: sa sút trí tuệ không phải một phần bình thường của lão hóa).', url: 'https://www.who.int/news-room/fact-sheets/detail/dementia', level: 'doi' },
  { code: 'S-ND-14', cite: 'Tổ chức Y tế Thế giới (WHO). Ageism (định kiến theo tuổi).', url: 'https://www.who.int/health-topics/ageism', level: 'doi' },
  { code: 'S-ND-15', cite: 'Carstensen, L. L., Isaacowitz, D. M., & Charles, S. T. (1999). Taking time seriously: A theory of socioemotional selectivity. American Psychologist, 54(3), 165-181.', url: 'https://doi.org/10.1037/0003-066X.54.3.165', level: 'doi' },
  { code: 'S-ND-16', cite: 'Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. Self and Identity, 2(2), 85-101.', url: 'https://doi.org/10.1080/15298860309032', level: 'doi' },
  { code: 'S-ND-17', cite: 'Dweck, C. S. (2006). Mindset: The New Psychology of Success. Random House.', level: 'kinh-dien' },
  { code: 'S-ND-18', cite: 'Yeager, D. S., et al. (2019). A national experiment reveals where a growth mindset improves achievement. Nature, 573, 364-369.', url: 'https://doi.org/10.1038/s41586-019-1466-y', level: 'doi' },
  { code: 'S-ND-19', cite: 'Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., & Macnamara, B. N. (2018). To what extent and under which circumstances are growth mind-sets important to academic achievement? Two meta-analyses. Psychological Science, 29(4), 549-571.', url: 'https://doi.org/10.1177/0956797617739704', level: 'doi' },
  { code: 'S-ND-20', cite: 'Tổ chức Y tế Thế giới (WHO), 28/05/2019. Burn-out an "occupational phenomenon": International Classification of Diseases.', url: 'https://www.who.int/news/item/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases', level: 'doi' },
  { code: 'S-ND-21', cite: 'Maslach, C., & Leiter, M. P. (2016). Understanding the burnout experience: recent research and its implications for psychiatry. World Psychiatry, 15(2), 103-111.', url: 'https://doi.org/10.1002/wps.20311', level: 'doi' },
  { code: 'S-ND-22', cite: 'Bakker, A. B., & Demerouti, E. (2007). The Job Demands-Resources model: state of the art. Journal of Managerial Psychology, 22(3), 309-328.', url: 'https://doi.org/10.1108/02683940710733115', level: 'doi' },
  { code: 'S-ND-23', cite: 'Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350-383.', url: 'https://doi.org/10.2307/2666999', level: 'doi' },
  { code: 'S-ND-24', cite: 'Tổ chức Y tế Thế giới (WHO). Depression (tờ thông tin: khi nào cần tìm giúp đỡ chuyên môn).', url: 'https://www.who.int/news-room/fact-sheets/detail/depression', level: 'doi' },
  { code: 'S-ND-25', cite: 'Erikson, E. H. (1968). Identity: Youth and Crisis. W. W. Norton. Tóm tắt các giai đoạn tâm lý xã hội cũng có trong OpenStax Psychology 2e, chương về phát triển suốt đời (S-ND-04).', level: 'kinh-dien' },
  { code: 'S-ND-26', cite: 'Cổng thông tin Chính phủ. Child protection hotline launched (tổng đài điện thoại quốc gia bảo vệ trẻ em 111, miễn phí, 24/7).', url: 'https://en.baochinhphu.vn/child-protection-hotline-launched-11131001.htm', level: 'doi' },
  { code: 'S-ND-27', cite: 'VietnamPlus. Quy định mới nhất về tiếp nhận thông tin và quy trình cấp cứu ngoại viện (từ 01/11/2026 tổng đài 113 tiếp nhận và điều phối cả yêu cầu cấp cứu y tế ngoại viện).', url: 'https://www.vietnamplus.vn/quy-dinh-moi-nhat-ve-tiep-nhan-thong-tin-va-quy-trinh-cap-cuu-ngoai-vien-post1145542.vnp', level: 'doi' },
  { code: 'S-ND-28', cite: 'Báo Tuổi Trẻ. 113 sẽ thành tổng đài chung cho cấp cứu, cứu hỏa, cứu nạn toàn quốc (chưa rõ lộ trình từng địa phương).', url: 'https://tuoitre.vn/113-se-thanh-tong-dai-chung-cho-cap-cuu-cuu-hoa-cuu-nan-toan-quoc-202604171813556.htm', level: 'tb' },
];

export const sources: Record<string, Source> = Object.fromEntries(list.map((s) => [s.code, s]));
