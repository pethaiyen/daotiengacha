# Architecture

`apps/web`: React + Vite + TypeScript + CSS Modules. `apps/api`: Cloudflare Worker REST API. `supabase`: schema, transaction RPC và seed. Worker xác minh Discord token với Discord API trước khi gọi RPC; browser không gửi Discord ID đáng tin trực tiếp.

`perform_gacha_pull` lock số dư và ghi trừ gem, cấp thẻ/duplicate dust, lịch sử trong một transaction PostgreSQL.
