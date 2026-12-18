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

## Phần C. Bật đăng nhập bằng email cho diễn đàn (Cloudflare Access)

Làm phần này khi anh muốn **mở diễn đàn**. Trước khi làm, trang https://tamlyhoc.fyi/dien-dan/ hiện "Diễn đàn chưa mở" và không ai đọc hay viết được (website cố ý đóng cửa khi chưa cấu hình). Chỉ khóa diễn đàn; khu gia đình vẫn công khai.

Lưu ý: giao diện Cloudflare hay đổi. Tên nút, tên menu dưới đây **có thể khác** trên màn hình của anh; nếu không thấy đúng tên, tìm nút có ý nghĩa gần giống. Theo tài liệu Cloudflare (agent chủ đọc ngày 18/12/2026). Gói Zero Trust Free dùng được tối đa 50 người (docs/SOURCES.md S-KT-01).

**Không** ghi email, tên nhóm (team name) hay mã AUD vào kho GitHub. Ba giá trị này chỉ nhập trong bảng điều khiển Cloudflare.

### C1. Bật Zero Trust (làm một lần)

1. Đăng nhập https://dash.cloudflare.com bằng tài khoản kỹ thuật.
2. Ở menu bên trái, chọn **Zero Trust**.
3. Lần đầu, Cloudflare hỏi **tên nhóm (team name)**. Chọn một tên ngắn, chữ thường không dấu (ví dụ một tên anh dễ nhớ). Tên này tạo ra địa chỉ dạng `https://<tên-nhóm>.cloudflareaccess.com`; ghi lại tên này ở nơi riêng của anh.
4. Chọn gói **Free** (0 USD). Cloudflare **có thể** yêu cầu nhập thẻ thanh toán; với gói Free anh không bị trừ tiền.

### C2. Bật đăng nhập bằng mã gửi qua email

5. Trong Zero Trust, vào **Settings** (hoặc **Integrations**) → **Identity providers** / **Authentication** (tên có thể khác).
6. Nếu chưa thấy **One-time PIN** trong danh sách, bấm **Add new** (hoặc "Add") → chọn **One-time PIN** → lưu. Phương thức này gửi mã dùng một lần vào email, người dùng không cần mật khẩu.

### C3. Tạo ứng dụng Access cho diễn đàn

7. Vào **Access controls** (hoặc **Access**) → **Applications** → **Create new application** (hoặc "Add an application").
8. Chọn **Self-hosted** (có thể ghi "Self-hosted and private").
9. Đặt tên ứng dụng, ví dụ `Diễn đàn tamlyhoc`.
10. Bấm **Add public hostname** (hoặc "Add domain"), điền:
    - **Domain:** `tamlyhoc.fyi`
    - **Path:** `dien-dan`
11. Bấm **Add public hostname** thêm lần nữa, cùng domain `tamlyhoc.fyi`, **Path:** `api/dien-dan`.
    **Bắt buộc có cả hai đường dẫn.** Thiếu `api/dien-dan` thì trang mở được nhưng báo "Bạn chưa đăng nhập".
12. (Tùy chọn) Nếu muốn dùng cả `www`: thêm hai dòng giống bước 10–11 với domain `www.tamlyhoc.fyi`.

### C4. Chọn ai được vào

13. Ở phần **Access policies** (hoặc "Policies"), bấm **Create new policy** (hoặc "Add a policy").
14. Đặt tên policy, ví dụ `Người được mời`. **Action:** chọn **Allow**.
15. Ở mục **Include**, chọn **Emails** (hoặc "Emails" / "Email"), rồi nhập **từng email** người được mời (mỗi email một ô, gồm cả email của anh). Lưu policy và gắn nó vào ứng dụng (thường đã tự gắn nếu tạo ngay trong trang ứng dụng).
16. Ở phần đăng nhập (**Login methods** / **Authentication**), chọn **One-time PIN**.
17. **Session duration** (thời gian nhớ đăng nhập): chọn ví dụ **1 month** (1 tháng). Hết thời gian này người dùng nhập mã mới.
18. Bấm **Create** (hoặc "Save" / "Add application").

### C5. Lấy hai mã cấu hình

19. Mở lại ứng dụng vừa tạo (Access controls → Applications → bấm vào tên ứng dụng, có thể phải bấm "Configure" hoặc "Edit").
20. Tìm **Application Audience (AUD) Tag** (thường ở **Overview** hoặc **Additional settings**). Đó là một chuỗi dài chữ và số. Bấm biểu tượng sao chép.
21. **Team domain:** là `https://<tên-nhóm>.cloudflareaccess.com` với tên nhóm ở bước 3. Nếu quên tên nhóm, xem ở Zero Trust → **Settings** → **Custom pages** (hoặc mục "Team name" / "Team domain" trong Settings).

### C6. Nhập ba biến vào Worker

