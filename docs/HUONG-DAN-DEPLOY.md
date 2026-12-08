# Hướng dẫn đưa website lên mạng (Cloudflare)

Dành cho người không chuyên. Làm một lần; sau đó mỗi lần sửa nội dung, website tự cập nhật.

Lưu ý: giao diện Cloudflare hay thay đổi. Tên nút, tên menu dưới đây **có thể khác đôi chút** so với màn hình của anh; nếu không thấy đúng tên, hãy tìm nút có ý nghĩa gần giống.

Trước khi làm, anh cần: tài khoản Cloudflare (tài khoản kỹ thuật đang giữ tên miền tamlyhoc.fyi) và tài khoản GitHub có quyền với kho `nguyenducdungvn/tam-ly-hoc-web`. Agent chủ sẽ đẩy mã lên kho trước khi anh làm bước này; kiểm tra bằng cách mở trang GitHub của kho, thấy có file `package.json` là được.

## Phần A. Tạo Worker từ kho GitHub (Workers Builds)

1. Đăng nhập https://dash.cloudflare.com bằng tài khoản kỹ thuật.
2. Ở menu bên trái, chọn **Workers & Pages** (có thể nằm trong nhóm "Compute" hoặc "Build").
3. Bấm **Create** (hoặc "Create application").
4. Chọn **Import a repository** (có thể ghi là "Connect to Git" hay "Import from GitHub").
5. Lần đầu, Cloudflare yêu cầu kết nối GitHub: bấm **Connect GitHub**, đăng nhập GitHub, cho phép cài ứng dụng "Cloudflare Workers and Pages". Khi được hỏi chọn kho, chọn **Only select repositories** rồi chọn `tam-ly-hoc-web` (không cần cấp quyền cho các kho khác).
6. Quay lại Cloudflare, chọn kho `nguyenducdungvn/tam-ly-hoc-web`, bấm **Next**.
7. Điền cấu hình:
   - **Project name / Worker name:** `tam-ly-hoc-web` (**phải trùng** với `name` trong file `wrangler.jsonc`; nếu khác, bản build sẽ lỗi).
   - **Production branch:** `main`.
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** để trống (hoặc `/`).
   - Các biến môi trường: không cần. Node mặc định của môi trường build là 24.22.1 (có sẵn 22.23.4), đã đạt yêu cầu của dự án.
8. Bấm **Save and Deploy** (hoặc "Deploy"). Cloudflare chạy build lần đầu, mất khoảng 1 đến 3 phút.
9. Khi xong, Cloudflare hiện địa chỉ dạng `tam-ly-hoc-web.<tên-tài-khoản>.workers.dev`. Mở thử: phải thấy trang "Tâm lý học tự học, Đang xây dựng".

Cách khác nếu đã có Worker `tam-ly-hoc-web`: vào **Workers & Pages**, chọn Worker đó, **Settings**, mục **Builds**, bấm **Connect** để nối với kho GitHub. Sau khi nối: đẩy (push) commit lên nhánh production (`main`) thì Cloudflare tự build và deploy; đẩy lên nhánh khác thì tạo bản xem thử (preview).

Trước khi sang Phần B, hãy kiểm tra web chạy được ở địa chỉ `*.workers.dev` (thấy trang "Tâm lý học tự học, Đang xây dựng"). Chỉ khi địa chỉ đó chạy tốt mới gắn tên miền.

## Phần B. Gắn tên miền tamlyhoc.fyi và www

Điều kiện: tên miền `tamlyhoc.fyi` đã nằm trong cùng tài khoản Cloudflare (mục **Domains** hoặc **Websites**).

Cách chính (tự động): file `wrangler.jsonc` đã khai báo sẵn hai tên miền `tamlyhoc.fyi` và `www.tamlyhoc.fyi` (mục `routes`, `custom_domain`). Khi deploy, Cloudflare tự gắn tên miền và tạo chứng chỉ HTTPS vì tên miền nằm cùng tài khoản. Anh không cần làm thêm gì; chỉ cần đợi vài phút rồi mở https://tamlyhoc.fyi và https://www.tamlyhoc.fyi (phải thấy website, có ổ khóa HTTPS).

Nếu tên miền đang có bản ghi DNS cũ trỏ đi nơi khác thì **có thể** phải vào **DNS** của tên miền, xóa bản ghi cũ đó rồi deploy lại.

Cách thủ công dự phòng (nếu tự động không gắn được):

1. Vào **Workers & Pages**, bấm vào Worker `tam-ly-hoc-web`.
2. Chọn **Settings**, mục **Domains & Routes**.
3. Bấm **Add**, chọn **Custom Domain**.
4. Nhập `tamlyhoc.fyi`, bấm **Add domain**. Lặp lại với `www.tamlyhoc.fyi`.
5. Đợi vài phút (đôi khi đến vài chục phút) rồi kiểm tra như trên.

(Tùy chọn, làm sau) Muốn `www` tự chuyển về `tamlyhoc.fyi`: dùng Redirect Rules trong Cloudflare. Chưa bắt buộc.

## Sửa nội dung và đưa lên mạng

1. Mở https://github.com/nguyenducdungvn/tam-ly-hoc-web và tìm file cần sửa (ví dụ `src/pages/index.astro`, hoặc file nội dung Markdown khi đã có).
2. Bấm biểu tượng **bút chì** (Edit this file), sửa nội dung.
3. Kéo xuống, ghi một dòng mô tả ngắn vào ô **Commit message** (ví dụ "Sửa câu giới thiệu"), chọn **Commit directly to the main branch**, bấm **Commit changes**.
4. Cloudflare tự phát hiện thay đổi và build lại. Sau khoảng 1 đến 3 phút, tải lại tamlyhoc.fyi (nhấn Ctrl+F5) để thấy bản mới.
5. Nên sửa từng thay đổi nhỏ để dễ tìm lỗi nếu có.

## Khi build lỗi xem ở đâu

1. Vào **Workers & Pages**, bấm Worker `tam-ly-hoc-web`.
2. Chọn tab **Deployments** (hoặc **Builds**). Bản build lỗi có dấu đỏ hoặc chữ "Failed".
3. Bấm vào bản lỗi để xem **Build log** (nhật ký build). Kéo xuống cuối, tìm dòng có chữ `error` hoặc `Error`.
4. Gửi ảnh chụp hoặc chép vài dòng lỗi đó cho người hỗ trợ (hoặc cho Claude) để sửa.
5. Trong lúc build lỗi, website **vẫn giữ bản cũ đang chạy tốt**, không bị hỏng.
6. Cách khôi phục nhanh: ở tab **Deployments**, chọn bản trước đó chạy tốt rồi bấm **Rollback** (có thể ghi khác), hoặc sửa lại file vừa sai trên GitHub.

## Các lỗi thường gặp

- **Lỗi về tên Worker không khớp:** đảm bảo tên Worker trên Cloudflare là `tam-ly-hoc-web`, giống `name` trong `wrangler.jsonc`.
- **Lỗi phiên bản Node:** dự án cần Node 22.23.4 trở lên. Môi trường build mặc định dùng Node 24.22.1 nên thường không gặp lỗi này. Nếu cần chọn phiên bản khác, đặt biến `NODE_VERSION` hoặc tạo file `.node-version` ở gốc kho (ghi số phiên bản đầy đủ nếu cần chắc chắn).
- **Mở tamlyhoc.fyi bị lỗi chứng chỉ:** đợi thêm vài phút sau khi gắn Custom Domain rồi thử lại.
