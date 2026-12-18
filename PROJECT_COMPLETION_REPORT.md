# Project Completion Report

## A. Hoàn thành

- React/Vite TypeScript responsive UI: Home, Gacha, Collection/detail, Missions, History, Profile, Settings.
- Asset-driven JSON nguồn duy nhất và fallback hình thẻ.
- Cloudflare Worker endpoint, Discord bearer-token verification, Supabase transaction RPC.
- Schema/seed cho các bảng yêu cầu; gacha, duplicate dust, history, currency debit và pity xử lý trong transaction.
- Asset checker, build/typecheck và tài liệu cấu hình.

## B. Chưa hoàn thành / cần cấu hình

- Chưa thể chạy end-to-end Discord/Supabase trong workspace vì không có credentials hay Discord Application URL; người dùng phải thực hiện các bước trong INSTALLATION.md.
- Frontend chưa hoàn thành OAuth code exchange/SDK session handoff: đó là phần cần cấu hình URL/secret Discord thực tế. Không có đăng nhập giả.
- Daily reward và mission hiện có schema/seed/UI; server endpoints còn cần mở rộng trước production.

## C–F. Files, assets, formats

Các asset mẫu là 6 SVG gốc (5 card, 1 banner), liệt kê chính xác tại ASSET_MANIFEST.md. Card cần 512×768; banner 1920×640. Các cấu hình data nằm `apps/web/src/data`.

## G–I. Thay asset/content

Giữ tên file hoặc sửa `src` tương ứng trong cards.json. Đổi `name` không cần sửa component. Thêm thẻ theo ASSET_GUIDE.md và sync record Supabase cùng ID.

## J–L. Chạy và kiểm tra

`npm install`, `npm run check:assets`, `npm run build`. Build hiện pass: web Vite build và api TypeScript typecheck. Chưa có test runtime kết nối vì chưa có Supabase/Discord credentials.

## M. Vấn đề tồn tại

`npm install` báo 15 vulnerabilities dependency transitively; cần audit riêng trước production, không chạy `npm audit fix --force` tự động.
