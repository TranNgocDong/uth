# Chuyển động và đồ họa UTH

## Luồng hoạt động

`app/layout.jsx` giữ `animations/Curtain.jsx` và `animations/Motion.jsx` khi đổi trang. Curtain che màn hình trong lúc điều hướng. Motion theo dõi đường dẫn, quản lý cuộn và gắn hiệu ứng lên phần tử của trang vừa mở. Giữ nguyên các thuộc tính `data-*`, ID và lớp CSS mà hai tệp dùng để tìm phần tử.

- Trên màn hình rộng từ 1024 px, có chuột chính xác, hỗ trợ rê chuột và cho phép chuyển động, **Lenis** nhận thời gian từ `gsap.ticker` với `autoRaf: false`, `lerp: 0.12`. Lenis báo cuộn cho `ScrollTrigger.update`. Không chạy thêm một vòng `requestAnimationFrame` cho Lenis.
- Khi đổi đường dẫn, `useGSAP` hoàn tác ngữ cảnh cũ. Trước khi dựng lại, mã dọn sự kiện, hủy khung hình chờ khôi phục liên kết, gỡ hàm khỏi ticker và hủy Lenis. Không gọi `ScrollTrigger.killAll()` vì mỗi tính năng quản lý phần riêng của nó.
- Khi bật giảm chuyển động, nội dung phải đọc được theo thứ tự tự nhiên. Kiểm tra cả trường hợp bật tùy chọn này trong lúc đang xem trang.

## Tra cứu hiệu ứng

| Vị trí | Tệp và thông số cần kiểm tra |
| --- | --- |
| Trang chủ | `features/homepage/Intro.jsx` giữ thứ tự các cảnh máy tính và điện thoại. `storyContent.js` lưu nội dung từng cảnh và các mốc lịch sử. Trong `StoryChapter.jsx`, `.story-photo` và `.story-copy` cùng cấp để chuyển động độc lập. `StoryTitle.jsx` và `story.css` điều khiển chữ theo từ, giữ nguyên khoảng trắng không ngắt trong tên riêng và cụm từ. |
| Chuyển cảnh khi cuộn | `features/homepage/chapters.js` quy đổi mỗi bước thành 82 svh. Khi qua ngưỡng 0,53 bước, khung cũ ẩn chữ trong 0,16 giây, ảnh chuyển trong 0,64 giây. Hàm `position` tính vị trí cho liên kết neo. Màn hình thấp dùng bố cục đọc liên tục theo điều kiện trong Motion. |
| Lịch sử | `features/homepage/historyWheel.js` và `history.css`. Mỗi năm tương ứng một bước cuộn. Kéo ảnh, chọn mốc và dùng phím mũi tên đều đi qua cùng hàm chuyển mốc. Vòng ảnh đổi vị trí trong 0,82 giây. Hàm `destroy` hủy thao tác kéo và khôi phục kiểu hiển thị tĩnh. |
| Trang chủ sang cổng và nút Xem lại | `animations/BlueprintReveal.jsx` điều phối bản vẽ bằng Web Animations API. `drawBlueprint.js` đo chiều dài nét SVG và tạo hiệu ứng vẽ. Khởi hành sau 1.230 ms, sau đó căn khớp hình với khung `.gate-model` khi trang đã sẵn sàng. Khi đổi góc máy phải đối chiếu cả hai tệp BlueprintReveal và `graphics/scene/scene.js`. |
| Điều hướng từ cổng | `animations/Curtain.jsx` nhận liên kết có `data-portal-page` hoặc `data-back-experience`. GSAP tạm dừng khi màn che đã phủ nội dung, tiếp tục khi đường dẫn đích được gắn. Trường hợp Back hủy màn che qua `popstate`. |
| Tiêu đề, ảnh và thẻ trang con | `animations/hubMotion.js` dùng SplitText, ScrollTrigger và vùng tô tròn theo vị trí con trỏ. Khi lọc thay đổi chiều cao, ResizeObserver chờ 100 ms rồi tính lại điểm kích hoạt. Phải hoàn tác SplitText trước khi dùng lại tiêu đề. |
| Dải tin chéo | `features/news/useFrontMotion.js`, `NewsShowcase.jsx` và `front.css`. Từ 1000 × 630 px và cho phép chuyển động, khung bám bằng CSS, GSAP dịch dải theo hai độ lệch thực của nhóm tin với `scrub: 0.32`. Khi không đủ diện tích, dải nằm trong luồng đọc. Đối chiếu ngưỡng 660 và 1000 px giữa CSS và hook. `Programme.jsx` quản lý lịch và thông báo riêng. |
| Bộ lọc dịch vụ | `features/services/useServices.js` đo các ô trước khi đổi nhóm, dùng Flip sau khi cập nhật DOM. Giữ khóa của từng ô ổn định. |
| Banner, danh sách và đối tác | `hooks/useTransitions.js` chứa `useBanner`, `useSwap` và `useTabIndicator`. `features/admissions/AdmissionsBanner.jsx` quản lý tự chạy và tạm dừng. `features/departments/PartnerDirectory.jsx` dùng Embla để cuộn logo. |

