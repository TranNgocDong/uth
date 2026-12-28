# Nguồn nội dung trang giới thiệu UTH

Các đoạn trong `features/homepage/Intro.jsx` được biên soạn theo chủ đề trên trang giới thiệu. Bản di động gộp chủ đề 04–05 và 06–07. Chủ đề 08 có mục riêng trong menu trên cả điện thoại và máy tính. [Ghi chú ảnh và phim](PHOTOS.md) trình bày nguồn hình và giới hạn xác minh riêng.

| Chủ đề | Dữ kiện và nguồn đối chiếu |
| --- | --- |
| Thông điệp mở đầu | Bốn thành tố của triết lý giáo dục lấy từ [chương trình đào tạo của trường, bảng 3.2](https://daotao.ut.edu.vn/userfiles/files/CTDT%20cap%20nhat/CTDT_Nganh%20CTGT_K2020-web.pdf#page=10). |
| 01 · Dấu ấn UTH | [Trang tổng quan, mục VI](https://ut.edu.vn/articles/tong-quan-7.html) ghi tên tiếng Anh và tên viết tắt của trường. [Thông tin tuyển sinh 2026, mục 1.2](https://ut.edu.vn/thong-bao-moi/thong-tin-tuyen-sinh-nam-2026-29511.html) xác nhận mã trường UTH. |
| 02 · Con người UTH | [Phòng Khoa học công nghệ và Nghiên cứu phát triển](https://strdd.ut.edu.vn/?p=6613) giới thiệu nhóm năm sinh viên đạt giải Ba Euréka 2026 với đề tài hỗ trợ chọn giờ khởi hành cho phương tiện thủy nội địa. Ảnh phòng thực hành minh họa hoạt động của sinh viên, chưa xác định danh tính người trong ảnh. |
| 03 · Lịch sử | [Lịch sử hình thành](https://ut.edu.vn/articles/lich-su-hinh-thanh-8.html) ghi nhận 253 sinh viên trong năm học 1988–1989, mốc thành lập Phân hiệu Đại học Hàng hải năm 1991 và quyết định thành lập trường ngày 26/4/2001. |
| 04 · Hàng hải | [Chương trình Điều khiển tàu biển](https://daotao.ut.edu.vn/userfiles/files/CTDT%20cap%20nhat/2020-CTDT-Dieu%20khien%20tau%20bien-web.pdf#page=13) và [chương trình Điều khiển và quản lý tàu biển](https://daotao.ut.edu.vn/userfiles/files/CTDT%20cap%20nhat/CTDT-2021-Dieu%20khien%20va%20quan%20ly%20tau%20bien-web.pdf#page=11) có nội dung về hải đồ điện tử, điều động tàu và quản lý nguồn lực buồng lái. Đây là ví dụ về nội dung học, không dùng để xác định mã xét tuyển năm 2026. |
| 05 · Đường sắt | [Cổng tuyển sinh UTH](https://tuyensinh.ut.edu.vn/loi-giai-cho-noi-lo-hoc-xong-co-lam-duoc-viec-nganh-duong-sat/) mô tả hoạt động điều độ và xử lý sự cố tại phòng mô phỏng đường sắt tốc độ cao. |
| 06 · Hợp tác quốc tế | [Buổi làm việc ngày 17/4/2026](https://ut.edu.vn/tin-tuc-su-kien/uth-lam-viec-voi-tong-lanh-su-quan-han-quoc-tai-tp-ho-chi-minh%3A-thuc-day-hop-tac-dao-tao-va-nghien-cuu-29533.html) đề cập triển vọng hợp tác với phía Hàn Quốc về kỹ thuật tàu thủy và đường sắt. |
| 07 · Sinh viên | [Tin khai mạc giải bóng đá 2026](https://ut.edu.vn/tin-tuc-su-kien/giai-bong-da-sinh-vien-uth-2026-chinh-thuc-khoi-tranh%3A-khoi-day-dam-me-the-thao-trong-cong-dong-sinh-vien-uth-29534.html) ghi 24 đội, 360 cầu thủ và địa điểm 70 Tô Ký. |
| 08 · Cơ sở | [Danh sách giảng đường](https://ut.edu.vn/articles/tong-quan-7.html) và [trang cơ sở vật chất](https://ut.edu.vn/articles/co-so-vat-chat-17.html) ghi năm giảng đường tại TP.HCM và khu thực hành rộng 20 ha tại xã Bình An, Đồng Nai. |
| 09 · Dịch vụ | [Phòng Đào tạo](https://daotao.ut.edu.vn/thong-bao-mo-bo-sung-lop-hoc-phan-tin-hoc-co-ban-va-giao-duc-the-chat-hoc-ky-2-nam-hoc-2024-2025/) hướng dẫn sinh viên đăng ký học phần qua [Cổng sinh viên](https://portal.ut.edu.vn/). Thời gian đăng ký thay đổi theo từng học kỳ và khóa học. |

## Hành trình 6 cơ sở

Bản đồ hiển thị trực tiếp ở [trang giới thiệu](https://uth-chi.vercel.app/#topic-08) và [trang cơ sở vật chất](https://uth-chi.vercel.app/co-so-vat-chat). Hành trình tự chạy khi mục này xuất hiện và tạm dừng khi người xem cuộn qua. Nếu thiết bị bật giảm chuyển động, người xem tự bấm phát.

Tên và địa chỉ theo [danh sách của UTH](https://tuyensinh.ut.edu.vn/tong-quan/) và [trang cơ sở vật chất](https://ut.edu.vn/articles/co-so-vat-chat-17.html). Các điểm đại diện cho khuôn viên, có thể khác vị trí cổng vào. Danh sách `stops` trong `features/campuses/campuses.js` xếp theo hành trình minh họa, độc lập với số thứ tự giảng đường của trường.

| Điểm | Nguồn đối chiếu vị trí |
| --- | --- |
| Tô Ký | [OpenStreetMap](https://www.openstreetmap.org/way/516639174) |
| Võ Oanh | [OpenStreetMap](https://www.openstreetmap.org/way/226185751) |
| An Khánh | [OpenStreetMap](https://www.openstreetmap.org/way/1470862827) |
| Đào Trí | [Thông báo tiếp nhận của UTH](https://tuyensinh.ut.edu.vn/uth-mo-rong-khong-gian-dao-tao-tiep-nhan-giang-duong-moi-tai-so-33-dao-tri-phuong-phu-thuan-tp-hcm/) và [Google Maps](https://maps.google.com/?cid=17923676730262711715) |
| Bình An | [Google Maps](https://www.google.com/maps?cid=15934381802609870087) |
| Phước Thắng | [Google Maps](https://maps.google.com/?cid=17307382876852419580) ghi số 17A, trang cơ sở vật chất UTH ghi số 17. |

[OpenLayers](https://openlayers.org/en/latest/examples/feature-move-animation.html) hiển thị đường đi và điểm di chuyển. Dữ liệu đường © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), theo ODbL. Năm chặng trong `graphics/map/campusRoute.json` được tính trước bằng [OSRM Route](https://project-osrm.org/docs/v5.24.0/api/#route-service), chế độ driving, overview=full, geometries=geojson. Tách đường tại các waypoint, dùng LineString.simplify(0.000085) trên tọa độ kinh vĩ độ và làm tròn 5 chữ số thập phân. Khi đổi điểm, cập nhật lại cả dữ liệu tuyến. Thời lượng phát chỉ để minh họa. Khi di chuyển thực tế, mở Google Maps để chọn đường phù hợp.
