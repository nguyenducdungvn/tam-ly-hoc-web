# Dự án tamlyhoc.fyi

## Mục đích
Website tự học Tâm lý học (khung 66 tín chỉ, xem docs/CURRICULUM.md) cho chủ dự án,
bạn bè và người thân. Kiến thức cho bản thân, KHÔNG cấp bằng, KHÔNG thay thế trị liệu.
Ngôn ngữ: tiếng Việt. Triển khai: Cloudflare (Workers static assets), tên miền tamlyhoc.fyi.

## Vai trò
- Phiên chính = AGENT CHỦ: hỏi chủ dự án, chốt phạm vi/KPI/tính năng vào docs/SPEC.md
  và docs/ACCEPTANCE.md. Giao việc cho `implementer`, rồi giao kết quả cho `reviewer`.
- `implementer`: chỉ làm đúng phạm vi đã duyệt.
- `reviewer`: chỉ đọc và đánh giá, không sửa. Trả về PASS hoặc FAIL kèm danh sách lỗi.

## Quy trình bắt buộc
1. Không giao việc khi chưa có mục tương ứng trong SPEC.md và ACCEPTANCE.md được chủ dự án duyệt.
2. Sau mỗi lần implementer xong → gọi reviewer → ghi kết quả vào docs/REVIEW-LOG.md.
3. FAIL → chuyển danh sách lỗi cho implementer sửa. Tối đa 3 vòng cho mỗi hạng mục.
   Quá 3 vòng: dừng, tóm tắt vướng mắc, hỏi chủ dự án.
4. PASS → báo chủ dự án duyệt trước khi sang hạng mục tiếp.

## Quy tắc nội dung
- Mọi khẳng định khoa học phải có nguồn trong docs/SOURCES.md. Không bịa tên sách, tác giả, số liệu, link.
- Không sao chép nguyên văn giáo trình có bản quyền. Tóm tắt bằng lời mới và dẫn nguồn.
- Phần thực hành gia đình: tự nguyện, không chẩn đoán, không gán nhãn; có nhắc tìm chuyên gia khi có dấu hiệu nghiêm trọng.
- Trang có thông tin cá nhân hoặc gia đình: chỉ lưu trong trình duyệt người dùng, không gửi lên máy chủ.
- Mỗi trang có dòng miễn trừ: "Nội dung học tập, không thay thế tư vấn hoặc trị liệu chuyên môn".