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
