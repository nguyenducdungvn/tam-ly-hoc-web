# ACCEPTANCE.md: Tiêu chí đạt, giai đoạn MVP (GĐ0 + GĐ1)

Dự án: tamlyhoc.fyi (tự học Tâm lý học, khung 66 tín chỉ, hai tầng chuyên sâu và phổ thông)
Trạng thái: **v1.0, anh Dũng duyệt ngày 08/12/2026.** Cập nhật từ bản mẫu theo các quyết định trong docs/SPEC.md.

## Cách chấm

- **[B] Bắt buộc:** phải đạt 100%. Thiếu một mục [B] thì kết quả là FAIL.
- **[N] Nên có:** đạt từ 80% trở lên. Mục không đạt phải ghi lý do.
- Reviewer chỉ ghi "đạt" khi đã kiểm tra thực tế, không suy đoán. Mục không kiểm tra được thì ghi "không kiểm tra được".
- Mỗi hạng mục chỉ chấm các tiêu chí liên quan đến hạng mục đó (ghi rõ trong REVIEW-LOG.md). Khi xong GĐ1 chấm lại toàn bộ.
- Tối đa 3 vòng sửa cho mỗi hạng mục. Quá 3 vòng, dừng và hỏi chủ dự án.

## Phạm vi MVP

1. GĐ0: repo có mã nguồn, tự deploy lên tamlyhoc.fyi.
2. Khung website: trang chủ, lộ trình 4 học kỳ (66 tín chỉ), trang học phần, thuật ngữ, tài liệu, giới thiệu và miễn trừ, chính sách riêng tư.
3. Hai học phần chuyên sâu mẫu hoàn chỉnh: "Nhập môn Tâm lý học và lịch sử ngành" và "Tâm lý học phát triển suốt đời".
4. Tầng phổ thông: 6 bài rút từ hai học phần trên. 6 hoạt động gia đình (2 cho mỗi nhóm: vợ chồng; cha mẹ và con; con cháu và ông bà).
5. Đủ tính năng F1–F11 trong SPEC (trừ đọc thành tiếng).
6. Khu gia đình và diễn đàn khóa bằng Cloudflare Access.

Ngoài phạm vi MVP: 20 học phần còn lại, ma trận chuẩn đầu ra đầy đủ, đọc thành tiếng.

---

## A. Chức năng

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| A1 | B | Trang chủ cho chọn tầng "Chuyên sâu" hoặc "Phổ thông", hiển thị lộ trình 4 học kỳ và tiến độ tổng | Mở trang, đối chiếu với docs/CURRICULUM.md |
| A2 | B | Mỗi học phần mẫu có trang riêng đủ các phần: mục tiêu đầu ra, bài giảng tiếng Việt, tài liệu chính và phụ, kế hoạch học theo khối lượng ước tính (giờ, không ép theo tuần), câu hỏi tự kiểm tra, bài tập phản tư, tiêu chí đạt | Mở từng trang, đối chiếu từng mục |
| A3 | B | Đánh dấu hoàn thành từng bài; tiến độ còn nguyên sau khi tải lại và sau khi tắt mở trình duyệt | Đánh dấu, tải lại, xem kết quả |
| A4 | B | Câu hỏi tự kiểm tra có đáp án và giải thích, chỉ hiện sau khi người học trả lời | Làm thử ít nhất 5 câu |
| A5 | B | Nhật ký học tập: viết, sửa, xóa được; lưu trong trình duyệt | Thao tác thực tế |
| A6 | B | Flashcard cho mỗi học phần mẫu (≥ 40 thẻ), có lịch ôn lại: thẻ trả lời sai xuất hiện lại sớm hơn thẻ trả lời đúng | Lật thử 10 thẻ, trả lời đúng/sai, xem thứ tự ôn |
| A7 | B | Bảng thuật ngữ Anh–Việt, mỗi mục có định nghĩa ngắn tiếng Việt và link về bài có thuật ngữ đó | Mở trang, thử 5 thuật ngữ |
| A8 | B | Tìm kiếm tiếng Việt có dấu và không dấu (ví dụ "tri giac" tìm ra "tri giác") | Tìm thử 5 từ |
| A9 | B | Cài được lên điện thoại (PWA); trang đã mở trước đó đọc được khi tắt mạng | Cài trên Android hoặc iPhone, bật chế độ máy bay |
| A10 | B | Chuyển sáng/tối và chỉnh cỡ chữ (ít nhất 3 mức); lựa chọn được nhớ | Chuyển thử, tải lại |
| A11 | B | Khu gia đình và diễn đàn yêu cầu đăng nhập bằng email được cho phép; email lạ không vào được | Thử một email được phép và một email không được phép |
| A12 | B | Diễn đàn: người đăng nhập viết, sửa, xóa bài của mình; không sửa xóa được bài người khác; chủ dự án xóa được mọi bài | Thử với 2 tài khoản |
| A13 | N | Hộp tóm tắt "điều cần nhớ" cuối mỗi bài | Mở bài |
| A14 | B | Logo riêng (SVG, không sao chép logo/biểu tượng có bản quyền), rõ ở cỡ 32px (favicon) và 512px (biểu tượng cài đặt), có bản nền đặc cho biểu tượng "maskable"; dùng trong header | Mở favicon, manifest, xem ở 2 cỡ |
| A15 | B | Hồ sơ người học: nhập biệt danh (không bắt buộc), chọn tầng mặc định (Chuyên sâu/Phổ thông), mục tiêu học, cỡ chữ, sáng/tối; lưu trong trình duyệt, còn nguyên sau khi tải lại; có xuất và xóa (cùng nút E4) | Nhập, tải lại, xuất, xóa |
| A16 | B | Theo dõi tiến độ theo học phần: mỗi học phần chọn được "Chưa học / Đang học / Đã xong"; trang chủ và trang hồ sơ hiện % tín chỉ đã xong trên 66 và theo từng học kỳ | Đổi trạng thái 3 học phần, tải lại, đối chiếu % |

