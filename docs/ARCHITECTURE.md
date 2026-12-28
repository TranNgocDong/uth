# Kiến trúc website UTH

## Bắt đầu từ URL

Mở [danh mục trang](ROUTES.md), tìm đường dẫn rồi đọc tệp `page.jsx` tương ứng. Mỗi trang xác định metadata, chọn nội dung cần hiển thị và kết hợp các thành phần. Ví dụ khi cần đổi tiêu chí chọn bài nổi bật, mở `features/news/data/posts.js`. Khi cần đổi chuyển động của dải ảnh, mở `features/news/useFrontMotion.js`.

## Bản đồ mã nguồn

| Thư mục | Phạm vi |
| --- | --- |
| `app/` | App Router, layout gốc, CSS nạp đầu tiên và 16 điểm vào trang. Bốn mẫu động dùng `generateStaticParams` để tạo trước danh sách trang hợp lệ. |
| `features/homepage/` | Trang giới thiệu, nội dung và thứ tự cảnh, mốc lịch sử, bố cục máy tính và di động. |
| `features/portal/` | Cổng 3D, hiệu ứng bản vẽ chân trang, trạng thái và thao tác vuốt mô hình. |
| `features/news/` | Tin, thông báo, lịch, bài chi tiết, kho tin, phân trang và hiệu ứng của dải tin. |
| `features/admissions/` | Tra ngành, quy đổi dữ liệu chương trình, học phí, tư vấn và banner tuyển sinh. |
| `features/services/` | Danh mục dịch vụ sinh viên, hướng dẫn và bộ lọc. Trang sinh viên dùng lại dữ liệu tại đây. |
| `features/departments/` | Danh bạ 31 đơn vị, nhóm đơn vị và liên kết tổ chức đối tác. |
| `features/search/` | Tạo chỉ mục, phân nhóm, xếp hạng, tìm kiếm toàn trường và tìm nhanh. |
| `features/campuses/` | Nội dung cơ sở, tọa độ, thứ tự điểm dừng và bộ điều khiển bản đồ. |
| `features/topics/` | Mẫu chuyên mục dùng chung cho 17 trang, gồm đào tạo, khoa học, hợp tác và thông tin trường. Cấu hình phân biệt ảnh, liên kết liên quan và hành động theo slug. |
| `components/layout/` | Khung trang con, đầu và chân trang, tiêu đề theo ngữ cảnh, khung bài đọc. |
| `components/navigation/` | Menu trang chủ, menu cổng, liên kết và các hộp thoại dùng chung. |
| `components/ui/` | Thương hiệu, biểu tượng, chế độ màu, công cụ danh mục, bản vẽ và khung mô hình. |
| `animations/`, `hooks/` | Điều phối chuyển trang, cuộn và hook chuyển trạng thái dùng ở nhiều nơi. Hiệu ứng riêng nằm cạnh tính năng. |
| `graphics/scene/`, `graphics/map/` | Mã vẽ Three.js, hình học, nhãn, OpenLayers và dữ liệu đường đi. |
| `config/`, `data/`, `utils/` | Cấu hình liên hệ, đích dịch vụ và điều hướng. Dữ liệu liên kết, địa chỉ và banner dùng chung. Các hàm xử lý ngày và chuỗi thuần. |
| `styles/`, `public/` | Biến, kiểu dùng chung nhiều trang và tài nguyên công khai. URL ảnh không phụ thuộc vị trí component. |
| `tests/`, `docs/` | Kiểm thử nội dung và bản build, hướng dẫn bảo trì và báo cáo thay đổi. |

## Luồng hiển thị

```text
app/layout.jsx
├─ Curtain → trang hiện tại
│  ├─ /      → DesktopIntro và MobileIntro → StoryChapter, History, CampusTour
│  ├─ /hub   → Hub → usePortalScene và usePortalSwipe → cảnh Three.js
│  └─ trang con → Detail → khung điều hướng + nội dung + chân trang
├─ Overlays → QuickSearch và hộp thoại toàn trang
└─ Motion → điều phối cuộn, hiệu ứng và liên kết neo theo đường dẫn
```

- Layout và các tệp trang là Server Components. Dữ liệu tĩnh được đọc khi build. Các trang chi tiết xác định bản ghi từ tham số và gọi `notFound()` nếu cần. Xem [quy ước URL](ROUTES.md) trước khi sửa slug hoặc đổi thứ tự mảng.
- Các phần đọc DOM, nghe sự kiện hoặc lưu trạng thái dùng Client Components. Với giao diện có hiệu ứng, giữ HTML ban đầu đọc được trước khi JavaScript chạy. Xem [cách hủy hiệu ứng](ANIMATIONS.md) và [thứ tự CSS](DESIGN-SYSTEM.md).
- Trình duyệt chỉ nạp mô-đun cảnh và bản đồ khi thành phần tương ứng cần chúng. Hook của cổng hủy khung hình chờ, bỏ qua import trả về muộn và giải phóng cảnh khi rời trang. Không thêm import tĩnh Three.js vào layout.

## Từ dữ liệu đến giao diện

**Tin và thông báo.** `headlines.js` ghép liên kết chung, kho tiêu đề và ảnh. `posts.js` gắn nội dung bài theo URL. `getNewsPage()` tách tin nổi bật, danh sách, video và thông báo. `NewsShowcase`, `Programme` và `NewsArchive` nhận dữ liệu theo chức năng. Chi tiết dùng chung một tuyến cho tin, thông báo và lịch thi riêng.

**Tìm kiếm.** `searchIndex.js` ghép điều hướng, dịch vụ, đơn vị, ngành và tiêu đề. Máy chủ truyền các mục đã rút gọn vào `Overlays` và `Finder`. Trình duyệt chuẩn hóa từ khóa bằng `utils/text.js`. Trang toàn trường tạo bản ghi tra cứu khi danh sách thay đổi, xếp hạng tiêu đề rồi giữ kết quả tốt nhất cho từng URL. Tìm nhanh giữ các nhãn khác nhau có chung đích.

**Dữ liệu dùng chung.** `data/site.js` đọc `site.json`, áp dụng URL ưu tiên từ hồ sơ đơn vị và cung cấp địa chỉ. Một số mã vẫn dựa trên vị trí dòng. Không sắp xếp lại nguồn tại chỗ. Mọi thay đổi nội dung phải xét tác động đến menu, liên kết cũ, tìm kiếm và trang chi tiết.

**Nếu thay nguồn dữ liệu.** Giữ hợp đồng đầu ra như `{ title, slug, date, category }` của kho tin và `[label, url, keywords?]` của tìm kiếm. Thay từng phần đọc dữ liệu tại lớp tạo danh sách rồi truyền kết quả vào trang và component. Với mô-đun còn được Client Component nhập trực tiếp như bộ lọc ngành, tách phần đọc dữ liệu ra máy chủ trước khi kết nối nguồn riêng tư. Chuyển các hàm lọc thuần sang nhận danh sách qua tham số nếu cần. Không đưa thông tin truy cập vào gói trình duyệt.

Chi tiết về dữ liệu đang dùng nằm ở [hướng dẫn nội dung](CONTENT.md). Thông số kiểm thử và tác động đến kích thước trang nằm ở [báo cáo](REFACTOR-REPORT.md).
