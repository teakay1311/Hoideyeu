<p align="center">
  <img src="docs/images/logo.png" width="96" height="96" alt="Logo trái tim của Hỏi Để Yêu">
</p>

# Hỏi Để Yêu

Hỏi Để Yêu giúp các cặp đôi mở đầu cuộc trò chuyện bằng câu hỏi theo từng giai đoạn tình yêu, lưu câu hỏi yêu thích, dùng lịch chung và đếm ngày bên nhau.

**[Mở bản web](https://hoideyeu.teakay1311.workers.dev)** · **[Tải bản cài macOS mới nhất](https://github.com/teakay1311/Hoideyeu/releases/latest)**

## Cài trên Mac

1. Tải tệp `.dmg` trên máy Mac Apple Silicon chạy macOS 13 trở lên.
2. Mở tệp và kéo **Hỏi Để Yêu** vào **Applications**.

Bản phát hành được ký ad-hoc và chưa được Apple công chứng. Nếu macOS chặn lần mở đầu tiên, xem [hướng dẫn mở ứng dụng của Apple](https://support.apple.com/102445).

## Giao diện

![Trang chủ với các giai đoạn tình yêu và bộ câu hỏi](docs/images/trang-chu.png)

![Màn hình trò chuyện với câu hỏi và nút lưu yêu thích](docs/images/cau-hoi.png)

## Chạy từ mã nguồn

```bash
npm ci
npm run dev
```

Trên Mac Apple Silicon, chạy `npm run build:mac` để tạo DMG trong thư mục `release/`.

Chế độ khách dùng được khi chưa cấu hình xác thực. Web và API của bản mới chạy trên Cloudflare Workers. Dữ liệu ứng dụng nằm trong Neon PostgreSQL. Firebase Authentication xử lý tài khoản và email.

Dùng `.dev.vars.example` để chuẩn bị cấu hình Worker thử. Khi build DMG, đặt `VITE_API_ORIGIN` tới đúng địa chỉ Worker. Chạy `npm run db:schema` để tạo lược đồ PostgreSQL đích. Repo giữ các tệp SQL Supabase để tái sử dụng quy tắc lịch và đồng bộ trong lược đồ mới.

## Giấy phép

[Apache License 2.0](LICENSE).