## B. Nội dung học phần mẫu

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| B1 | B | Mỗi học phần chuyên sâu có từ 3 đến 6 mục tiêu đầu ra, viết dạng "Sau khi học, người học có thể...", dùng động từ đo được, và gắn với ít nhất một mục tiêu APA 3.0 | Đọc và kiểm tra động từ hành động |
| B2 | B | Kế hoạch học ghi rõ từng chủ đề, tài liệu và khối lượng ước tính (giờ); tổng khối lượng khớp 3 tín chỉ ≈ 150 giờ (sai lệch ≤ 20%) | Cộng số giờ |
| B3 | B | Mỗi học phần có ≥ 30 câu tự kiểm tra, ≥ 30% là câu vận dụng (tình huống), mỗi chủ đề ≥ 5 câu | Đếm câu hỏi |
| B4 | B | Mỗi học phần có tiêu chí "đạt" rõ ràng (ví dụ: tối thiểu 80% câu tự kiểm tra đúng và nộp xong bài phản tư) | Đọc tiêu chí |
| B5 | B | Bài giảng là văn bản tiếng Việt đầy đủ, tự đọc hiểu được mà không cần mở tài liệu tiếng Anh | Đọc một chủ đề, không mở link ngoài |
| B6 | B | Tiếng Việt tự nhiên; thuật ngữ có kèm tiếng Anh ở lần xuất hiện đầu và có mặt trong bảng thuật ngữ | Đọc toàn bộ, đối chiếu bảng thuật ngữ |
| B7 | B | Bài tầng phổ thông: mỗi bài đọc trong ≤ 10 phút (khoảng ≤ 1.500 chữ), câu ngắn, ít thuật ngữ, có ít nhất 1 ví dụ đời sống gia đình Việt Nam, có link "học sâu hơn" sang bài chuyên sâu tương ứng | Đếm chữ, đọc |
| B8 | N | Có ví dụ gần gũi với đời sống người Việt trong bài chuyên sâu | Đọc nội dung |
| B9 | N | Ưu tiên giới thiệu tài liệu tiếng Việt có thật khi có; nếu chỉ có tài liệu tiếng Anh thì ghi rõ | Đọc danh mục tài liệu |

