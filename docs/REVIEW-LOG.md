# REVIEW-LOG.md

Ghi kết quả mỗi vòng implementer → reviewer. Tối đa 3 vòng mỗi hạng mục.

---

## Hạng mục 1: Hạ tầng (GĐ0) — khởi tạo Astro, cấu hình deploy Cloudflare
Giao ngày 08/12/2026. Tiêu chí chấm cho hạng mục này: F1, F2, F3, F7 (phần áp dụng), D7, E2, E3, G3 (phần hướng dẫn deploy), G4. G1 và G2 chấm sau khi chủ dự án liên kết Cloudflare với GitHub.

### Vòng 1 (08/12/2026) — FAIL
- Implementer: dựng Astro 7.4.14, wrangler.jsonc (Workers static assets), layout, trang chủ, 404, giới thiệu, HUONG-DAN-DEPLOY.md, README. build/check 0 lỗi; `wrangler deploy --dry-run` đạt.
- Reviewer: [B] đạt 6/8. Đạt F1 (360px/1280px không cuộn ngang, đo Playwright), F2, F3, D7, E2, E3, G4; khớp CURRICULUM 22/22, 66 TC.
- Lỗi cần sửa:
  1. [F7] Viền focus trên nền header chỉ 1,81:1 (cần ≥ 3:1).
  2. [F7] Vùng bấm link nav/"Về trang chủ" cao ~21px (cần ≥ 24px, mục tiêu ~44px cho người cao tuổi).
  3. [Nội dung] Thẻ "Chuyên sâu" ghi "đủ nội dung … chương trình cử nhân" lệch với tuyên bố không tương đương cử nhân.
  4. [G3] HUONG-DAN-DEPLOY.md nói mã đã đẩy lên GitHub khi chưa đẩy.
- Chưa kiểm tra được: G3 đối chiếu tài liệu Cloudflare (proxy chặn reviewer), phiên bản Node của Workers Builds.

### Vòng 2 (08/12/2026) — FAIL
- Implementer: viền focus header trắng (9,08:1); vùng bấm header và "Về trang chủ" 44px; sửa thẻ "Chuyên sâu"; thêm routes custom_domain vào wrangler.jsonc; cập nhật hướng dẫn theo tài liệu Cloudflare (Node mặc định 24.22.1, Settings → Builds → Connect, Domains & Routes).
- Reviewer: [B] đạt 7/8. Lỗi vòng 1 số 1, 3, 4 đã sửa; số 2 sửa một phần.
- Lỗi cần sửa:
  1. [F7] Link đứng riêng "Giới thiệu và miễn trừ" cuối trang chủ cao 21px, thiếu class standalone.
- Gợi ý không bắt buộc cho hướng dẫn deploy: chuyển đoạn "Cách khác nếu đã có Worker" xuống cuối Phần A; ghi rõ kiểm tra qua địa chỉ workers.dev trước Phần B.

### Vòng 3 (08/12/2026) — PASS
- Implementer: thêm class standalone cho link cuối trang chủ (44px); chuyển đoạn "Cách khác nếu đã có Worker" xuống cuối Phần A, thêm bước kiểm tra workers.dev.
- Reviewer: [B] đạt 8/8, [N] đạt 1/1. Mọi link 44px ở 360px và 1280px; tương phản và focus đạt; build/check/dry-run đạt; khớp CURRICULUM 66 TC.
- Cần người thật xem lại: tên nút Cloudflare hiện tại; routes custom_domain tự gắn tên miền và HTTPS; bản ghi DNS cũ có thể xung đột; thử trên điện thoại thật.
- G1, G2 chấm sau khi chủ dự án liên kết Cloudflare với GitHub.
- Chờ chủ dự án duyệt trước khi sang Hạng mục 2.

### Sửa nóng khi deploy thật (08/12/2026, agent chủ)
- Worker trên Cloudflare được tạo với tên `tam-ly-hoc-web`; bản build đầu lỗi vì Workers Builds không có lệnh build (thư mục dist không tồn tại).
- Sửa: `name` trong wrangler.jsonc đổi thành `tam-ly-hoc-web`; thêm `"build": {"command": "npm run build"}` để `wrangler deploy` tự build. Dry-run đạt (3 trang). Cập nhật tên trong HUONG-DAN-DEPLOY.md.

### Kiểm tra G1, G2 trên trang thật (08/12/2026, agent chủ)
- G1 ĐẠT: https://tamlyhoc.fyi và https://www.tamlyhoc.fyi mở được bằng HTTPS (trình duyệt trên máy chủ dự án), tiêu đề "Đang xây dựng | Tâm lý học tự học", có dòng miễn trừ, bảng 22 học phần; /gioi-thieu/ trả 200; đường dẫn lạ trả 404.
- G2 ĐẠT: commit acb7a95 đẩy lên main tự kích hoạt Workers Builds và cập nhật website, không thao tác tay.
- Ghi chú: tên miền mới đăng ký nên lúc đầu báo lỗi DNS vài chục phút.
- Hạng mục 1 HOÀN TẤT. Chờ chủ dự án duyệt sang Hạng mục 2.

