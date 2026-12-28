# Cập nhật nội dung UTH

Trang dùng dữ liệu trong kho mã và tạo trang tĩnh khi build. Tin mới trên [website UTH](https://ut.edu.vn/) chưa tự đồng bộ vào đây. Đối chiếu ngày, số liệu, liên hệ và ảnh với công bố gốc trước khi sửa. Các đường dẫn tệp bên dưới tính từ thư mục gốc dự án.

## Thêm tin hoặc thông báo

Các tệp trong bảng nằm tại `features/news/data/`. Dùng **cùng một URL gốc** ở cả ba tệp, kể cả phần mã hóa như `%3A`.

| Tệp | Cách cập nhật |
| --- | --- |
| `archive.json` | Thêm cặp `[tiêu đề, URL gốc]` vào `news` hoặc `notices`. Chỉ thêm một lần. |
| `articles.json` | Dùng URL làm khóa. Ghi `category`, `lead`, `paragraphs` (mảng các đoạn văn), `date` theo `DD/MM/YYYY` và `source` nếu có nguồn bổ sung. Chưa xác minh được ngày thì bỏ trường này. |
| `news-images.json` | Với tin có ảnh, dùng URL làm khóa và ghi `src`, `alt`, `date`. Ngày ở đây phải khớp ngày đăng trong `articles.json`. |

`headlines.js` ghép kho lưu với các bài có sẵn trong `data/site.json` ở chỉ số 60–64 và 66–72. Khi sửa tiêu đề của các bài đó, sửa tại chỗ. `posts.js` ghép thông tin theo URL và sắp xếp kho tin theo ngày đăng. Riêng thông báo `29511` có tiêu đề đặt trong `headlines.js`.

- **Đường dẫn** — `articlePath` lấy số sau dấu gạch nối trước `.html`, ví dụ `…-29698.html` thành `/tin-tuc/29698`. Nếu không khớp, dùng tên tệp đến trước dấu chấm đầu tiên, ví dụ `261119_0001.pdf` thành `/tin-tuc/261119_0001`. Kiểm tra trùng mã giữa tin, thông báo và lịch riêng. Cả hai loại bài đều mở tại `/tin-tuc/[slug]`.
- **Ảnh** — Đặt ảnh tại `public/news/`, dùng URL bắt đầu bằng `/news/`. Mẫu chi tiết trong `features/news/NewsArticle.jsx` dành sẵn khung 960 × 640. Với ảnh rộng 960 px có chiều cao khác, thêm chiều cao vào `coverHeight`. Ghi nguồn trong [sổ ảnh tin](../NEWS.md). Khi thiếu ảnh xác thực, giữ phương án minh họa sẵn có.
- **Tin nổi bật và video** — `getNewsPage()` trong `posts.js` ưu tiên bài có ảnh mã `29628`. Để một tin xuất hiện trong UTH-TV, dùng đúng chuyên mục `UTH-TV`, có ảnh và đường dẫn video dạng `https://www.youtube.com/watch…` trong `source`.

## Thêm lịch sự kiện

Ghi mốc trong `features/news/data/events.js`, theo thứ tự thời gian tăng dần. Dùng `slug` của bài đích, `label`, `description` và `date` theo **YYYY-MM-DD**. `end` là ngày cuối nếu sự kiện kéo dài, `posterLabel` dùng cho nhãn trên ảnh minh họa. Ngày diễn ra khác ngày đăng tin. Một bài có thể có nhiều mốc, như mã `29696`.

Lịch dùng múi giờ Việt Nam và hiển thị tối đa ba mốc. Nếu hết sự kiện sắp tới, lịch hiện ba mốc gần nhất. Nếu hai mốc cùng ngày, đổi khóa React từ `date` sang một mã duy nhất ở cả `Programme.jsx` và `NewsArticle.jsx`. Lịch thi riêng trong `exam.js` được đăng ký tại `app/tin-tuc/[slug]/page.jsx`. Chỉ thêm mốc vào lịch khi đường dẫn chi tiết đã tồn tại.

## Tuyển sinh và học phí

Các bảng ngành nằm trong `features/admissions/data/`.

- **Đại học** — `majors.json` chứa `code`, `name`, `track`, `location`, `score` dạng số, `description` và `source`. Mỗi mã có URL riêng, ví dụ `UTHCCK01A` thành `/tuyen-sinh/uthcck01a`. Nguồn bảng điểm chung lấy từ dòng đầu. Kiểm tra cả các mã ngành minh họa trên trang Đào tạo trước khi đổi mã.
- **Sau đại học và quốc tế** — `programs.json` dùng hàng bảy trường `[hệ, bậc, tên, mô tả, nhóm, nhãn, nguồn]`. Hệ là `saudaihoc` hoặc `quocte`. Các slug trong `courses.js` ghép theo vị trí, nên giữ từng hàng và slug tương ứng khi thêm hay sắp xếp.
- **Đổi đợt tuyển sinh** — Kiểm tra đường dẫn thông báo trong `courses.js`, lời giới thiệu trong `courseCatalog.js`, năm ở giao diện và đơn giá trong `features/admissions/Tuition.jsx`. Đối chiếu [mã đại học](../MAJORS.md) và [chương trình khác](../TUYENSINH.md).

## Trang, danh bạ và liên hệ

**Giữ nguyên thứ tự `links` trong `data/site.json`.** Các nhóm đang dùng chỉ số bắt đầu từ 0. Chèn một hàng ở giữa có thể làm sai đồng thời danh bạ, liên kết, tin và thông báo.

| Nội dung | Nơi sửa và ràng buộc |
| --- | --- |
| Trang chuyên mục | Trong `features/topics/topics.json`, khóa là slug, ví dụ `dao-tao` tạo `/dao-tao`. Ghi `title`, `lead`, `sections` gồm `heading` và `text`, cùng `sources` là các cặp nhãn và URL. Kiểm tra `app/[slug]/page.jsx` và `features/topics/TopicContent.jsx` trước khi đổi thứ tự các mục hoặc nguồn có liên kết theo vị trí. |
| Menu và tìm kiếm | Kiểm tra mục tương ứng trong `config/navigation.js`, `components/navigation/portalLinks.js` và `features/search/searchIndex.js`. Tạo trang mới chưa đủ để trang xuất hiện trong tất cả menu. |
| Đơn vị | Chỉ số 26–56 của `links` là mã trên `/don-vi/[slug]`. Trong `features/departments/data/`, dùng mã đó làm khóa cho `unit-info.json` (`description`, `source` và các trường tùy chọn `url`, `email`, `phone`) và `unit-help.json` (`help`, `related`). `url` riêng của đơn vị được ưu tiên. Trước khi mở rộng danh bạ, rà soát khoảng chỉ số trong `units.js` và nhãn số lượng. |
| Liên hệ trường | Sửa `config/contacts.js` cho email, số hiển thị và đích gọi ở hai chân trang, phần tư vấn và biểu mẫu soạn thư. Kiểm tra cả hồ sơ từng đơn vị. Sửa `config/endpoints.js` cho cổng sinh viên, trang tuyển sinh và trang cài ứng dụng. |
| Cơ sở và bản đồ | `addresses` trong `data/site.js` ghép theo thứ tự với `features/campuses/campuses.js`. Tọa độ là `[kinh độ, vĩ độ]`. Kiểm tra thứ tự hành trình `stops` và đường đi `graphics/map/campusRoute.json` khi đổi điểm. |
| Dịch vụ và sinh viên | `features/services/data/catalog.json` dùng `[biểu tượng, tên, mô tả, mã nhóm cách nhau bằng dấu cách, đích]`. Đích dạng số trỏ tới chỉ số trong `servicePaths.js`, dạng chuỗi là đường dẫn. `serviceCards.js` chứa các tác vụ riêng cho sinh viên. `guides.js` chứa `id`, `label`, `title`, `keywords`, `body` và các cặp nhãn, URL trong `actions`. Giữ các mã neo đã chia sẻ. Xem [nguồn dịch vụ](../DICHVU.md). |

Nội dung các chương và mốc lịch sử nằm trong `features/homepage/storyContent.js`. Kiểm tra thêm các phần mở đầu và kết trong `features/homepage/Intro.jsx`. Trước khi thay tư liệu, xem [nguồn nội dung](../HUONGDAN-INTRO.md), [ảnh và phim](../PHOTOS.md), [logo](../LOGOS.md). Các banner trong `data/site.json` nằm ở `slides`, mỗi mục có `title` và `img`. Bảo toàn đường dẫn công khai của các tệp đang sử dụng.

## Kiểm tra trước khi bàn giao

1. Chạy `npm test`, `npm run build` và `npm run check:build` để kiểm tra dữ liệu, trang tĩnh và mã định tuyến.
2. Chạy `npm start`, mở danh sách và bài chi tiết, thử tìm kiếm có dấu và không dấu, kiểm tra ảnh, nguồn và các liên kết liên quan trên máy tính lẫn điện thoại.
3. Với thay đổi về tuyển sinh hoặc liên hệ, kiểm tra đúng kỳ áp dụng và đích của nút gọi, gửi thư, tra cứu. Chỉ phát hành khi được yêu cầu.