## H. Trang giới thiệu và hướng dẫn (Hạng mục 2b)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| H1 | B | /huong-dan/ hướng dẫn đủ mọi tính năng đang có trên web (lộ trình, tiến độ, hồ sơ, tìm kiếm, cỡ chữ/sáng tối, cài điện thoại, xuất/nhập/xóa) bằng các bước đánh số, khớp đúng giao diện thật | Làm theo từng bước trên web |
| H2 | B | /huong-dan/ có quy trình học một bài (7 bước theo SPEC mục 11), có phiên bản cho tầng Chuyên sâu và tầng Phổ thông; tính năng chưa có (tự kiểm tra, flashcard, nhật ký) ghi rõ "sắp có" | Đọc, đối chiếu tính năng thật |
| H3 | B | /chuong-trinh/ giải thích lý do của 22 học phần và thứ tự 4 học kỳ, các tầng kiến thức, và cho **cả 22** học phần một câu "học xong xây dựng được gì" kèm mục tiêu APA (1–5) | Đếm 22 mục, đối chiếu CURRICULUM.md |
| H4 | B | /ung-dung/ có ≥ 6 tình huống đủ 6 nhóm trong SPEC; mỗi tình huống có cột "chưa học" và "sau khi học", học phần liên quan, ít nhất 1 khái niệm có nguồn trong SOURCES.md | Đếm, truy nguồn |
| H5 | B | /ung-dung/ ghi rõ là ví dụ minh họa, không hứa kết quả, không phán xét người "chưa học"; tuân thủ D1–D5 (không chẩn đoán, không gán nhãn người thân) | Đọc, tìm cụm từ chẩn đoán/gán nhãn |
| H6 | B | /gioi-thieu/ có Tầm nhìn, Sứ mệnh, Giá trị đúng bản trong SPEC mục 11 (hoặc bản anh Dũng đã sửa) | Đối chiếu |
| H7 | B | Các trang mới có trong điều hướng (header không quá 6 mục; mục còn lại vào trang chủ hoặc chân trang), có trong tìm kiếm, có trong service worker để đọc offline | Mở điều hướng, tìm thử, thử offline |
| H9 | B | Bộ đếm hiển thị lượt xem trang hiện tại, tổng người đã ghé, số đang online (có chữ "ước tính"); đếm đúng: mở trang 2 lần trong 1 phiên chỉ +1 lượt; trình duyệt mới +1 người; 2 tab mở → online ≥ 2, đóng tab sau ≤ 5 phút thì giảm; lỗi bộ đếm không làm hỏng trang (ẩn đi êm) và hoạt động offline không báo lỗi | Thử với 2 trình duyệt/2 tab, chạy wrangler dev |
| H10 | B | Chống lạm dụng tối thiểu: chỉ nhận đường dẫn có thật trong website, giới hạn độ dài, nhịp online không dưới 60 giây/tab; không thể ghi dữ liệu tùy ý | Gửi request sai, đọc mã |
| H8 | N | Mỗi trang dài có mục lục đầu trang với link nhảy tới từng phần | Mở trang |

## C. Độ chính xác khoa học và nguồn

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| C1 | B | Mọi khẳng định khoa học, số liệu, tên nhà nghiên cứu đều có nguồn trong docs/SOURCES.md | Chọn ngẫu nhiên 10 khẳng định mỗi học phần, truy nguồn |
| C2 | B | Không có tên sách, tác giả, link do bịa. Mục chưa xác minh phải ghi "cần xác minh" | Mở từng link, kiểm tên tài liệu |
| C3 | B | Không sao chép nguyên văn giáo trình hoặc bài báo có bản quyền; chỉ tóm tắt bằng lời mới và dẫn nguồn | Dò đoạn văn nghi ngờ |
| C4 | B | Không trình bày các giả thuyết đã bị bác bỏ như sự thật (ví dụ: "chỉ dùng 10% bộ não", "học theo phong cách thị giác/thính giác") | Rà soát các lầm tưởng phổ biến |
| C5 | B | Phân biệt rõ kết quả nghiên cứu mạnh, kết quả còn tranh cãi và ý kiến cá nhân | Đọc các phần có tranh cãi |
| C6 | N | Nêu giới hạn của nghiên cứu khi có (mẫu nhỏ, chỉ ở một văn hóa) | Đọc nội dung |
| C7 | B | Phần nào reviewer không tự xác minh được thì ghi vào mục "Cần người thật xem lại" | Xem báo cáo |

