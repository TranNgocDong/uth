# Trang chủ UTH

Bản thiết kế độc lập với WordPress, sử dụng Next.js App Router và Tailwind CSS. Cài Node.js 24 và chạy trong thư mục dự án.

```sh
npm ci
npm run dev
```

Mở http://localhost:3000 để xem. Dùng npm run build và npm start để kiểm tra bản production. Với Vercel, dùng npx vercel từ thư mục này và chọn dự án mới để tạo bản preview. Không cần biến môi trường.

## Cập nhật nội dung

- app/data.json chứa 7 banner và danh sách liên kết lấy từ https://ut.edu.vn/. Duy trì thứ tự liên kết vì menu và các nhóm dùng vị trí trong danh sách.
- app/content.js chứa menu, tiện ích, đơn vị và địa chỉ.
- app/page.jsx chứa các thành phần giao diện, ngày đăng và tóm tắt tin nổi bật. app/archive.json bổ sung danh sách tin và thông báo từ UTH theo dạng [tiêu đề, URL]. Một số tiêu đề đã được rút gọn. Dữ liệu dùng thử là bản tĩnh, không tự đồng bộ. Khi thêm bài vào đúng nhóm, số trang và kết quả tìm kiếm sẽ tự cập nhật.
- public chứa logo và biểu tượng lấy từ https://tuyensinh.ut.edu.vn/, bảy banner và ảnh tin từ UTH và mã QR dẫn tới https://lic.ut.edu.vn/app/index.html.
- Bản demo tắt lập chỉ mục. Trước khi dùng chính thức, xác nhận logo, quyền sử dụng hình ảnh và nội dung với nhà trường.


