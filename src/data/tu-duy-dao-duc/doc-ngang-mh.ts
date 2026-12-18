// Dữ liệu chữ cho minh họa "đọc ngang" (doc-ngang), Học phần 6, bài 4 (SPEC §20 mục minh họa d).
// Ý chính: người kiểm chứng chuyên nghiệp rời trang để xem nơi khác nói gì về ai đứng sau trang [[S-TD-10]].
// MỌI THỨ Ở ĐÂY ĐỀU HƯ CẤU: tên viện, khẩu hiệu, nội dung trang, kết quả tìm kiếm. Không có tổ chức, người,
// sản phẩm hay nghiên cứu nào có thật. Chủ dự án sửa chữ ở đây, không cần đụng mã giao diện.

/** Trang web hư cấu mà người học đọc trước khi đọc ngang. Khớp tin nhắn mở đầu bài 4. */
export const trangGia: { ten: string; khauHieu: string; noiDung: string[] } = {
  ten: 'Viện Phát triển Trí não Thiên Tài (tên hư cấu)',
  khauHieu: 'Khoa học vì thế hệ trẻ thông minh vượt trội',
  noiDung: [
    'Nghiên cứu mới nhất của Viện: trẻ ăn sáng trước 7 giờ tăng trung bình 20 điểm chỉ số thông minh chỉ sau một học kỳ.',
    'Đội ngũ hơn 50 chuyên gia hàng đầu với nhiều năm kinh nghiệm nghiên cứu trí não.',
    'Hơn 100.000 phụ huynh đã tin tưởng và áp dụng phương pháp của chúng tôi.',
    'Đăng ký ngay gói "Bữa sáng Thiên Tài" kèm bài đo chỉ số thông minh tại nhà, giảm 50% hôm nay. Chỉ còn 3 suất!',
    'Liên hệ: biểu mẫu trên trang. Địa chỉ: đang cập nhật.',
  ],
};

/** Các bước rời trang để kiểm tra. Mỗi bước là một việc làm và kết quả (hư cấu) thu được. */
export const buocDocNgang: { buoc: string; ketQua: string }[] = [
  {
    buoc: 'Dừng lại trước khi đọc tiếp. Tự hỏi: mình biết gì về nơi này ngoài những gì chính trang này tự nói?',
    ketQua: 'Không biết gì cả. Mọi điều tốt đẹp ở trên ("chuyên gia hàng đầu", "100.000 phụ huynh") đều do chính trang tự viết về mình, chưa ai bên ngoài xác nhận.',
  },
  {
    buoc: 'Mở một thẻ mới, tìm tên viện kèm các chữ "là ai", "đánh giá".',
    ketQua: 'Kết quả chỉ ra chính trang này, vài trang quảng cáo gói "Bữa sáng Thiên Tài" và vài bài đăng lại đúng tin nhắn ấy. Không thấy báo chí, trường học hay cơ quan y tế, giáo dục nào nhắc đến viện.',
  },
  {
    buoc: 'Tìm xem ai đứng sau trang: tên người phụ trách, địa chỉ, giấy phép.',
    ketQua: 'Trang không ghi tên người phụ trách nào, địa chỉ "đang cập nhật". Trang giới thiệu khóa học bán kèm dẫn về cùng một nơi nhận thanh toán.',
  },
  {
    buoc: 'Tìm nguồn của con số "20 điểm": có bài nghiên cứu nào có tên, tác giả, nơi đăng không?',
    ketQua: 'Không tìm được bài nghiên cứu nào. Con số chỉ xuất hiện trên trang này và các bài chép lại từ nó.',
  },
  {
    buoc: 'Xem nơi khác nói gì về chủ đề, không xem về viện: các nguồn độc lập đáng tin nói gì về bữa sáng và trẻ em?',
    ketQua: 'Các nguồn độc lập nói chung chung rằng ăn sáng đều đặn là thói quen tốt, nhưng không nơi nào nói ăn trước 7 giờ làm tăng 20 điểm chỉ số thông minh.',
  },
  {
    buoc: 'Quyết định: có nên chia sẻ hay làm theo trang này không?',
    ketQua: 'Chưa đủ cơ sở để tin. Trang có dấu hiệu bán hàng (giảm giá, "chỉ còn 3 suất"), không rõ ai đứng sau, khẳng định không có nguồn. Không chia sẻ; nếu người thân đã gửi, có thể nhắn riêng kèm lời giải thích nhẹ nhàng. Cả năm bước chỉ mất vài phút, và gần như không cần đọc nội dung trang.',
  },
];