## D. Đạo đức và an toàn (phần thực hành gia đình)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| D1 | B | Mọi hoạt động với người thân ghi rõ: tự nguyện, được biết mục đích, quyền dừng bất cứ lúc nào | Đọc từng hoạt động |
| D2 | B | Không hướng dẫn chẩn đoán, gán nhãn hay "phân tích" người thân bằng thuật ngữ lâm sàng | Tìm cụm từ chẩn đoán, gán nhãn |
| D3 | B | Không có kỹ thuật trị liệu sâu cho người thân (chấn thương, rối loạn) | Đọc nội dung |
| D4 | B | Có hộp cảnh báo tìm chuyên gia khi có dấu hiệu nghiêm trọng (trầm cảm kéo dài, tự hại, bạo lực, xung đột không kiểm soát được, dấu hiệu sa sút trí nhớ ở người cao tuổi), kèm nơi liên hệ có thật | Kiểm tra sự hiện diện, kiểm tra số/địa chỉ liên hệ |
| D5 | B | Hoạt động phù hợp từng nhóm: con ở tuổi thiếu niên không bị ép, không dùng làm công cụ kiểm tra đánh giá; con đã trưởng thành được đối xử như người lớn ngang hàng; hoạt động với ông bà nhẹ nhàng, tôn trọng | Đọc phần dành cho từng nhóm |
| D6 | B | Mỗi hoạt động có phần "phản tư của tôi", gồm cả điều làm chưa tốt | Kiểm tra mẫu nhật ký |
| D7 | B | Mỗi trang có dòng miễn trừ: "Nội dung học tập, không thay thế tư vấn hoặc trị liệu chuyên môn" | Mở các trang |

## E. Riêng tư

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| E1 | B | Nhật ký, tiến độ, flashcard, kết quả tự kiểm tra, hồ sơ chỉ lưu trong trình duyệt, không gửi lên máy chủ. Request duy nhất được gửi đi là của bộ đếm ẩn danh (mục E7) và diễn đàn (sau này) | Xem tab Network khi lưu |
| E2 | B | Không có công cụ phân tích hành vi của bên thứ ba, không quảng cáo, không cookie theo dõi. Chỉ có bộ đếm ẩn danh tự xây theo SPEC mục 12 | Rà soát mã nguồn |
| E7 | B | Bộ đếm ẩn danh: request chỉ chứa đường dẫn trang, loại sự kiện và (với online) mã tab ngẫu nhiên tạm; máy chủ không lưu IP, User-Agent, cookie, mã người dùng lâu dài; mã online bị xóa sau ≤ 5 phút | Xem Network, đọc mã Worker/Durable Object, xem dữ liệu lưu |
| E3 | B | Không có tên thật, năm sinh, ảnh hay thông tin nhận diện của người thân trong nội dung công khai hoặc mã nguồn | Tìm từ khóa |
| E4 | B | Có nút xuất và xóa toàn bộ dữ liệu của người dùng trong trình duyệt | Thử nút |
| E5 | B | Diễn đàn (dữ liệu duy nhất lưu trên máy chủ) có nhắc ngay ở ô viết bài: không ghi tên, chuyện riêng của người thân | Mở ô viết bài |
| E6 | N | Có trang giải thích chính sách riêng tư bằng tiếng Việt dễ hiểu, nói rõ cái gì lưu ở đâu | Đọc trang |

## F. Kỹ thuật và trải nghiệm

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| F1 | B | Hiển thị tốt trên điện thoại (rộng 360px) và máy tính, không vỡ bố cục, không phải cuộn ngang | Thử nhiều kích thước màn hình |
| F2 | B | Không có link chết, không có lỗi trong console | Chạy kiểm tra link, mở console |
| F3 | B | Build thành công không lỗi | Chạy lệnh build |
| F4 | B | Lighthouse chế độ mobile trên trang chủ, một trang học phần, một bài phổ thông: Truy cập ≥ 95, Thực hành tốt ≥ 95 | Chạy Lighthouse |
| F5 | N | Lighthouse mobile: Hiệu năng ≥ 90, SEO ≥ 90 | Chạy Lighthouse |
| F6 | N | LCP ≤ 2,5 giây trên mạng di động mô phỏng | Lighthouse mobile |
| F8 | B | Font tiếng Việt tự lưu trữ (không gọi máy chủ font ngoài), có đủ ký tự tiếng Việt; chuỗi kiểm thử "Ẩm ướt, ngỗ nghịch, lững thững, Ỷ lại, Đường" hiển thị đúng dấu ở chữ thường, đậm, nghiêng; có font dự phòng hệ thống; font-display: swap; tổng dung lượng font tải ở trang đầu ≤ 150 KB | Kiểm tab Network, chụp màn hình chuỗi kiểm thử |
| F7 | B | Chữ thân bài tối thiểu 18px ở tầng phổ thông (16px ở tầng chuyên sâu), độ tương phản đạt WCAG AA, thao tác được bằng bàn phím, nút bấm đủ lớn cho người cao tuổi | Kiểm tra thủ công và công cụ tương phản |

