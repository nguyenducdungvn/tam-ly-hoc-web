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

## Tài liệu

- [Phạm vi (SPEC)](docs/SPEC.md)
- [Tiêu chí đạt (ACCEPTANCE)](docs/ACCEPTANCE.md)
- [Khung 66 tín chỉ](docs/CURRICULUM.md)
- [Nguồn tham khảo](docs/SOURCES.md)
- [Nhật ký kiểm duyệt](docs/REVIEW-LOG.md)
- [Hướng dẫn triển khai lên Cloudflare](docs/HUONG-DAN-DEPLOY.md)