---

## Hạng mục 2: Khung web, logo, font, cỡ chữ, sáng/tối, PWA, tìm kiếm, hồ sơ người học, tiến độ theo học phần
Duyệt ngày 08/12/2026 (anh Dũng bổ sung logo, font tiếng Việt, hồ sơ người học, tiến độ). Tiêu chí chấm: A1, A3 (mức học phần), A8, A9, A10, A14, A15, A16, D7, E1, E2, E3, E4, E6, F1, F2, F3, F4, F5, F6, F7, F8, G4.

### Vòng 1 (08/12/2026) — FAIL
- Implementer: logo SVG (Ψ ôm mầm lá) + icon PNG 192/512/maskable/apple; font Be Vietnam Pro tự lưu trữ (66,9 KB trang đầu); header 5 mục; trang /lo-trinh/, /tim-kiem/, /ho-so/, /rieng-tu/, /offline/; sáng/tối/theo máy + 3 cỡ chữ không nháy; manifest + service worker tự viết; Pagefind (xử lý "đ" bằng chữ ẩn); hồ sơ + tiến độ trong localStorage "tlh:v1", xuất/nhập/xóa.
- Reviewer: [B] 15/16, [N] 7/7. Lighthouse mobile trang chủ và /lo-trinh/: Hiệu năng 100, Truy cập 100, Thực hành tốt 100, SEO 100, LCP 0,8 s (server tĩnh). Không request ra ngoài, không POST; nhập JSON chống prototype pollution, không XSS.
- Lỗi cần sửa:
  1. [F7] Link kết quả tìm kiếm cao ~25px (cần ≥ 44px).
  2. [F7] Link "Bỏ qua, đến nội dung" cao 31px khi focus.
  3. [Không bắt buộc] Bảng /rieng-tu/ thiếu style, cột hẹp ở 360px.
  4. [Không bắt buộc] Thiếu 600 italic (trình duyệt giả đậm nghiêng).
  5. [Không bắt buộc] Ghi công giấy phép font OFL trên trang Giới thiệu.
- Cần người thật xem lại: cài PWA thật trên Android/iPhone; cảm quan logo; Lighthouse trên tamlyhoc.fyi sau deploy.

### Vòng 2 (08/12/2026) — PASS
- Implementer: link kết quả tìm kiếm ≥ 44px; .skip khi focus 46,6px; bảng /rieng-tu/ có style, ≤ 480px thành thẻ; thêm 600 italic; ghi công font OFL trên /gioi-thieu/.
- Reviewer: [B] 16/16, [N] 7/7. Mọi link/nút đứng riêng ≥ 44px; tương phản /rieng-tu/ thấp nhất 7,33:1; font trang đầu 65,3 KB; Lighthouse mobile "/" và "/rieng-tu/": 100/100/100/100, LCP 0,8 s (server tĩnh).
- Agent chủ kiểm link github.com/bettergui/BeVietnamPro: kho có thật, đúng dự án font, giấy phép OFL-1.1.
- Cần người thật xem lại: cài PWA thật trên Android/iPhone; cảm quan logo; trình đọc màn hình thật; Lighthouse trên tamlyhoc.fyi.

---

## Hạng mục 2b: Trang giới thiệu và hướng dẫn (hướng dẫn sử dụng, cách học, tổng quan chương trình, ứng dụng minh họa, tầm nhìn/sứ mệnh/giá trị)
Duyệt ngày 08/12/2026 theo yêu cầu anh Dũng. Tiêu chí chấm: H1–H8, B5, B6, C1–C5, C7, D1, D2, D5, D7, E2, F1, F2, F3, F4, F7.

## Hạng mục 2c: Bộ đếm ẩn danh (lượt xem, tổng người, đang online)
Anh Dũng chọn "Đếm ẩn danh, hiện công khai" ngày 08/12/2026. Tiêu chí chấm: H9, H10, E1, E2, E6, E7, F1–F4, F7, G2. Làm sau Hạng mục 2b.

### Vòng 1 (08/12/2026) — FAIL
- Implementer: /huong-dan/ (9 tính năng, 7 bước học, 2 tầng), /chuong-trinh/ (lý do 22 học phần, 5 tầng, 22 thẻ "xây dựng được gì" + APA), /ung-dung/ (6 tình huống, 2 cột, nguồn), /gioi-thieu/ (Tầm nhìn, Sứ mệnh, Giá trị); header 6 mục; nguồn S-ND-01..28; XEM-THU.bat.
- Agent chủ xác minh nguồn qua Crossref (13 DOI) và trang gốc (WHO, baochinhphu, vietnamplus); sửa DOI S-ND-16 thành 10.1080/15298860309032.
- Reviewer: [B] 23/26, [N] 1/1. Lighthouse mobile 4 trang mới: 100/100/100/100.
- Lỗi cần sửa:
  1. [B6] Chữ dính link do xuống dòng trong .astro ("xemChương trình", "XemQuyền riêng tư", "tín chỉ[S-QC-02]"...).
  2. [C2] S-QC-01/02, S-CT-01/02 thiếu nhãn mức TB trên trang; câu "chủ dự án kiểm tra" sai người kiểm; diễn đạt S-ND-04.
  3. [C5] Cột "Cách tiếp cận sau khi học" trộn kết quả nghiên cứu với gợi ý thực hành, thiếu nhãn.
  4. [B6] WHO, ICD-11, Erikson "toàn vẹn đối với tuyệt vọng" chưa giải nghĩa/kèm tiếng Anh lần đầu.