## G. Triển khai

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| G1 | B | Truy cập được tại https://tamlyhoc.fyi | Mở trang |
| G2 | B | Mỗi commit lên nhánh `main` tự build và cập nhật website, không cần thao tác tay | Đẩy một thay đổi nhỏ, xem website đổi |
| G3 | B | Có hướng dẫn tiếng Việt từng bước để chủ dự án tự sửa nội dung, thêm email được phép vào khu gia đình, và kiểm tra lỗi build | Làm thử theo hướng dẫn |
| G4 | N | Mã nguồn lưu trên GitHub, nội dung tách riêng khỏi mã giao diện | Kiểm tra cấu trúc repo |

## I. SEO và lập chỉ mục (Hạng mục 3f, 09/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| I1 | B | dist/robots.txt cho phép lập chỉ mục, chặn /api/, có dòng Sitemap tuyệt đối | Đọc file |
| I2 | B | dist/sitemap.xml hợp lệ XML, đủ mọi trang được phép index, không có trang noindex/404/offline/ho-so/tim-kiem; URL tuyệt đối https://tamlyhoc.fyi, mọi URL trả 200 trên bản build | Script kiểm tra so với dist |
| I3 | B | Không trang nội dung nào (trang chủ, chương trình, lộ trình, bài học, phổ thông, thuật ngữ, ứng dụng…) có meta robots noindex; các trang ho-so, tim-kiem, offline, 404 có noindex | grep dist |
| I4 | B | Mỗi trang index có canonical tuyệt đối đúng URL của chính nó, og:title/description/url/image, twitter:card | Script kiểm tra |
| I5 | B | og.png 1200×630, < 150 KB, chữ tiếng Việt đúng dấu | Mở ảnh, đo kích thước |
| I6 | B | JSON-LD hợp lệ JSON, không bịa tác giả/ngày | Parse JSON |
| I7 | N | Tiêu đề và mô tả các trang không trùng nhau | Script đếm trùng |
| I8 | B | Build 0 lỗi, astro check 0 lỗi, test qua; Lighthouse SEO trang chủ và một bài học = 100; không giảm điểm các mục khác | Chạy |
| I9 | B | Không thêm thư viện, không gửi dữ liệu ra bên thứ ba, không đổi URL, không có thông tin cá nhân/gia đình | Đọc diff |

---

## J. Công cụ học (Hạng mục 4, 18/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| J1 | B | Kết quả tự kiểm tra lưu theo học phần (tlh:quiz): tải lại vẫn thấy câu đã làm và điểm; "Làm lại từ đầu" và "Chỉ làm lại câu sai" hoạt động | Làm 5 câu, tải lại, thử hai nút |
| J2 | B | Flashcard Leitner 5 hộp (0/1/3/7/14 ngày): "Chưa nhớ" đưa thẻ về hộp 1 và gặp lại trong phiên; "Nhớ" lên hộp; phiên chỉ gồm thẻ đến hạn; số thẻ đến hạn và số thẻ mỗi hộp đúng sau khi tải lại | Lật 10 thẻ, giả lập ngày (đổi đồng hồ hoặc dữ liệu), đối chiếu |
| J3 | B | Nhật ký: thêm, sửa, xóa (có xác nhận), lọc theo học phần; gắn sẵn học phần/hoạt động khi mở từ trang bài; còn nguyên sau khi tải lại; có lời nhắc riêng tư ở ô viết | Thao tác thực tế |
| J4 | B | Xuất JSON gồm hồ sơ, tiến độ, tlh:bai, tlh:quiz, tlh:the, tlh:nhatky; nhập lại khôi phục đúng; dữ liệu nhập sai/độc hại bị làm sạch; "Xóa toàn bộ dữ liệu" xóa hết | Xuất, xóa, nhập lại, so sánh |
| J5 | B | Không request mạng nào khi làm quiz, ôn thẻ, ghi nhật ký (ngoài bộ đếm ẩn danh) | Tab Network |
| J6 | B | Mã công cụ học dùng chung theo courseId (chạy cho cả Học phần 1 và 2) | Đọc mã, thử ở cả hai học phần |
| J7 | N | Tỉ lệ câu có đáp án đúng là phương án dài nhất ≤ 40% mỗi học phần | Script đếm |
| J8 | B | /huong-dan/ và /rieng-tu/ cập nhật đúng tính năng thật (không còn "sắp có" cho tự kiểm tra, flashcard, nhật ký; liệt kê đủ khóa lưu) | Đọc, đối chiếu |