## Three.js

`features/portal/Hub.jsx` quản lý mục đang xem. `usePortalSwipe.js` chỉ xử lý vuốt ngang rõ ràng để người xem vẫn có thể cuộn dọc. `usePortalScene.js` nạp động mô-đun và chờ một khung hình trước khi tạo bộ kết xuất. `components/ui/Model.jsx` dùng cùng mô-đun trên trang con cho một mô hình. Không nhập Three.js trực tiếp ở layout.

Trong `graphics/scene/`, `scene.js` quản lý camera, ánh sáng, chuyển mô hình, bàn phím và thao tác kéo. `models.js`, `utilityModels.js` và `bridge.js` tạo hình học khi cần. Cập nhật `modelLabels.js` và ảnh tĩnh trong `public/models/` khi thêm mẫu.

Khi mô hình ra khỏi khung nhìn, bị hộp thoại che hoặc thẻ trình duyệt bị ẩn, vòng vẽ dừng. Khi mất ngữ cảnh WebGL, ảnh tĩnh thay mô hình cho đến khi khôi phục. Khi rời trang hoặc khởi tạo thất bại, `dispose()` ngắt bộ quan sát, gỡ sự kiện, hủy tween và khung hình rồi giải phóng tài nguyên GPU. Nếu thêm vật liệu có bản đồ kết cấu khác `map`, bổ sung nó vào tập tài nguyên thu hồi.

## Bản đồ sáu cơ sở

`features/campuses/CampusTour.jsx` theo dõi cảnh hiện tại, trạng thái thẻ và phần bản đồ trong khung nhìn. Khi đủ 20% diện tích và đúng cảnh, mô-đun `graphics/map/campusMap.js` được nạp động. Tọa độ các điểm nằm ở `features/campuses/campuses.js`, các đoạn đường ở `graphics/map/campusRoute.json`.

Mỗi chặng dài 9 giây ở tốc độ 1×. Hành trình chỉ tự chạy khi cho phép chuyển động. Khi rời trang, `destroy()` hủy khung hình, chuyển động camera, bản đồ, các lớp và nguồn dữ liệu. Nếu không tải được nền bản đồ, kiểm tra danh sách địa chỉ và liên kết Google Maps.

## Thêm một hiệu ứng

1. Đặt hiệu ứng trong tính năng sử dụng nó. Dùng `animations/` khi hiệu ứng điều phối nhiều trang.
2. Hiển thị sẵn nội dung trong HTML. Chỉ khởi tạo hiệu ứng khi phần tử đã được gắn và người dùng cho phép chuyển động.
3. Giới hạn truy vấn bằng `scope` của `useGSAP`. Với nhiều kích thước màn hình, dùng `gsap.matchMedia()` và gọi `revert()` khi hủy. Mỗi thuộc tính chuyển động chỉ nên do một hiệu ứng điều khiển cùng lúc.
4. Tự thu hồi tài nguyên bên ngoài GSAP, gồm trình nghe sự kiện, bộ hẹn giờ, observer, tác vụ vẽ và tài nguyên 3D. Bỏ qua kết quả nạp động đến muộn sau khi rời trang.
5. Kiểm tra bằng bàn phím, chuột và cảm ứng. Thử cuộn ngược, đổi chiều màn hình, mở liên kết neo, bấm Back và bật giảm chuyển động. Lặp lại thao tác vào và ra trang để phát hiện hiệu ứng hoặc sự kiện bị đăng ký nhiều lần.
