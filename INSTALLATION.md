# Cài đặt

1. Cài Node 20+, chạy `npm install` ở root.
2. Tạo Supabase project, chạy migration `supabase/migrations/001_initial.sql`, sau đó seed `supabase/seed/001_content.sql`.
3. Đặt `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET` làm Worker secrets (không đưa vào frontend).
4. Trong Discord Developer Portal, tạo Embedded App, cấu hình Activity URL HTTPS đến frontend, thêm Redirect URI nếu dùng OAuth exchange.
5. Thiết lập `VITE_API_URL` và `VITE_DISCORD_CLIENT_ID` lúc build frontend.

SDK Discord chỉ được khởi tạo khi chạy trong Activity; web development phải hiển thị trạng thái chưa đăng nhập, không mạo danh Discord ID.

## GitHub Pages cho bản offline

Workflow GitHub Actions đã có sẵn. Push branch `main`, bật **Settings → Pages → GitHub Actions**, sau đó mở URL Pages. Người chơi chỉ cần mở link; không cần cài Node, chạy terminal, backend, hoặc tài khoản Supabase.