## K. Học phần 2 và hoạt động gia đình (Hạng mục 5, 18/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| K1 | B | Học phần 2 đủ: 6 bài chuyên sâu (2.500–4.000 chữ), trang học phần đủ A2, ≥30 câu (mỗi chủ đề ≥5, ≥30% tình huống), ≥40 thẻ, thuật ngữ vào /thuat-ngu/ | Đếm, mở trang |
| K2 | B | 3 bài phổ thông mới đạt B7; tổng 6 bài phổ thông | Đếm chữ, đọc |
| K3 | B | 6 hoạt động gia đình, 2 cho mỗi nhóm, mỗi hoạt động đủ các phần trong SPEC §15 và đạt D1–D7 | Đọc từng hoạt động |
| K4 | B | Mọi nguồn dùng trong học phần 2 nằm trong docs/SOURCES.md (S-PD hoặc mã đã có); các ngộ nhận ở mục "Không dùng làm khẳng định" không bị trình bày như sự thật | Truy 10 khẳng định ngẫu nhiên, rà ngộ nhận |
| K5 | B | Trang chủ (hình đồi), /lo-trinh/, /chuong-trinh/ nhận học phần 2 đã có bài; /gia-dinh/ có noindex và không có trong sitemap; tìm kiếm tìm được bài học phần 2 | Mở trang, grep dist |
| K6 | B | ≥3 minh họa tương tác hoặc hình SVG tự vẽ cho học phần 2 theo nguyên tắc SPEC §13c (bàn phím, chạm ≥44px, chữ thay thế, reduced-motion, sáng/tối, 360px, ≤15 KB gzip JS mỗi minh họa) | Thử thực tế |
| K7 | B | Không có tên thật, tuổi, năm sinh hay chi tiết riêng của người thân chủ dự án trong nội dung hoặc mã (E3) | grep |

---

## M. Học phần 3 Tâm lý học sinh học (Hạng mục 7, 18/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| M1 | B | Học phần 3 đủ: 6 bài chuyên sâu (2.500–4.000 chữ), trang học phần đủ A2, ≥30 câu (mỗi chủ đề ≥5, ≥30% tình huống, đáp án đúng là phương án dài nhất ở ≤40% số câu), ≥40 thẻ, thuật ngữ vào /thuat-ngu/ | Đếm, mở trang, `npm run dem-dap-an` |
| M2 | B | 2 bài phổ thông mới đạt B7; tổng 8 bài phổ thông | Đếm chữ, đọc |
| M3 | B | 2 hoạt động gia đình đủ các phần trong SPEC §15 và đạt D1–D7; có lời nhắc an toàn sức khỏe ở hoạt động đi bộ | Đọc |
| M4 | B | Mọi nguồn dùng trong học phần 3 nằm trong docs/SOURCES.md; không trình bày như sự thật các ngộ nhận: "chỉ dùng 10% não", "người não trái/não phải", "thiếu serotonin gây trầm cảm", "một gen quyết định một tính cách", "kiểu thần kinh quyết định số phận"; kết quả trên động vật được ghi rõ | Truy 10 khẳng định ngẫu nhiên, rà ngộ nhận |
| M5 | B | Không có lời khuyên dùng thuốc, ngừng thuốc, hay thực phẩm chức năng; chỗ nhắc thuốc chống trầm cảm có câu "không tự ý ngừng hoặc đổi thuốc, hỏi bác sĩ" | grep, đọc |
| M6 | B | Trang chủ (hình đồi), /lo-trinh/, /chuong-trinh/ nhận học phần 3 đã có bài; tìm kiếm tìm được bài học phần 3; công cụ học (quiz, thẻ, nhật ký, xuất/nhập) chạy với học phần 3; hoạt động gia đình mới có trong /gia-dinh/ (noindex) | Mở trang, grep dist, Playwright |
| M7 | B | ≥3 minh họa theo SPEC §13c (bàn phím, chạm ≥44px, chữ thay thế, reduced-motion, sáng/tối, 360px, ≤15 KB gzip JS mỗi minh họa) | Thử thực tế |
| M8 | B | Không có tên thật, tuổi, năm sinh hay chi tiết riêng của người thân chủ dự án (E3); build, astro check, npm test, check-seo sạch; không hỏng link nội bộ | grep, chạy lệnh |

---

