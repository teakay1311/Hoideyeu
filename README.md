<p align="center">
  <img src="docs/images/logo.png" width="96" height="96" alt="Logo trái tim của Hỏi Để Yêu">
</p>

# Hỏi Để Yêu

Hỏi Để Yêu giúp các cặp đôi mở đầu cuộc trò chuyện bằng câu hỏi theo từng giai đoạn tình yêu, lưu câu hỏi yêu thích, dùng lịch chung và đếm ngày bên nhau.

**[Tải bản cài macOS mới nhất](https://github.com/teakay1311/Hoideyeu/releases/latest)**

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

Chế độ khách dùng được khi chưa cấu hình Supabase. Để bật tài khoản và đồng bộ, điền URL dự án và khóa công khai trong `.env.local` theo `.env.example`, rồi chạy các tệp SQL trong `supabase/`. Để mở liên kết xác nhận email và đặt lại mật khẩu trên Mac, thêm `hoideyeu://app/?email_confirmed=1` và `hoideyeu://app/?reset_password=1` vào danh sách URL chuyển hướng trong Supabase Auth.

## Giấy phép

[Apache License 2.0](LICENSE).
