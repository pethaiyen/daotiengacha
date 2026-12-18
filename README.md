# Nexus Archive — Discord Card Collection

Monorepo cho Discord Activity sưu tầm thẻ và Gacha. Dữ liệu nội dung nằm trong `apps/web/src/data`; ảnh nằm trong `apps/web/public/assets`.

## Chạy local

```bash
npm install
npm run check:assets
npm run dev
```

Chạy API ở terminal khác: `npm run dev -w @game/api`. Sao chép `.env.example` thành biến môi trường thực tế cho Worker. Xem [INSTALLATION.md](INSTALLATION.md).

## Đưa lên GitHub Pages — không cần server

Phiên bản hiện tại là game offline/static: chỉ cần push repository lên GitHub, không cần deploy API, Supabase hay chạy lệnh trên máy người chơi.

1. Push branch `main` lên repository GitHub.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy-pages.yml` tự build và publish sau mỗi lần push.
4. Mở URL Pages GitHub hiển thị trong Actions/Settings → Pages, dạng `https://TEN-TAI-KHOAN.github.io/TEN-REPO/`.

Tiến trình được lưu trong LocalStorage của trình duyệt/Discord client của người chơi.