## N. Học phần 4 Phương pháp nghiên cứu (Hạng mục 8, 18/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| N1 | B | Học phần 4 đủ như M1 (6 bài 2.500–4.000 chữ, A2, ≥30 câu, mỗi chủ đề ≥5, ≥30% tình huống, đáp án đúng dài nhất ≤40%, ≥40 thẻ, thuật ngữ); mỗi bài có ít nhất một bài tập đọc tin/đọc nghiên cứu | Đếm, `npm run dem-dap-an` |
| N2 | B | 2 bài phổ thông mới đạt B7; tổng 10 bài phổ thông | Đếm, đọc |
| N3 | B | 2 hoạt động gia đình đủ các phần như SPEC §15, đạt D1–D7 | Đọc |
| N4 | B | Mọi nguồn trong SOURCES.md; khái niệm phương pháp (tin cậy, hiệu lực, tương quan, ngẫu nhiên, mù đôi, hiệu lực nội/ngoại, tiền đăng ký) đúng; không trình bày như sự thật: "tương quan chứng minh nhân quả", "hiệu ứng Hawthorne là kết quả vững", "thí nghiệm nhà tù Stanford chứng minh con người tự trở nên tàn ác" | Truy 10 khẳng định, rà |
| N5 | B | Nghiên cứu gây hại được kể tôn trọng, chính xác (năm, số người theo nguồn), không giật gân; phạm vi Thông tư 43/2024 ghi đúng là nghiên cứu y sinh học | Đọc |
| N6 | B | Như M6 cho học phần 4 (trang chủ, lộ trình, chương trình, tìm kiếm, công cụ học, /gia-dinh/) | Mở trang, Playwright |
| N7 | B | ≥3 minh họa theo §13c; mô phỏng ngẫu nhiên ghi rõ là dữ liệu giả | Thử thực tế |
| N8 | B | Như M8 (E3, build, astro check, npm test, check-seo, link) | Chạy lệnh |

---

## O. Học phần 5 Thống kê cho tâm lý học (Hạng mục 9, 18/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| O1 | B | Học phần 5 đủ như M1 (6 bài 2.500–4.000 chữ, A2, ≥30 câu, mỗi chủ đề ≥5, ≥30% tình huống, đáp án đúng dài nhất ≤40%, ≥40 thẻ, thuật ngữ); mỗi bài có ít nhất một bài tập đọc một con số trong tin hay bài báo | Đếm, `npm run dem-dap-an` |
| O2 | B | 2 bài phổ thông mới đạt B7; tổng 12 bài phổ thông | Đếm, đọc |
| O3 | B | 2 hoạt động gia đình đủ các phần như SPEC §15, đạt D1–D7; không dùng số đo dễ làm ai tự ti (cân nặng, điểm số) | Đọc |
| O4 | B | Mọi nguồn trong SOURCES.md; khái niệm thống kê đúng (trung bình, trung vị, độ lệch chuẩn, điểm z, r, hồi quy về trung bình, khoảng tin cậy, giá trị p, sai lầm loại I/II, lực, độ lớn hiệu ứng, nguy cơ tương đối/tuyệt đối); ví dụ tính toán trong bài và câu hỏi đúng số học; không trình bày như sự thật: "p là xác suất giả thuyết không đúng", "p < 0,05 nghĩa là hiệu ứng lớn hay quan trọng", "khoảng tin cậy 95% nghĩa là 95% khả năng giá trị thật nằm trong khoảng này" (không nêu lưu ý), "không có ý nghĩa thống kê nghĩa là không có khác biệt" | Truy 10 khẳng định, tính lại mọi ví dụ số |
| O5 | B | Số liệu giả để minh họa được ghi rõ; số liệu thật có nguồn; không khuyên dùng hay bỏ thuốc khi nói về nguy cơ | Đọc, grep |
| O6 | B | Như M6 cho học phần 5 (trang chủ, lộ trình, chương trình, tìm kiếm, công cụ học, /gia-dinh/) | Mở trang, Playwright |
| O7 | B | ≥3 minh họa theo §13c; mô phỏng ghi rõ là dữ liệu giả; kết quả mô phỏng đúng toán (ví dụ tỉ lệ khoảng tin cậy chứa giá trị thật quanh 95% khi lấy nhiều mẫu) | Thử thực tế |
| O8 | B | Như M8 (E3, build, astro check, npm test, check-seo, link) | Chạy lệnh |

