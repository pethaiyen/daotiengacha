# Hướng dẫn thay asset

- Thẻ: thay file cùng tên tại `apps/web/public/assets/cards/`; giữ đường dẫn trong `cards.json`. Ảnh chuẩn 512×768, PNG/JPG/WebP/SVG.
- Đổi tên/mô tả/cấp độ: sửa trường tương ứng trong `apps/web/src/data/cards.json`; component tự đọc dữ liệu mới.
- Thêm thẻ: thêm ảnh, thêm một object ID không trùng vào `cards.json`, đồng thời thêm record cùng ID vào Supabase `cards` cho server Gacha.
- Banner: ảnh 1920×640 tại `public/assets/banners`, cấu hình tại `banners.json` và bảng `gacha_banners`.
- Avatar 512×512, icon/item 128×128, background 1920×1080, logo 1024×1024. Có fallback Aurora nếu ảnh card lỗi.