- Gợi ý: thống nhất nhãn "Lưu ý trước khi đọc"; link tới #chuyen-gia; sửa câu bước 5 tìm kiếm; tăng vùng bấm mã trích dẫn; XEM-THU.bat kiểm phiên bản Node.

### Vòng 2 (08/12/2026) — PASS
- Implementer: sửa chữ dính link (grep dist = 0); nhãn mức TB cho S-QC/S-CT; tách "Điều nghiên cứu cho thấy" / "Gợi ý có thể thử" ở 6 tình huống; WHO, ICD-11, Erikson kèm giải nghĩa + tiếng Anh; link #chuyen-gia; XEM-THU.bat kiểm phiên bản Node.
- Reviewer: [B] 26/26, [N] 1/1; Lighthouse mobile /ung-dung/ 100/100/100/100.
- Chỉnh nhỏ chuyển sang lượt sau: "trên 65 tuổi" (WHO có ghi, agent chủ đã đọc) cần ghi vào SOURCES; giảm giọng "khác nhau giữa các nền văn hóa"; "động lực bền hơn" → "động lực nội tại"; viết lại "Hiểu giới hạn của người học" ở tình huống 4.
- Cần người thật xem lại: XEM-THU.bat trên Windows; hotline 113/115 theo địa phương; giọng văn tiếng Việt.

