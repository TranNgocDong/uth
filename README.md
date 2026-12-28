# UTH · Trang giới thiệu và cổng thông tin

Bản thiết kế [website UTH](https://uth-chi.vercel.app/) gồm trang giới thiệu tại `/`, cổng mô hình 3D tại `/hub` và các trang nghiệp vụ độc lập. [Website chính thức của trường](https://ut.edu.vn/) là nguồn đối chiếu. Tin và thông báo được lưu trong kho mã. Chức năng đăng nhập và xác minh văn bằng dẫn tới hệ thống của trường. Tư vấn tuyển sinh tạo thư nháp để người dùng tự gửi.

Dự án dùng Next.js App Router, React, JavaScript, Tailwind CSS và CSS. GSAP, ScrollTrigger, SplitText và Lenis điều phối hiệu ứng. Three.js vẽ mô hình, OpenLayers vẽ bản đồ. Các phiên bản đã khóa nằm trong `package-lock.json`.

## Chạy cục bộ

Dùng Node.js 24.24 hoặc bản 24 tương thích có `node:module.registerHooks`, kèm npm. Từ thư mục chứa `package.json`, trên bản sao mới chạy

```sh
npm ci
npm run dev
```

Mở [trang chủ](http://localhost:3000/), [cổng thông tin](http://localhost:3000/hub) hoặc [tin tức](http://localhost:3000/tin-tuc). Dữ liệu nội bộ không cần máy chủ API. Các dịch vụ ngoài, video và lớp nền bản đồ cần kết nối mạng.

## Kiểm tra bản tối ưu

Dừng máy chủ phát triển trước khi chạy các lệnh sau trong cùng thư mục.

```sh
npm test
npm run build
npm run check:build
npm start -- -H 127.0.0.1 -p 3150
```

Mở [bản tối ưu cục bộ](http://127.0.0.1:3150/). Để kiểm tra mã HTTP của mọi trang và tài nguyên dẫn trực tiếp trong HTML, mở thêm cửa sổ PowerShell và chạy

```powershell
$env:CHECK_LOCAL_PORT = '3150'
npm run check:build
```

Khi npm không có trong PATH nhưng đã có `node_modules`, có thể dùng `node --test tests/*.test.mjs`, `node node_modules/next/dist/bin/next build --webpack`, `node tests/check-build.mjs` và `node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3150`. Dự án chưa có cấu hình lint riêng.

## Tìm đúng nơi cần sửa

| Nhu cầu | Tài liệu |
| --- | --- |
| Tìm trang và tệp chịu trách nhiệm | [Danh sách đường dẫn](docs/ROUTES.md) |
| Hiểu luồng dữ liệu, phần máy chủ và trình duyệt | [Kiến trúc](docs/ARCHITECTURE.md) |
| Sửa nội dung, ảnh, ngành, tin, sự kiện và danh bạ | [Quản lý nội dung](docs/CONTENT.md) |
| Thay đổi màu sắc, chữ và bố cục | [Hệ thống thiết kế](docs/DESIGN-SYSTEM.md) |
| Chỉnh cuộn, chuyển trang, bản đồ, mô hình | [Chuyển động](docs/ANIMATIONS.md) |
| Tra đường dẫn tệp cũ, kết quả và giới hạn kiểm tra | [Báo cáo tái cấu trúc](docs/REFACTOR-REPORT.md) |
| Bàn giao công việc cho AI | [Quy ước dự án](AGENTS.md) |

## Phát hành lên Vercel

Chỉ thực hiện khi chủ dự án yêu cầu phát hành. Kiểm tra thay đổi và xác nhận đúng [kho mã uth](https://github.com/TranNgocDong/uth) cùng dự án Vercel đang sở hữu `uth-chi.vercel.app`. Giữ nguyên thư mục gốc của dự án, cấu hình Next.js, lệnh build `npm run build` và phiên bản Node đã cấu hình. Không đưa tệp môi trường hoặc thông tin đăng nhập vào Git.

Nếu dùng tích hợp Git, kiểm tra nhánh production và cơ chế tự động triển khai trước khi đẩy mã. Kiểm thử bản xem trước, nhất là `/`, `/hub`, một trang tin, một ngành và bản đồ. Khi được phép cập nhật production, phát hành đúng phiên bản đã kiểm tra, xác nhận lại tên miền và giữ bản phát hành trước để có thể khôi phục. Trang minh họa đang đặt `noindex, nofollow`.

## Tư liệu

Mẫu [Stitch](https://stitch.google.com/projects/4434295099933453283) và video UTH-Tour định hướng trang giới thiệu. Phần lịch sử tham khảo [Community Reference Library](https://crl-2026.webflow.io/library) và [CarterOgunsola](https://www.osmo.supply/showcase/carterogunsola). Các ghi chú [trang con](TRANG-CON-V2.md) và [nguồn ảnh](PHOTOS.md) lưu bối cảnh thiết kế. [UTH-FE](https://lytrungtruc04.github.io/UTH-FE/index.html) là nguồn tham khảo bổ sung. Đối chiếu [thông báo tuyển sinh](https://ut.edu.vn/thong-bao-moi/thong-tin-tuyen-sinh-nam-2026-29511.html) khi cập nhật học phí và kỳ áp dụng.
