# UTH · Two Experiences

Giao diện Next.js App Router và Tailwind CSS dựa trên màn hình [UTH – Two Experiences trong Stitch](https://stitch.google.com/projects/4434295099933453283). Bản máy tính có chín chủ đề. Bản điện thoại gộp các chủ đề theo mẫu di động. Cả hai dùng menu đặt trên ảnh và dẫn đến trang UTH Hub riêng.

## Chạy cục bộ

Dùng Node.js 24 và cài các phiên bản trong package-lock.json.

```sh
npm ci
npm run dev
```

Mở [localhost](http://localhost:3000). Để kiểm tra bản tối ưu, dừng máy chủ phát triển rồi chạy `npm run build` và `npm start`.

## Giao diện và chuyển động

- `app/ui/Intro.jsx` chứa hai mẫu giới thiệu. `app/ui/Hub.jsx`, `HubChrome.jsx`, `Services.jsx`, `Feeds.jsx` và `Overview.jsx` tạo cổng thông tin. Các biến thiết kế và kiểu dùng chung nằm trong `app/tokens.css` và `app/globals.css`. `app/editorial.css` đặt cỡ chữ, khoảng cách và bố cục riêng cho Hub cùng các trang con.
- `app/ui/chapters.js` và `app/story.css` đặt các chủ đề vào một khung ảnh toàn màn hình. Vị trí cuộn điều khiển chuyển động ảnh. Mỗi lần đổi chủ đề, GSAP hoàn tất chuyển cảnh để chữ không bị chồng khi dừng cuộn. Các mục trong menu và liên kết chia sẻ cùng dùng vị trí cuộn tương ứng. Khi bật giảm chuyển động, màn hình quá thấp hoặc thiết bị tắt JavaScript, các mục được trình bày theo thứ tự đọc.
- `app/ui/Motion.jsx` điều phối GSAP, ScrollTrigger, liên kết theo mục và các liên kết cũ. `app/ui/Curtain.jsx` giữ hiệu ứng mở tròn khi chuyển giữa hai trang. Thời gian chuyển cảnh tham khảo UTH-Tour.mp4. Chế độ giảm chuyển động của hệ điều hành tắt các hiệu ứng này.
- Trang giới thiệu nằm ở `/`, còn trang dịch vụ nằm ở `/hub`. Dùng `/#topic-05` để mở một chủ đề. Liên kết cũ `/#uth-hub` sẽ chuyển đến `/hub`. Các trang chi tiết gồm `/tuyen-sinh`, `/don-vi`, `/tin-tuc` và `/dich-vu`.
- Trên UTH Hub, `app/ui/hubMotion.js` dùng ScrollTrigger và SplitText để mở tiêu đề và ảnh khi cuộn. `app/ui/useServices.js` dùng Flip để chuyển các ô dịch vụ giữa các bộ lọc. Người dùng có thể vuốt ngang trên bản tin bằng điện thoại hoặc bấm mũi tên chuyển trang. Chế độ giảm chuyển động giữ nguyên các thao tác này và tắt hiệu ứng.

- Phần [lịch sử hình thành](https://uth1.vercel.app/#topic-03) dùng `app/ui/History.jsx` và `app/ui/historyWheel.js`. Mỗi mốc có một vị trí cuộn riêng, hỗ trợ kéo ảnh, vuốt và chọn năm bằng bàn phím. Bản tĩnh hiển thị theo thứ tự thời gian. Khi sửa các mốc, đối chiếu thêm bài chi tiết trong `app/topics.json` và [ghi chú ảnh](PHOTOS.md).
- Bố cục ảnh xoay tham khảo [Creative Reference Library](https://crl-2026.webflow.io/library) và [CarterOgunsola trên Osmo](https://www.osmo.supply/showcase/carterogunsola). Mã điều khiển vòng ảnh viết riêng cho trang UTH.

## Nội dung

- [Logo và biểu trưng](LOGOS.md) lấy từ Cổng sinh viên UTH. [Ảnh và phim giới thiệu](PHOTOS.md) có ghi chú về nguồn và các giới hạn xác minh. Phim trên YouTube chỉ tải sau khi bấm xem.
- [Nguồn ảnh bản tin](NEWS.md) và `app/news-images.json` lưu ngày, ảnh và mô tả theo từng liên kết. Bài kỷ niệm Ngày Nhà giáo Việt Nam dùng dòng chữ 20.11 vì chưa có ảnh đã xác minh.
- `app/data.json`, `app/content.js`, `app/records.js` và `app/archive.json` chứa bản lưu tin, danh bạ, banner và liên kết của [trường](https://ut.edu.vn/). Tin tức chưa tự đồng bộ. Đăng nhập và tra cứu văn bằng mở cổng của trường. Biểu mẫu tư vấn tạo bản nháp email để người dùng tự gửi.

- [Nội dung giới thiệu](HUONGDAN-INTRO.md), [64 mã xét tuyển đại học](MAJORS.md), [một số chương trình sau đại học và liên kết quốc tế](TUYENSINH.md) và [hướng dẫn sinh viên](DICHVU.md) có nguồn đối chiếu riêng. Mã tuyển sinh và thông tin liên hệ cần được rà soát theo từng đợt công bố của trường.

## Nội dung tại UTH Hub

- `app/topics.json` chứa nội dung cùng nguồn cho 17 chuyên mục. `app/unit-info.json` và `app/unit-help.json` cung cấp thông tin liên hệ, gợi ý chuẩn bị và lối đi tiếp theo cho 31 đơn vị. Mục tra cứu theo năm mở tài liệu của trường khi cần đối chiếu hồ sơ gốc.
- `app/articles.json` lưu bài biên soạn theo URL gốc của 17 tin và 15 thông báo. Khi thêm bài, cập nhật tiêu đề, URL trong `app/archive.json`, nội dung và nguồn trong `app/articles.json`, ảnh và ngày trong `app/news-images.json`. Mỗi URL phải có mã bài hoặc tên tài liệu riêng.
- [UTH-FE](https://lytrungtruc04.github.io/UTH-FE/index.html) là nguồn tham khảo cho bộ lọc tuyển sinh, chi phí và thông tin phụ huynh. [Thông báo tuyển sinh UTH](https://ut.edu.vn/thong-bao-moi/thong-tin-tuyen-sinh-nam-2026-29511.html) là căn cứ tính học phí theo tín chỉ cho khóa 2026. Khi đổi khóa, cần cập nhật cả bài học phí và đơn giá trong `app/ui/Tuition.jsx`.
- Bộ lọc mặc định hiển thị 9 dịch vụ trên Hub. Các nhóm khác có 6 lựa chọn theo nhu cầu, khai báo tại `app/ui/catalog.json`. Liên kết đến thông tin trong Hub và liên kết ra cổng nghiệp vụ được phân biệt bằng hướng mũi tên.

Bản minh họa tại [uth1.vercel.app](https://uth1.vercel.app/) tắt lập chỉ mục tìm kiếm.