### Vòng 1 (08/12/2026), implementer
- Implementer: Worker + Durable Object SQLite (worker/index.ts), POST /api/hit, /api/ping, GET /api/stats; allowlist đường dẫn từ worker/paths.json; 415/413/400/405/503; trần 2000 tab; không đọc IP/UA/cookie. Client src/scripts/counter.ts (sessionStorage chống đếm lặp, cờ tlh:counted, mã tab ngẫu nhiên, ping 2 phút khi tab hiển thị); khối bộ đếm ở chân trang, ẩn khi lỗi/offline; SW bỏ qua /api/*; cập nhật /rieng-tu/, /huong-dan/, README.
- Kèm 4 chỉnh nhỏ của 2b (WHO "trên 65 tuổi", văn hóa không gắn nguồn, "động lực nội tại", gợi ý cuối tình huống 4).
- Tự kiểm: build/check/check:worker/test (4 pass)/wrangler dry-run OK; wrangler dev + Playwright đạt các phép thử chính.

### Vòng 1 (08/12/2026), reviewer: PASS
- Reviewer: [B] 10/10 (H9, H10, E1, E2, E7, F1–F4, F7), [N] 1/1 (E6); G2 đạt phần cấu hình. Lighthouse mobile trên wrangler dev "/" và "/ung-dung/": 100/100/100/100, CLS ≤ 0,013. Đã chờ 305 giây: tab quá 5 phút không còn được đếm online. 4 chỉnh nhỏ 2b đạt.
- Điểm gần ngưỡng E7: mã tab cũ chỉ bị xóa khi có ping kế tiếp. Agent chủ đã sửa: Durable Object alarm xóa mã quá 5 phút kể cả khi không ai truy cập; /rieng-tu/ ghi "tối đa 5 phút kể từ tín hiệu cuối"; ghi câu văn hóa (tình huống 1) vào SOURCES mục "cần kiểm thêm". build, check:worker, test 4/4, thử ping/hit trên wrangler dev OK.
- Để sau: giới hạn tốc độ bằng Cloudflare Rate Limiting (không cần lưu IP); kiểm lại H9/G2 và Lighthouse trên tamlyhoc.fyi sau khi deploy.

---

## Hạng mục 3: Học phần 1, Nhập môn Tâm lý học và lịch sử ngành (cả hai tầng)
Anh Dũng chọn làm trước công cụ học ngày 08/12/2026 (SPEC §7, §13). Tiêu chí chấm: B1–B9, C1–C7, D1, D2, D7, A2, A4 (bản tĩnh), A7, A13, F1–F4, F7. Nguồn S-NM-01..16 do agent chủ xác minh trước khi giao việc.

### Vòng 1 (08/12/2026), implementer
- Học phần 1 (content collections .md): 6 bài chuyên sâu (2.696–3.497 chữ), 3 bài phổ thông (721–830 chữ), trang học phần (5 mục tiêu APA, kế hoạch 150 giờ, tài liệu, 38 câu tự kiểm tra trong đó 17 câu tình huống, phản tư, tiêu chí đạt), 48 flashcard (lật thẻ, chưa Leitner), /thuat-ngu/ 48 mục.
- §13b: /ung-dung/ thêm 7 tình huống công việc (7–13) và mục "Nghề nghiệp" (S-UD-01..06).
- §13c: 14 minh họa SVG/TS tự viết (dòng thời gian 16 mốc, phi, hình–nền, Gestalt nhóm, Pavlov mô phỏng, Maslow có lưu ý, nhiều góc nhìn, sinh–tâm–xã, trò chơi "biết rồi mà", bốn việc, cách học, 4 hình phổ thông); JS tổng < 6 KB gzip.
- Tự kiểm: build, check 0 lỗi, test 4/4; Playwright 360/1280, sáng/tối, reduced-motion, bàn phím.

### Vòng 1 (08/12/2026), reviewer: FAIL (2 lỗi nhỏ)
- Đạt toàn bộ trừ B6, C1. Số liệu: 38 câu (45% tình huống), 48 thẻ, 150 giờ, 5 mục tiêu; Lighthouse mobile 5 trang: 100/100/96/100 (96 do 501 /api ở server thử); 360px, cỡ chữ lớn nhất, sáng/tối, reduced-motion đạt; JS minh họa ≤4,5 KB gzip.
- Lỗi: [B6] WEIRD chưa giải nghĩa (bài 6, thuat-ngu.ts). [C1] minh họa "biết rồi mà" khẳng định "nhớ lại dự đoán lệch về phía kết quả" vượt S-NM-12.
- Gợi ý chọn làm ở vòng 2: bỏ "Đại học" trước Leipzig hoặc ghi nguồn; sửa câu Rogers & Farson; thêm S-ND-12 bài phổ thông 2; nhãn mức TB cho xếp hạng Dunlosky/Pashler; quyền dừng (D1) ở bài 1; mốc 1874 thêm S-NM-03; "hiện nay" cho câu quét não; thêm thuật ngữ còn thiếu; xáo vị trí đáp án đúng.

### Vòng 2 (08/12/2026), implementer
- Sửa B6 (WEIRD giải nghĩa ở bài 6 + thuật ngữ), C1 (minh họa biết rồi mà khớp S-NM-12) và 11 gợi ý (Leipzig, Rogers & Farson, S-ND-12, nhãn Dunlosky, D1 bài 1, lưu ý ông Tư, 'hiện nay', mốc 1874, 4 thuật ngữ mới (52), xáo đáp án A9/B10/C10/D9, độ dài bài).

### Vòng 2 (08/12/2026), reviewer: PASS
- Hai lỗi [B] đã sửa đúng; các gợi ý không gây lỗi mới; 38 câu quiz đọc lại, đáp án xáo 9/10/10/9 vẫn đúng nghĩa. 13 trang 360px sáng/tối/cỡ chữ lớn nhất không cuộn ngang; 0 link chết. Lighthouse mobile: trang học phần 90/100/96/100, phổ thông 1 và 3: 100/100/96/100 (96 do 404 /api ở server thử).
- Để sau: đáp án đúng hay là phương án dài nhất (dễ đoán); bài 1 dòng 89 đổi "ai cũng nói" thành "có thể sẽ thấy"; hiệu năng trang học phần 90.
- Cần người thật xem lại: tiếng Việt toàn bộ 6 bài; dấu hiệu nên đi khám (bài phổ thông 2) nhờ người có chuyên môn y tế; nguồn mức TB (S-ND-01, S-NM-16, xếp hạng Dunlosky).

---

## Hạng mục 3d: Nút mời cà phê (SPEC §13d)
### Vòng 1 (08/12/2026), implementer
- Nút "Đã học xong bài này" (tlh:bai), chấm sao (tlh:cafe), hộp mời 4–5 sao với mức 20k/50k/100k/200k hoặc tự nhập; buildVietQR + crc16 thuần TS có test (khớp chính xác mã tĩnh do ngân hàng cấp); qrcode-generator 2.0.4 (MIT) tải chậm 7,6 KB gzip; cấu hình tài khoản rỗng (chờ anh Dũng). Playwright với tài khoản giả: luồng đầy đủ đạt, QR giải mã khớp payload.
### Vòng 1 (08/12/2026), reviewer: FAIL (1 lỗi)
- Đạt toàn bộ (chuẩn mã, 8/8 test, QR giải mã khớp ở sáng/tối và ảnh tải về, điều kiện hiện, Để sau/Không hiện nữa, nhập sai có thông báo, 360px, ≥44px, Lighthouse Truy cập 100, không request ngoài, Xóa dữ liệu xóa tlh:bai/tlh:cafe).
- Lỗi [B]: tệp test chứa số tài khoản thật (do agent chủ giao test theo mã tĩnh thật). Agent chủ đã sửa: dùng số giả 1234567890, CRC tính độc lập; grep số thật trong repo = 0; npm test 8/8. Chưa commit trước đó nên không lọt vào lịch sử git.
- Cần người thật: quét QR bằng app ngân hàng thật khi có tài khoản nhận; xem hộp mời bằng mắt ở 360px.
### Vòng 2: PASS (sau khi agent chủ sửa lỗi duy nhất, kiểm lại bằng grep và npm test).
- 08/12/2026: anh Dũng gửi tài khoản riêng SHB (thay tài khoản BIDV, không dùng tài khoản lương). Đã điền vào src/data/moi-cafe.ts, thêm BIN SHB 970443; buildVietQR không số tiền ra trùng khớp từng ký tự với mã QR tĩnh do SHB cấp. build/check/test 8/8 OK.

---

## Hạng mục 3e: Trang chủ có hình lộ trình + nút về đầu trang (SPEC §13e)
### Vòng 1 (08/12/2026), implementer
- Hero SVG "con đường lên đồi" (22 trạm, 4 HK, 5 đồ vật có nhãn), bản dọc ≤760px, danh sách thay thế; dấu tiến độ ✓/●; bỏ "Đang xây dựng"; nút về đầu trang 52px mọi trang. Tự kiểm: build/check/test, Playwright 360/768/1280 sáng/tối, Lighthouse mobile 100/100/96/100. Agent chủ đã xem ảnh 1280 sáng và 360 tối.
### Vòng 1 (08/12/2026), reviewer: PASS ([B] 9/9; 22 trạm khớp curriculum; tương phản SVG ≥6,57; Lighthouse 100/100/96/100). Agent chủ sửa gợi ý [N] WCAG 2.5.3: aria-label trạm bắt đầu bằng chữ hiển thị (số + tên).

## Hạng mục 3f: SEO và lập chỉ mục (09/12/2026)
- Vòng 1: FAIL. I5: og.png ra 1600×840 (sharp density 96) thay vì 1200×630. Gợi ý: bỏ canonical ở trang noindex, check-seo kiểm kích thước og.png, kiểm Content-Type sitemap sau deploy.
- Sửa: density 72, tạo lại og.png (1200×630, 18 KB); check-seo kiểm og.png; trang noindex không có canonical.
- Vòng 2: PASS. I1–I9 đạt; build 0 lỗi, astro check 0, test 8/8; sitemap 20 URL; Lighthouse SEO 100 (trang chủ, một bài học).

---

## Gỡ mời cà phê (18/12/2026, anh Dũng yêu cầu)
- Agent chủ gỡ Cafe.astro, cafe.ts, vietqr, qr-draw, moi-cafe.ts, thư viện qrcode-generator; giữ nút "Đã học xong bài này" (BaiXong.astro). build/check/test sạch. Commit de00d50.

## Hạng mục 4: Công cụ học (SPEC §14)
### Vòng 1 (18/12/2026), implementer
- tlh:quiz, tlh:the (Leitner 5 hộp 0/1/3/7/14 ngày), /nhat-ky/ (tlh:nhatky), xuất/nhập version 2, thành phần dùng chung Quiz/TheGhiNho/NhatKyNut theo courseId; J7: đáp án đúng dài nhất 34/38 → 12/38. build/check/test 12/12, Playwright J1–J5. Commit e51fd35.
### Vòng 1 (18/12/2026), reviewer: FAIL (19/20 [B]; F4 không kiểm được do thiếu Lighthouse)
- Lỗi: (1) J8 tên nút "Viết vào Nhật ký" trong /huong-dan/, /rieng-tu/ không khớp nút thật; (2) bài 6 HP1 vẫn nói flashcard theo lịch "ở các phiên bản sau"; (3) lưu thất bại (bộ nhớ đầy) ở nhật ký và thẻ không báo người dùng, thông báo bị ghi đè/ẩn.
- Gợi ý [N]: nút Nhớ/Chưa nhớ đặt ngay dưới mặt sau thẻ; link "Ôn thẻ" ở Hồ sơ ≥44px; phương án sai kéo dài bằng từ tuyệt đối tạo manh mối mới.

### HM4 vòng 2 (18/12/2026), reviewer kỹ thuật: PASS
- Ba lỗi vòng 1 đã sửa đúng (tên nút khớp; câu "phiên bản sau" đã bỏ; lưu thất bại báo tại chỗ + dải role=alert, phân biệt "đầy"/"chặn", nhật ký giữ chữ, không thêm mục ảo; thử 16 trường hợp ở HP1 và HP2). J1–J8, A3–A6, E1, E4 không hồi quy. F4 không kiểm được (không có Lighthouse).

## Hạng mục 5: Học phần 2 và 6 hoạt động gia đình (SPEC §15)
### Vòng 1 (18/12/2026), implementer
- 3 tác giả viết song song (bài 1–3; bài 4–6; phổ thông 04–06 + 6 hoạt động + trang học phần), 1 kỹ sư nối trang: khuôn /hoc-phan/[hp]/ dùng chung (URL HP1 giữ nguyên), /gia-dinh/ noindex có trong SW và Pagefind, 4 minh họa (sinh thái, niềm tin sai, dòng đời, linh hoạt/kết tinh), 103 thuật ngữ, S-PD-01..30 vào sources.ts. 36 câu (53% tình huống), 54 thẻ, 147 giờ. Commit 9eb8799.
### Vòng 1 (18/12/2026), reviewer kỹ thuật: PASS (30/30 [B] chấm được; F4 không kiểm được). Gợi ý: 4 mô tả /gia-dinh/ >160 ký tự; chữ thuật ngữ khớp nguyên văn; chữ SVG nhỏ ở 360px; nhãn Su đè mép cửa; nút về đầu trang che panel minh họa.
### Vòng 1 (18/12/2026), reviewer nội dung: FAIL (25/27 [B])
- Lỗi C1/K4: bảng "thường gặp / nên đi khám" ở phổ thông 06 xếp "hỏi lại chuyện vừa nói" là thường gặp, mâu thuẫn bài 6 (nên đi khám), không nhãn, không ghi SOURCES.
- Lỗi D1: gợi ý trò chuyện phổ thông 05, 06 thiếu ý nói rõ mục đích với người thân.
- Gợi ý [N]: nhân vật không nhất quán giữa các bài (tuổi, quan hệ, tên trùng); từ tuyệt đối ở 38/108 phương án sai; nhãn "Kết quả vững" hơi mạnh (bài 2 Mozart, bài 5 Horn & Cattell, bài 6:73); bài 6:55 vượt phạm vi S-ND-13; pq1-1 "phát hiện" → "nhận định"; bài 2:139 thiếu nhãn.
### Vòng 2 (18/12/2026), implementer: sửa 2 lỗi [B] và 6 gợi ý [N] (nhân vật nhất quán, từ tuyệt đối ở phương án sai HP1+HP2 về ~0, nhãn C5, mô tả ≤160 và check-seo kiểm mọi trang, thuật ngữ khớp nguyên văn, chữ SVG ≥13px ở 360px). Commit f781ba2.
### Vòng 2 (18/12/2026), reviewer nội dung: PASS (27/27 [B]; F4 không kiểm được). Gợi ý [N] agent chủ đã làm luôn: bảng "nên đi khám" không còn bị khuất cột ở 360px (bỏ min-width trên màn hẹp); xưng hô Na–Tí (Tí con nhà bác, gọi chị Lan là thím); sửa 4 chỗ câu chữ trong câu hỏi.
- Cần người thật xem lại: hai bảng dấu hiệu nên đi khám (bác sĩ lão khoa/thần kinh), phần thai kỳ bài 2, mô tả Gable 2004 và Driver & Gottman 2004, Horn & Cattell, Lighthouse F4 trên trang thật.

## Hạng mục 6: Diễn đàn khóa bằng Cloudflare Access (SPEC §16)
### Vòng 1 (18/12/2026), implementer
- Durable Object DienDan (SQLite, migration v2), API /api/dien-dan/* xác thực JWT Access bằng WebCrypto (RS256, kid, aud, iss, exp/nbf), 503 khi thiếu cấu hình, Origin/JSON/16 KB/nhịp 10 bài/10 phút, quyền tác giả/quản trị, không lộ email; trang /dien-dan/ (noindex, Disallow, không SW/Pagefind, no-store); /rieng-tu/, /huong-dan/, HUONG-DAN-DEPLOY Phần C. npm test 41/41, wrangler dev e2e 16/16, Playwright 173. Commit cc2ad0e.
### Vòng 1 (18/12/2026), reviewer: FAIL (2 lỗi nhỏ; lớp xác thực đạt mọi ca tấn công kể cả HS256 với khóa công khai, alg none, iss/aud biến thể, TEAM_DOMAIN độc)
- Lỗi: (1) /rieng-tu/ nói bảng nhịp tự xóa sau 10 phút nhưng mã chỉ xóa ở lần viết kế; (2) biệt danh chứa ký tự vô hình (U+2060, U+3164…) vượt kiểm trùng → mạo danh/biệt danh vô hình.
- Gợi ý: frame-ancestors 'none' cho /dien-dan/; chờ sau khi tải certs lỗi, dùng khóa cũ khi làm mới lỗi; nói rõ cách xóa hồ sơ; hướng dẫn: email lạ vẫn thấy "đã gửi mã", để TEAM_DOMAIN/POLICY_AUD dạng Text.
- A11 chỉ kiểm được sau khi chủ dự án bật Access.
### Vòng 2 (18/12/2026), implementer: lọc ký tự vô hình + so trùng biệt danh theo NFKC, dọn bảng nhịp bằng alarm DO, DELETE /api/dien-dan/toi (tự xóa hồ sơ, ?xoaBai=1), frame-ancestors 'none' + X-Frame-Options DENY, dùng tạm khóa cũ ≤24 giờ và chờ 30 giây sau khi tải certs lỗi, observability tắt trong wrangler.jsonc. npm test 47/47. Commit 664ff22, 28a05c2.
### Vòng 2 (18/12/2026), reviewer: PASS (L1–L8, A12, E1, E5, D7, F1–F3, F7 đạt; A11 chỉ kiểm được khi có Access thật)
- Thử thật trên wrangler dev: alarm dọn sạch bảng nhịp sau 10,5 phút; 15 loại ký tự vô hình bị lọc; DELETE /toi chỉ xóa dữ liệu của người gọi; access.ts không có đường nào cho JWT sai đi qua.
- Gợi ý [N] agent chủ đã làm: /rieng-tu/ nói rõ nhật ký đăng nhập của Cloudflare Access và bản sao lưu tự động (khoảng 30 ngày); hướng dẫn: nhập biến ở Variables and Secrets (không phải Build variables), thêm bước thử xóa hồ sơ, bỏ chữ "báo em".
- Gợi ý [N] để sau: emoji ghép bị tách (bỏ ZWJ/VS16), chữ khoanh tròn bị từ chối, tham số xoaBai lặp, giới hạn dấu tổ hợp chồng tầng.
- Cần người thật xem sau khi bật Access: A11/A12 với email thật, www, header trên trang thật, Workers Logs tắt, biến còn sau khi build lại.

## Hạng mục 7: Học phần 3 Tâm lý học sinh học (SPEC §17)
### Vòng 1 (18/12/2026), implementer
- 3 tác giả song song (bài 1–3; bài 4–6; phổ thông 07–08 + gia đình 07–08 + dữ liệu học phần), 1 kỹ sư nối trang và 4 minh họa (no-ron, ban-do-nao, truc-hpa, nhip-ngu; dùng lại pavlov ở bài 6). 36 câu (50% tình huống), 52 thẻ, 128 thuật ngữ, 151 giờ. Agent chủ đối chiếu bảng giờ ngủ (PubMed 29073412), Watson 2015 (PMC4434546), 6 tóm tắt PubMed. Commit 2f28554, 1c854df.
### Vòng 1 (18/12/2026), reviewer kỹ thuật: PASS (19/19 [B] chấm được; F4 không kiểm được). Gợi ý: id trùng trên /thuat-ngu/; chữ SVG <13px ở 360px; nút nơ-ron mất tiêu điểm; 4 phương án sai có từ tuyệt đối; 14 thuật ngữ không khớp nguyên văn; doDai.
### Vòng 1 (18/12/2026), reviewer nội dung: PASS (27/27 [B]). Gợi ý: cân nhãn Draganski/Erickson, "bốn người đàn ông", giấc ngủ là ức chế lan tỏa; câu Gage; thêm S-NM-15; tên Bin trùng; "động hình"; CRH/ACTH; thuật ngữ gần trùng; câu khó hiểu bài 5; ghi chú nội bộ trên trang công khai.
### Sửa gợi ý (18/12/2026), implementer: đã sửa đủ 14 mục [N]; build, astro check 0/0/0, npm test 47/47, check-seo OK, dem-dap-an 27,8% và 22,2%, id thuật ngữ không trùng, chữ SVG ≥13px ở 360px. Agent chủ ghi bổ sung SOURCES (S-SH-10 cỡ mẫu, S-SH-21, ghi chú nội dung HP3).
- Cần người thật xem lại: hộp an toàn đi bộ (bác sĩ), giấc ngủ người cao tuổi, chương S-NM-02 về Pavlov, Lighthouse F4.

## Hạng mục 8: Học phần 4 Phương pháp nghiên cứu (SPEC §18)
### Vòng 1 (18/12/2026), implementer: 3 tác giả + 1 kỹ sư; 6 bài, phổ thông 09–10, gia đình 09–10, 40 câu (45% tình huống), 48 thẻ, 101 thuật ngữ, 4 minh họa (tin-cay-hieu-luc, tuong-quan, ngau-nhien, nhieu-loi-re). Agent chủ xác minh 23 nguồn (Crossref, PubMed, trang gốc CDC/HHS/WMA/APA/LuatVietnam). Commit b546051.
### Vòng 1, reviewer kỹ thuật: PASS (17/17 [B]; F4 không kiểm được). Gợi ý: đáp án đúng ngắn nhất 40%; "phân tích gộp" vs "phân tích tổng hợp"; chữ SVG ở cỡ chữ lớn nhất; phím mũi tên ngau-nhien; nút biến thứ ba báo trạng thái hai lần.
### Vòng 1, reviewer nội dung: FAIL 1 lỗi [B] (C5/N4): tương quan sô-cô-la–Nobel gắn "Kết quả vững". Gợi ý: nhãn cho nghiên cứu đơn lẻ, Watts, Erickson (trí nhớ), Draganski, nhieuLoiRe 64%, tên nhân vật, Quảng Nam, thống nhất thuật ngữ.
### Vòng 2 (18/12/2026), implementer: sửa lỗi [B] và 9 gợi ý; thống nhất "phân tích gộp" HP1–HP4, Erickson và Draganski thống nhất HP3–HP4. Commit 04ccf38.
### Vòng 2, reviewer: PASS (13/13 [B]). Agent chủ làm luôn gợi ý: nhãn taxi ở HP3 khớp HP4; định nghĩa "Nhận định chung" gồm cả kết quả của một nghiên cứu đơn lẻ (trang học phần, chú giải trong bài HP3–HP4).
- Cần người thật xem lại: toàn văn Erickson 2011, Draganski 2004, Pfungst; người Việt làm thử câu hỏi; Lighthouse F4; chữ SVG minh họa Pavlov ở 360px (11,7px, có từ trước).

## Hạng mục 9: Học phần 5 Thống kê cho tâm lý học (SPEC §19)
### Vòng 1 (18/12/2026), implementer: 3 tác giả + 1 kỹ sư; 6 bài (3.370–3.934 chữ), phổ thông 11–12, gia đình 11–12, 44 câu (43% tình huống), 48 thẻ, 72 thuật ngữ, 4 minh họa (trung-binh-trung-vi, ve-trung-binh, lay-mau, nguy-co). Agent chủ xác minh 16 nguồn S-TK qua Crossref; sửa SPEC: học phần 3 tín chỉ ≈150 giờ (không phải 2). Commit da31169.
### Vòng 1, reviewer kỹ thuật: FAIL 1 lỗi [B]: giải thích tk-1-01 ghi sai chữ cái phương án. Mọi tiêu chí khác đạt (build 80 trang, astro check 0/0/0, npm test 47/47, check-seo OK, 360px sáng/tối, chữ SVG ≥14,2px, nút ≥44px, mô phỏng khoảng tin cậy ≈95%).
### Vòng 1, reviewer nội dung: FAIL 4 lỗi [B]: (1) "chín trên mười người nhận chưa tới một nửa" sai số học; (2) tk-1-01 chữ cái; (3) tk-1-04 giải thích ngược; (4) minh họa lay-mau gọi cách hiểu "95% khả năng" là "gần đúng". 10 gợi ý [N]. Đã tính lại gần như mọi con số bằng node: khớp.
### Vòng 2 (18/12/2026), implementer: sửa 4 [B] và 10 [N] (mẫu 50→44 phút, lực ≈20%, tên ASA, thuật ngữ trùng tổng thể/mẫu, từ tuyệt đối, nhãn Galton…).
### Vòng 2, reviewer: PASS (không [B]). Agent chủ làm luôn 2 gợi ý: rút gọn đáp án tk-6-07; bài 4 không còn nói bảng "do máy tính sinh".
- Cần người thật xem lại: số "gần tám trăm lượt đoán" của Galton 1907 (SOURCES ghi TB); mô tả bốn hình Anscombe; biểu đồ rừng dạng ký tự trên điện thoại thật; trò đoán hạt với ông bà; link DOI; Lighthouse F4.

## Hạng mục 10: Học phần 6 Tư duy phản biện và đạo đức (SPEC §20)
### Vòng 1 (18/12/2026), implementer: 3 tác giả + 1 kỹ sư; 6 bài (3.700–3.935 chữ), phổ thông 13–14, gia đình 13–14, 45 câu (44% tình huống), 53 thẻ, 57 thuật ngữ, 4 minh họa (barnum, nguy-bien, lan-truyen, doc-ngang). Agent chủ xác minh 16 nguồn qua Crossref và trang gốc (khuyến cáo APA 11/2025, WHO 28/06/2021), 4 sách mức TB. Commit d1919ca.
### Vòng 1, reviewer kỹ thuật: FAIL 1 [B]: tên thương hiệu thật trong ví dụ (bài 1). Mọi tiêu chí kỹ thuật khác đạt (92 trang, 0/0/0, 47/47, 360px, barnum không lưu và không gửi dữ liệu, mô phỏng lan truyền 42 so với 11 người).
### Vòng 1, reviewer nội dung: FAIL 2 [B]: NRC 2003 gắn "Kết quả vững" khi nguồn mới đối chiếu metadata; "Tổng kết học kỳ 1" gộp cả Học phần 2 (thuộc học kỳ 2). 11 gợi ý [N].
### Vòng 2 (18/12/2026), implementer: sửa 3 [B] và 13 [N] (nhân vật mỗi tên một vai, đáp án ngụy biện duy nhất, S-NM-14, tên sáu nguyên tắc WHO, ví dụ trung tính thay phong thủy, câu nối Belmont, CSS nút). Agent chủ sửa SPEC §20 (gọi "sáu học phần đã có trên web").
### Vòng 2, reviewer: PASS (không [B]). Agent chủ làm luôn gợi ý: bỏ chi tiết "kể cả khi nhớ và chấp nhận lời đính chính" khỏi câu Kết quả vững; ghi S-TD-04 và S-NM-14 là cùng bài.
- Cần người thật xem lại: đối chiếu toàn văn S-TD-02, S-TD-14, S-UD-03; khuyến cáo APA 2025 và nguyên tắc WHO trên trang gốc; minh họa trên điện thoại thật; Lighthouse F4; bài 5 sát 4.000 chữ.
