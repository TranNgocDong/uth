# Hướng dẫn tiếp quản UTH

## Điểm bắt đầu

Đọc [README](README.md), tra [đường dẫn](docs/ROUTES.md) và [kiến trúc](docs/ARCHITECTURE.md) theo phạm vi yêu cầu. Kiểm tra `git status --short --branch` và `git rev-parse --show-toplevel`. Có thể tồn tại nhiều thư mục làm việc của cùng kho. Chỉ sửa đúng thư mục người dùng chọn. Giữ thay đổi chưa lưu, tài sản trong `public/` và dữ liệu do người dùng thêm. Không dọn tệp theo tên hoặc độ cũ.

## Quy ước

- Dùng JavaScript và JSX, component PascalCase, hàm camelCase, hook bắt đầu bằng `use`, hằng cấu hình mới UPPER_SNAKE_CASE. Dùng tiếng Anh cho định danh, tiếng Việt cho tài liệu và nội dung hướng dẫn. Dùng `@/` giữa các thư mục và đường dẫn tương đối cho tệp cùng mô-đun.
- Đặt metadata, tham số tĩnh và bố cục trang trong `app/`. Đặt dữ liệu và xử lý riêng của từng nghiệp vụ trong `features/`. Chuyển sang `components/` khi có nhiều nơi sử dụng. Tách phần cần tương tác bằng `"use client"` ở phạm vi nhỏ nhất.
- Xem [nội dung](docs/CONTENT.md) trước khi cập nhật dữ liệu. Giữ các ID, chỉ số đường dẫn, URL ảnh, liên kết neo, thông tin nguồn và ngày. Không tự tạo kết quả xác minh, gửi thư, thu thập thông tin đăng nhập hay thay hệ thống chính thức.
- Bảo toàn trải nghiệm trang giới thiệu và cổng thông tin. Xem [hệ thống thiết kế](docs/DESIGN-SYSTEM.md) trước khi thay thứ tự CSS và [chuyển động](docs/ANIMATIONS.md) trước khi đổi cấu trúc DOM. Giữ các selector, ID, `data-*`, lựa chọn màu, thứ tự lấy tiêu điểm và chế độ giảm chuyển động.
- Đảm bảo thu hồi listener, observer, khung hình, bộ hẹn giờ, ngữ cảnh GSAP, bản đồ và tài nguyên Three.js khi rời trang hoặc khởi tạo lỗi. Duy trì một nguồn thời gian cho Lenis. Không nạp thư viện 3D trên mọi trang.
- Tránh nâng cấp gói, chuyển ngôn ngữ hoặc thêm hệ thống quản trị ngoài phạm vi. Tuyệt đối không ghi khóa, mật khẩu hay nội dung tệp môi trường vào tài liệu, nhật ký hoặc kho mã.

## Trước khi bàn giao

1. Chạy `npm test`, `npm run build`, `npm run check:build`, `git diff --check`. Kiểm tra cả tệp chưa được Git theo dõi. Nếu có bản đối chiếu cùng dữ liệu, làm theo [báo cáo](docs/REFACTOR-REPORT.md).
2. Khởi động máy chủ local. Kiểm tra đường dẫn, ảnh, console, hydration, bàn phím, Escape, Back, màu sáng và tối. Với thay đổi CSS hoặc chuyển động, so sánh máy tính và điện thoại. Kiểm tra đủ kích thước được yêu cầu. Tập trung vào chức năng vừa sửa và đường đi từ trang chủ qua cổng.
3. Cập nhật tài liệu liên quan. Báo rõ kiểm thử đã chạy, kết quả, rủi ro và nội dung chưa kiểm chứng.
4. **Không tự commit, push, tạo bản triển khai hoặc cập nhật production** khi người dùng chưa yêu cầu thao tác tương ứng. Đích của dự án này là `uth-chi.vercel.app`. Tránh tác động các dự án Vercel khác.
