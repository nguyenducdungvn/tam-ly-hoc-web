# SOURCES.md: Danh mục nguồn

Mức chắc chắn: [Cao] đã đọc bản gốc; [TB] đọc qua trang thứ cấp hoặc trích xuất tự động; [Cần xác minh] chưa kiểm.

## Quy chế và chuẩn chương trình (dùng cho SPEC)

| Mã | Nguồn | Dùng cho | Mức |
|---|---|---|---|
| S-QC-01 | Thông tư 17/2021/TT-BGDĐT (22/06/2021) quy định chuẩn chương trình đào tạo giáo dục đại học. Điều 7 khoản 1a: 1 tín chỉ = 50 giờ học tập định mức. Trích qua https://thuviennhadat.vn/phap-luat/dao-tao-theo-tin-chi-dai-hoc-la-gi-mot-tin-chi-dai-hoc-hoc-trong-bao-lau-605238.html | Quy đổi giờ học | TB |
| S-QC-02 | Thông tư 17/2021/TT-BGDĐT: cử nhân tối thiểu 120 tín chỉ. Tóm tắt tại https://luatvietnam.vn/tin-phap-luat/chuan-chuong-trinh-dao-tao-dai-hoc-tu-07-8-2021-230-31237-article.html | Phạm vi khung 66 TC | TB |
| S-CT-01 | Trường ĐH KHXH&NV, ĐHQG Hà Nội. Chương trình đào tạo cử nhân Tâm lý học hệ chuẩn (QĐ 4433/QĐ-XHNV, 27/11/2019). https://ussh.vnu.edu.vn/uploads/ussh/dao-tao/2023_11/ctdt-nganh-tam-ly-hoc-he-chuan.pdf | Đối chiếu học phần bắt buộc | TB |
| S-CT-02 | American Psychological Association (2023). APA Guidelines for the Undergraduate Psychology Major, Version 3.0. https://www.apa.org/ed/precollege/undergrad/guidelines-psychology-major.pdf | 5 mục tiêu chuẩn đầu ra | TB |

## Kỹ thuật

| Mã | Nguồn | Dùng cho | Mức |
|---|---|---|---|
| S-KT-01 | Cloudflare, trang gói Zero Trust: gói Free giới hạn 50 người dùng. https://www.cloudflare.com/plans/sase-zero-trust.md | Khóa khu gia đình | TB (giá có thể đổi) |
| S-KT-02 | Cloudflare D1 pricing: Free 5 GB, 5 triệu dòng đọc/ngày, 100.000 dòng ghi/ngày. https://developers.cloudflare.com/d1/platform/pricing/ | Diễn đàn | Cao |
| S-KT-03 | Be Vietnam Pro (Bê Việt Nam Pro), gói npm @fontsource/be-vietnam-pro 5.3.1, giấy phép SIL Open Font License 1.1 (trường license trong package.json của gói: OFL-1.1). https://www.npmjs.com/package/@fontsource/be-vietnam-pro. Tự lưu trữ, chỉ nạp subset vietnamese + latin, woff2, các kiểu 400, 600, 400 nghiêng, 600 nghiêng. Nguồn gốc font theo siêu dữ liệu gói (metadata.json): Be Vietnam Pro Project Authors, https://github.com/bettergui/BeVietnamPro (chưa kiểm trực tiếp trên mạng). Văn bản giấy phép đầy đủ nằm trong node_modules/@fontsource/be-vietnam-pro/LICENSE | Font F8/F14 | Cao (đọc package.json); nguồn gốc tác giả font: cần xác minh |
| S-KT-04 | Pagefind 1.6.0 (CloudCannon), công cụ tìm kiếm tĩnh. Giấy phép theo trường license trong package.json: MIT. https://pagefind.app/ | Tìm kiếm A8 | TB. Kiểm thử thực tế: Pagefind tự bỏ dấu thanh và dấu mũ/móc nhưng không đổi "đ" thành "d" (đã xử lý trong scripts/postbuild.mjs) |
| S-KT-05 | sharp (devDependency, chỉ dùng tạo PNG biểu tượng lúc phát triển), giấy phép theo package.json: Apache-2.0. https://sharp.pixelplumbing.com/ | Logo, biểu tượng PWA | TB |
| S-KT-06 | Web app manifest và service worker: MDN Web Docs, "Web app manifest" và "Service Worker API". https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps | PWA A9 | TB. Cài đặt trên iPhone chưa kiểm thử trên máy thật: cần xác minh |
| S-KT-07 | Logo: hình vẽ riêng của dự án (chữ Psi ôm mầm lá), không sao chép logo có bản quyền. Chữ Psi là ký hiệu chung của ngành tâm lý học | Logo A14 | Cao (tự thiết kế) |

## Nội dung học phần

(Chưa có. Implementer bổ sung khi viết học phần.)
