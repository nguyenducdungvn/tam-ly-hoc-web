// Biến tùy chọn đặt trong bảng điều khiển Cloudflare (không có trong wrangler.jsonc, xem "keep_vars").
// Thiếu TEAM_DOMAIN hoặc POLICY_AUD thì API diễn đàn trả 503 "chua-cau-hinh".
interface Env {
  /** Dạng https://<tên-nhóm>.cloudflareaccess.com */
  TEAM_DOMAIN?: string;
  /** Application Audience (AUD) Tag của ứng dụng Access */
  POLICY_AUD?: string;
  /** Email quản trị, cách nhau bởi dấu phẩy */
  ADMIN_EMAILS?: string;
}