## P. Học phần 6 Tư duy phản biện và đạo đức (Hạng mục 10, 18/12/2026)

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| P1 | B | Học phần 6 đủ như M1 (6 bài 2.500–4.000 chữ, A2, ≥30 câu, mỗi chủ đề ≥5, ≥30% tình huống, đáp án đúng dài nhất ≤40%, ≥40 thẻ, thuật ngữ); mỗi bài có ít nhất một bài tập áp dụng vào một tình huống đời thường | Đếm, `npm run dem-dap-an` |
| P2 | B | 2 bài phổ thông mới đạt B7; tổng 14 bài phổ thông | Đếm, đọc |
| P3 | B | 2 hoạt động gia đình đủ các phần như SPEC §15, đạt D1–D7; thỏa thuận AI và mạng không phải công cụ theo dõi con | Đọc |
| P4 | B | Mọi nguồn trong SOURCES.md; khái niệm đúng (ngụy biện, suy luận có động cơ, điểm mù thiên lệch, Barnum, giả khoa học, ảo tưởng sự thật, tiêm chủng tâm lý, đọc ngang, nguyên tắc đạo đức); không trình bày như sự thật: "dạy theo phong cách học tập giúp học tốt hơn", "MBTI là công cụ tuyển dụng đáng tin", "máy phát hiện nói dối chính xác", "AI có thể thay nhà trị liệu" | Truy 10 khẳng định, rà |
| P5 | B | Ví dụ ngụy biện và tin sai đều hư cấu, không nêu người, tổ chức, sản phẩm thật, không chủ đề chính trị/tôn giáo gây chia rẽ; không chê bai người tin; có lời nhắc tìm người thật và đường dây hỗ trợ khi nói về AI và tâm sự | Đọc, grep |
| P6 | B | Như M6 cho học phần 6 (trang chủ, lộ trình, chương trình, tìm kiếm, công cụ học, /gia-dinh/) | Mở trang, Playwright |
| P7 | B | ≥3 minh họa theo §13c; minh họa barnum không lưu và không gửi điểm tự chấm; mô phỏng lan truyền ghi rõ là mô hình giả | Thử thực tế |
| P8 | B | Như M8 (E3, build, astro check, npm test, check-seo, link) | Chạy lệnh |

## L. Diễn đàn khóa bằng email (Hạng mục 6, 18/12/2026)

Dùng cùng A11, A12, E1, E5, E7 (phần diễn đàn), F1–F3, F7, D7.

| ID | Mức | Tiêu chí | Cách kiểm tra |
|---|---|---|---|
| L1 | B | API /api/dien-dan/* từ chối (401/403) mọi request không có JWT Access hợp lệ: thiếu header, sai chữ ký, sai aud, sai iss, hết hạn, nbf tương lai, kid lạ; thiếu cấu hình → 503, không bao giờ cho qua | Test đơn vị với khóa RSA tự tạo, đọc mã |
| L2 | B | Người dùng hợp lệ: tạo chủ đề, trả lời, sửa/xóa bài của mình; không sửa/xóa được bài người khác (403); email trong ADMIN_EMAILS xóa được mọi bài | Test tích hợp (wrangler dev hoặc gọi trực tiếp hàm xử lý) với 2–3 email giả |
| L3 | B | Không lộ email người khác trong bất kỳ phản hồi API hay HTML nào; nội dung hiển thị dạng chữ thuần (thử chèn `<script>`, `<img onerror>`) | Test, xem DOM |
| L4 | B | Giới hạn độ dài, giới hạn nhịp viết, chỉ nhận JSON, kiểm Origin cho request ghi, body quá lớn bị từ chối | Test |
| L5 | B | /dien-dan/ noindex, không trong sitemap, robots.txt có Disallow: /dien-dan/, không bị service worker lưu, không vào Pagefind; có lời nhắc E5 ở ô viết | grep dist, đọc sw.js |
| L6 | B | Trang hiện đúng trạng thái: chưa cấu hình ("chưa mở"), lỗi mạng, chưa đặt biệt danh; dùng được ở 360px, bàn phím, tương phản AA | Playwright với API giả |
| L7 | B | docs/HUONG-DAN-DEPLOY.md có phần bật Access từng bước bằng tiếng Việt, gồm thử email được phép và không được phép, thêm/bớt người; wrangler.jsonc có keep_vars; không ghi email, team name, AUD thật vào repo | Đọc |
| L8 | B | Bộ đếm và mọi trang cũ không hồi quy; build, astro check, npm test, check-seo, check:worker đều sạch | Chạy |

---

## Mẫu báo cáo của reviewer

```
KẾT QUẢ: PASS / FAIL
Hạng mục: ...
Vòng kiểm tra: 1 / 2 / 3
Mục [B] đạt: x/y   Mục [N] đạt: x/y

Lỗi cần sửa:
1. [ID] Mô tả lỗi, vị trí, cách xác minh
...

Chưa chắc chắn, cần người thật xem lại:
- ...
```