22. Ở dash.cloudflare.com (thoát khỏi Zero Trust), vào **Workers & Pages** → bấm Worker `tam-ly-hoc-web` → **Settings** → **Variables and Secrets** (hoặc "Variables"). **Lưu ý:** nhập ở mục **Variables and Secrets** này (biến dùng lúc chạy), **không** nhập ở "Build variables" trong phần **Build** (biến chỉ dùng lúc build, Worker không đọc được).
23. Bấm **Add** và thêm lần lượt ba biến. Về loại biến: `TEAM_DOMAIN` và `POLICY_AUD` **nên chọn Text** (không chọn Secret), vì biến loại Text xem lại được trong bảng điều khiển khi cần dò lỗi, còn Secret thì sau khi lưu không xem lại được. Hai giá trị này không phải mật khẩu. `ADMIN_EMAILS` chọn **Text** hay **Secret** đều được (chọn Secret nếu không muốn email hiện trên màn hình cài đặt).
    - `TEAM_DOMAIN` = `https://<tên-nhóm>.cloudflareaccess.com` (có `https://`, không có dấu `/` ở cuối)
    - `POLICY_AUD` = chuỗi AUD đã sao chép ở bước 20
    - `ADMIN_EMAILS` = email của anh (người có quyền xóa mọi bài). Nhiều người thì cách nhau dấu phẩy.
24. Bấm **Deploy** (hoặc "Save and deploy" / "Save").
    Từ nay, mỗi lần website tự build lại, ba biến này vẫn được giữ (file `wrangler.jsonc` đã có `"keep_vars": true`).
24a. Việc tắt ghi nhật ký (Workers Logs) đã được đặt sẵn trong cấu hình (`"observability": { "enabled": false }` trong `wrangler.jsonc`), anh không cần làm gì. Nếu sau này thấy mục **Workers Logs** đang bật trên bảng điều khiển thì nhắn Claude trong dự án này để kiểm tra.

### C7. Thử

25. Mở cửa sổ ẩn danh, vào https://tamlyhoc.fyi/dien-dan/. Trang đăng nhập của Cloudflare hiện ra.
26. **Email được phép:** nhập email đã có trong policy, bấm gửi; mở hộp thư (xem cả thư rác), nhập mã. Phải vào được trang Diễn đàn. Đặt biệt danh, viết thử một chủ đề, trả lời thử, sửa thử, rồi xóa thử (hộp hỏi lại hiện ra, bấm "Có, xóa hẳn").
27. **Email không được phép:** mở một cửa sổ ẩn danh khác, nhập một email không có trong danh sách. Trang đăng nhập **vẫn có thể báo đã gửi mã** (hoặc hiện ô nhập mã) như với email được mời, nhưng email đó **sẽ không nhận được mã nào**, nên không vào được. Đây là hành vi bình thường, không phải lỗi. Nếu Cloudflare báo thẳng là không có quyền thì cũng đúng.
28. (Nên làm) Thử với hai người: người thứ hai không thấy nút "Sửa", "Xóa" ở bài của anh; anh (có trong `ADMIN_EMAILS`) thấy nút "Xóa (quản trị)" ở bài của người khác.

28a. (Nên làm) Thử nút **"Xóa hồ sơ của tôi khỏi diễn đàn"** bằng một email phụ: sau khi xóa, biệt danh đó đặt lại được và bài của email ấy không còn.

### C8. Thêm hoặc bớt người

29. Zero Trust → **Access controls** → **Applications** (hoặc **Policies**) → mở policy `Người được mời` → sửa danh sách **Emails** ở mục Include → **Save**.
30. Người bị bớt sẽ không đăng nhập lại được khi phiên cũ hết hạn. Muốn chặn ngay, trong Zero Trust tìm mục **Users** (hoặc "My Team" → "Users"), chọn người đó và bấm **Revoke session** (tên có thể khác).
31. Bài cũ của người bị bớt vẫn còn; anh xóa được bằng nút "Xóa (quản trị)".

### Nếu gặp lỗi

- **Trang báo "Diễn đàn chưa mở":** Worker chưa thấy đủ biến. Kiểm tra lại bước 22–24: có đúng tên `TEAM_DOMAIN` và `POLICY_AUD` (viết hoa, gạch dưới), đã bấm Deploy/Save chưa. `TEAM_DOMAIN` phải có dạng `https://<tên-nhóm>.cloudflareaccess.com`.
- **Trang báo "Bạn chưa đăng nhập" dù đã nhập mã:** kiểm tra ứng dụng Access có **cả hai** đường dẫn `dien-dan` và `api/dien-dan` (bước 10–11), và `POLICY_AUD` đúng là AUD của **chính ứng dụng này** (bước 20). Nếu mở bằng `www.tamlyhoc.fyi`, cần thêm hostname `www` (bước 12) hoặc dùng `tamlyhoc.fyi`.
- **Trang báo "Diễn đàn đang tạm lỗi":** thử lại sau vài phút. Nếu kéo dài, kiểm tra tên nhóm trong `TEAM_DOMAIN` có đúng không.
- **Không nhận được mã:** xem thư rác; kiểm tra email đó đã có trong policy (bước 15) và One-time PIN đã bật (bước 6, 16). Lưu ý: với email chưa được mời, trang vẫn có thể báo "đã gửi mã" nhưng sẽ không có thư nào (bước 27).
- **Một người muốn rời diễn đàn:** người đó tự bấm "Xóa hồ sơ của tôi khỏi diễn đàn" trên trang diễn đàn (xóa biệt danh và email khỏi máy chủ của website; nếu còn bài thì xóa bài trước hoặc chọn xóa luôn mọi bài). Sau đó anh bớt email đó khỏi policy (bước 29–30) nếu muốn họ không vào lại được.
