# UTH · Trang con Stitch V2

Bản Next.js này giữ trang chủ ở `/` và Cổng thông tin 3D ở `/hub`. Phần giao diện mới dùng chung khung `components/layout/Detail.jsx`, thanh điều hướng và chân trang trong `components/layout/HubChrome.jsx`, ảnh hoặc mô hình trong `components/layout/PortalHero.jsx`. CSS khung chính nằm trong `styles/detail.css`. Các tệp giao diện riêng đi cùng trang hoặc thành phần tương ứng.

## Chạy trên máy

Dùng Node.js 24 và npm. Trong thư mục chứa `package.json`, chạy lần lượt các lệnh sau.

```sh
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3146
```

Mở [Tuyển sinh](http://127.0.0.1:3146/tuyen-sinh). Để phát triển, dùng `npm run dev` khi máy chủ trên đã dừng. Phiên bản phát triển mặc định dùng cổng 3000.

## Các luồng nên xem

| Bắt đầu tại | Thử thao tác |
| --- | --- |
| `/tuyen-sinh` | Chọn hệ đào tạo, lọc theo ngành, mở chi tiết và sang trang học phí. |
| `/hoc-phi` | Đổi chương trình, nhập tín chỉ, thử kết hợp hai ngôn ngữ rồi đặt lại. |
| `/hoi-tuyen-sinh` | Soạn câu hỏi và kiểm tra bản nháp. Người dùng tự gửi trong ứng dụng email. |
| `/sinh-vien`, `/dich-vu`, `/huong-dan` | Tra thủ tục, chọn đối tượng, mở hướng dẫn đăng ký học phần. |
| `/dao-tao`, `/lich-su` | Đổi nhóm ngành hoặc chọn năm. |
| `/tin-tuc`, `/thong-bao` | Tìm tin không dấu, chuyển trang, chọn chủ đề và mở tài liệu gốc. |
| `/don-vi`, `/tim-kiem` | Lọc danh bạ, tìm kiếm từ khóa và xóa bộ lọc. |
| `/co-so-vat-chat` | Chọn cơ sở trên bản đồ, tạm dừng hoặc tiếp tục hành trình minh họa. |
| `/tra-cuu-van-bang` | Kiểm tra hướng dẫn và liên kết tới hệ thống xác minh của trường. |

## Phạm vi

Bản dựng có 27 trang con cấp đầu, 70 trang chương trình, 31 trang đơn vị và 32 trang tin hoặc thông báo. Ảnh, bài viết và dữ liệu tuyển sinh lấy từ bộ dữ liệu trong dự án. Đây là bản tham khảo. Dữ liệu không tự đồng bộ với hệ thống của trường. Đối chiếu học phí, điều kiện và thời hạn với thông báo chính thức trước khi phát hành. Mô hình dùng WebGL khi thiết bị hỗ trợ. Bản đồ nền và các hệ thống bên ngoài cần kết nối mạng.

Bản ZIP chỉ gồm nguồn website, tài sản cục bộ, cấu hình npm và tài liệu. Không kèm phiên đăng nhập, cấu hình dự án Vercel, thư viện đã cài hoặc thư mục build.
