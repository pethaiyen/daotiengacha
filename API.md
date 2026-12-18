# API

`GET /health` → `{ok:true}`.

`POST /v1/gacha/pull` cần `Authorization: Bearer <Discord access token>`, body `{ "bannerId":"starlit-arrival", "count":1|10 }`. Kết quả do server tạo; trả về `results`, `balance`, `dust`.
