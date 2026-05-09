# Nha Khoa Tâm An Nam Định

Website Next.js cho phòng khám Nha Khoa Tâm An Nam Định.

## Yêu Cầu

- Node.js 22+
- npm

## Chạy Local

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

## Kiểm Tra Trước Khi Deploy

```bash
npm run typecheck
npm run build
```

## Biến Môi Trường

Sao chép `.env.example` thành `.env.local` khi chạy local hoặc cấu hình trên nền tảng deploy:

```bash
NEXT_PUBLIC_BASE_URL=https://ten-mien-cua-ban.vn
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
ZALO_WEBHOOK_URL=https://your-zalo-oa-webhook-url
```

`NEXT_PUBLIC_BASE_URL` dùng cho metadata, sitemap, robots và JSON-LD. Nếu deploy trên Vercel mà chưa đặt biến này, hệ thống sẽ tự dùng `VERCEL_URL`.

## Deploy

Project đang dùng `output: "standalone"` trong `next.config.ts`.

- Vercel: import repository từ GitHub, đặt biến môi trường, deploy.
- VPS/Node server: chạy `npm run build`, sau đó start bằng `.next/standalone/server.js`.

## Ghi Chú

- Booking form gửi dữ liệu tới `/api/dat-lich`.
- Nếu có `ZALO_WEBHOOK_URL`, hệ thống sẽ gửi thông báo đặt lịch qua webhook.
- File đặt lịch fallback nằm trong `data/bookings/` và đã được ignore để không đưa dữ liệu khách hàng lên GitHub.
