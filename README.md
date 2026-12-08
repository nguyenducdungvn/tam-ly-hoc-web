# tamlyhoc.fyi

Website tự học Tâm lý học bằng tiếng Việt (khung 66 tín chỉ, hai tầng Chuyên sâu và Phổ thông). Nội dung học tập, không thay thế tư vấn hoặc trị liệu chuyên môn.

Công nghệ: Astro (trang tĩnh), triển khai lên Cloudflare Workers (static assets). Tìm kiếm chỉ chạy trên bản đã build (npm run build rồi npm run preview), không chạy ở npm run dev. Dữ liệu người học lưu trong localStorage, khóa "tlh:v1".

Cần Node.js 22.23.4 trở lên.

## Lệnh

```
npm install     # cài thư viện
npm run dev     # chạy thử trên máy (http://localhost:4321)
npm run build   # astro build, rồi tạo chỉ mục tìm kiếm Pagefind và service worker (scripts/postbuild.mjs)
npm run preview # xem bản đã dựng
npm run check   # kiểm tra kiểu và lỗi (astro check)
npm run icons   # tạo lại PNG biểu tượng từ SVG (scripts/make-icons.mjs, dùng sharp)
npm run deploy  # build rồi đưa lên Cloudflare (cần đăng nhập wrangler)
```

## Xem thử trên máy (Windows)

Bấm đúp `XEM-THU.bat` ở thư mục gốc để xem thử trên máy trước khi đưa lên mạng: file tự kiểm tra Node.js, cài thư viện, build rồi mở trình duyệt tại http://localhost:4321/. Đóng cửa sổ đen để tắt. Bộ đếm ẩn danh không chạy ở chế độ xem thử này (khối bộ đếm tự ẩn).

## Thử bộ đếm ẩn danh trên máy

Bộ đếm (Worker và Durable Object, mã ở `worker/`) chỉ chạy khi có Worker. Để thử cục bộ:

```
npm run build        # cũng sinh worker/paths.json (danh sách trang hợp lệ)
npx wrangler dev     # http://localhost:8787, dữ liệu bộ đếm lưu cục bộ trong .wrangler/
npm test             # kiểm thử hàm kiểm tra đường dẫn/mã tab
npm run check:worker # kiểm tra kiểu mã Worker
```

Sau khi đổi `wrangler.jsonc`, chạy lại `npx wrangler types worker/worker-configuration.d.ts`. Cổng 4321/4322 (xem thử, dev) cố ý không chạy bộ đếm.

## Tài liệu

- [Phạm vi (SPEC)](docs/SPEC.md)
- [Tiêu chí đạt (ACCEPTANCE)](docs/ACCEPTANCE.md)
- [Khung 66 tín chỉ](docs/CURRICULUM.md)
- [Nguồn tham khảo](docs/SOURCES.md)
- [Nhật ký kiểm duyệt](docs/REVIEW-LOG.md)
- [Hướng dẫn triển khai lên Cloudflare](docs/HUONG-DAN-DEPLOY.md)

## Xem khi không có mạng (CHAY-OFFLINE.bat)
Thư mục `dist/` trên máy chủ dự án là bản đã dựng sẵn (được đồng bộ về mỗi lần cập nhật). Bấm đúp `CHAY-OFFLINE.bat`: chỉ cần Node.js, không cần mạng, không cần `npm install`. Trang mở tại http://localhost:4321. Bộ đếm ẩn danh không chạy ở bản này (cần máy chủ Cloudflare).
