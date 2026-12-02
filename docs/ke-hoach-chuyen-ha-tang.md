# Chuyển hạ tầng Hỏi Để Yêu

Kế hoạch đã duyệt giữ tài khoản và dữ liệu, chuyển web sang địa chỉ miễn phí Cloudflare, ưu tiên giữ mật khẩu và dừng ghi tối đa 30 phút. Theo xác nhận ngày 02/12/2026, bỏ bước triển khai trang xuất dữ liệu và thời hạn giữ web cũ 14 ngày. [Brief đã duyệt](https://chatgpt.com/space/page_8b3e1c26bce0819197643a4103b241d8)

- Web, API và tín hiệu cập nhật lịch chạy trên Cloudflare Workers Free. Web production dự kiến ở `https://hoideyeu.teakay1311.workers.dev`.
- Neon Free giữ dữ liệu PostgreSQL. Firebase Authentication Spark quản lý tài khoản, gửi xác nhận và đặt lại mật khẩu bằng địa chỉ mặc định.
- Worker và dữ liệu staging dùng riêng. Chỉ sử dụng dữ liệu giả lập cho kiểm thử từ xa. Bản sao dữ liệu thật được khôi phục trong PostgreSQL cục bộ trong bộ nhớ để đối chiếu.

Ngày 02/12/2026, Neon production `hoideyeu-production` nhận 34 dòng của sáu bảng ứng dụng. Firebase Spark production `hoideyeu-1311` nhận hai tài khoản đã xác minh. Sau khi nhập, số dòng và ID tài khoản khớp với bản sao nguồn. Worker `hoideyeu` dùng tài khoản đăng nhập Neon riêng, chỉ được chuyển sang role `hoideyeu_api` trong giao dịch.

## Hệ nguồn đã kiểm tra

Supabase Dashboard xác nhận đúng project `Hoideyeu` (`brjycqwcbjijrjhskarl`) và đang tạm dừng. Bản tải có tên `db_cluster-16-09-2026@03-07-11.backup.gz`, PostgreSQL 17.6. Có hai tài khoản email đã xác minh với mật khẩu băm bcrypt `$2a$` cost 10, không có MFA. Tệp Storage rỗng.

| Bảng | Số dòng khôi phục thử |
| --- | ---: |
| `user_app_data` | 2 |
| `user_app_mutations` | 16 |
| `calendar_spaces` | 2 |
| `calendar_members` | 3 |
| `calendar_invites` | 1 |
| `calendar_events` | 10 |

Bản tải gốc có quyền `0600`. Bản mã hóa được lưu trong thư mục `.migration/` đã loại khỏi Git. Tệp JSON cùng tên chứa SHA-256, cấu trúc tệp và tên mục Keychain giữ khóa. Kiểm tra giải mã và đối chiếu đã đạt. Chủ ứng dụng xác nhận dùng bản tải này và giữ dự án Supabase tạm dừng.

## Chạy thử

Staging dùng Worker `hoideyeu-staging.teakay1311.workers.dev`, Neon `hoideyeu-staging` và Firebase `hoideyeu-staging-1311` ở gói Spark. Ba tài khoản giả lập đã đi qua Firebase, Worker và Neon. Tài khoản mô phỏng dữ liệu cũ giữ nguyên ID và đăng nhập bằng mật khẩu đã nhập với bcrypt `$2a$` cost 10. Đồng bộ chống ghi trùng, cách ly hồ sơ, quyền lịch và cập nhật trực tiếp đều đạt. Các liên kết xác minh email và đặt lại mật khẩu đã chạy thành công trên tài khoản giả lập. Kiểm tra thư đến hộp thư thực vẫn đang chờ.

1. Chạy `npm run lint`, `node --import tsx --test src/utils/*.test.ts` và `node --import tsx scripts/check-staging-db.ts`. Bài tích hợp thử cách ly theo người dùng, nhận lời mời, quyền lịch, ngày lặp, xóa mềm và đồng bộ chống ghi trùng.
2. Chạy `node scripts/check-source-backup.mjs <tệp.backup.gz>` để kiểm bản sao cục bộ. Lệnh chỉ khôi phục các bảng cần dùng vào PostgreSQL trong bộ nhớ và in tổng hợp. Không chạy trực tiếp SQL trong bản tải từ Supabase.
3. Chạy `npm run build` và `wrangler deploy --env staging` khi cập nhật staging. Kiểm `/api/health`, `/api/config` và `/rescue`. Staging ban đầu có `APP_ACTIVE=false`. Chỉ bật cho staging sau khi khai báo đúng ba biến trong `.dev.vars.example`. Dùng một Firebase Spark riêng, bật Email/Password, đăng ký đúng tên miền staging và kiểm thư thật với hộp thư thử.
4. Dùng role đăng nhập Neon riêng với quyền giới hạn vào `hoideyeu_api`, không dùng URL quản trị làm secret `DATABASE_URL` của Worker. Cấp và xác minh quyền role trong đúng dự án staging. Kiểm hai người dùng staging và một tài khoản bên ngoài, cả trên trình duyệt và DMG. Đo quota và tốc độ nhận thư trước khi đặt lịch.
5. Build DMG bằng `VITE_API_ORIGIN=<địa-chỉ-Worker> npm run build:mac`. Thử nâng cấp tại chỗ từ v0.1.0 trên hồ sơ sao chép. Kiểm dữ liệu khách, hàng đợi, lưu phiên an toàn, đổi mật khẩu, đăng xuất và đặt lại qua trình duyệt.

## Chuẩn bị nhập dữ liệu thật

Chỉ sau khi xác nhận các đích production và thử nhập thành công, dùng `node scripts/check-source-backup.mjs <tệp.backup.gz> .migration` để tạo `firebase-users.json` và `neon-data.sql` cục bộ với quyền `0600`. Kiểm phiên Firebase CLI, giữ nguyên UID nguồn, thử nhập bcrypt trên tài khoản thử và dùng `firebase auth:import <tệp> --hash-algo=BCRYPT --project <Firebase production đã xác nhận>` trong cửa sổ chuyển. Dùng lệnh kiểm tổng hợp sau nhập thay cho in dữ liệu tài khoản. Nếu phải làm lại, đối chiếu tài khoản đã nhập trước khi chạy lại đợt nhập để tránh ghi đè thông tin đăng nhập mới. [Nhập tài khoản Firebase](https://firebase.google.com/docs/auth/admin/import-users)

Khởi tạo lược đồ bằng `node scripts/schema.mjs` trên Neon mới. Nạp tệp `neon-data.sql` bằng `psql` với kết nối quản trị đến đúng cơ sở dữ liệu đã kiểm. Số dòng phải khớp, các liên kết giữ nguyên, và bản ghi xóa mềm vẫn được giữ. Nhập thành công từng hệ vẫn chưa phải điều kiện mở ghi. Chạy kiểm thử ứng dụng và phương án quay lui, sau đó xử lý tệp trung gian theo chính sách đã duyệt.

## Ngày chuyển

1. Xác định đúng mốc cuối và khóa ghi ở hệ nguồn. Nếu nguồn vẫn tạm dừng, giữ nguyên trạng thái. Nếu đã hoạt động lại thì kiểm soát cả ghi nghiệp vụ và thay đổi tài khoản trước khi xuất bản cuối. Giữ hệ mới đóng ghi trong lúc nhập và đối chiếu.
2. Dừng tối đa 30 phút. Đặt hạn quyết định sớm hơn 30 phút bằng đúng khoảng thời gian đã đo để mở lại nguồn. Nếu chưa ghi vào đích và nghiệm thu không đạt, giữ đích đóng và quay về nguồn đã được xác minh. Nếu đích đã ghi, giữ nguồn cũ đóng. Quay về bản ứng dụng tương thích Neon/Firebase hoặc khóa ghi để khôi phục và đối soát.
3. Sau khi nghiệm thu, dùng bản web mới và phát hành DMG trỏ đúng production. Giữ bản sao Neon và Firebase mã hóa, tải thử và diễn tập khôi phục trước khi đóng hẳn hệ cũ. Bản Firebase Auth export có thể thiếu hash của tài khoản bcrypt chưa đăng nhập lần đầu. Giữ bản sao nguồn mã hóa cho nhóm này. [Firebase Auth export](https://firebase.google.com/docs/cli/auth#authexport)
