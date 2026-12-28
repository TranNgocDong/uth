# Tư liệu cho UTH Hub

Các chỉ dẫn trong [trang dịch vụ](app/dich-vu/page.jsx) và [dữ liệu hướng dẫn](features/services/data/guides.js) dùng thông tin công khai của UTH. Người học đăng nhập, nộp hồ sơ và tra kết quả tại cổng tương ứng của trường.

| Nhu cầu | Nguồn đối chiếu |
| --- | --- |
| Tra cứu bằng và chứng chỉ | [Hệ thống xác minh của UTH](https://verify.uth.edu.vn/tracuu) có lựa chọn loại văn bằng, ô nhập số hiệu hoặc họ tên và mã bảo vệ. |
| Khôi phục tài khoản | [Cổng sinh viên](https://portal.ut.edu.vn/?tab=recover) cho phép chọn email hoặc điện thoại. |
| Giấy tờ sinh viên | [Hướng dẫn của Phòng Đào tạo](https://daotao.ut.edu.vn/huong-dan-dang-ky-nhan-cac-giay-to-sinh-vien/) nêu đường dẫn tới mục dịch vụ sinh viên. |
| Thẻ sinh viên | [Hướng dẫn sử dụng thẻ điện tử](https://daotao.ut.edu.vn/huong-dan-su-dung-the-sinh-vien-dien-tu-uth/) mô tả cách mở thẻ, cập nhật ảnh và yêu cầu hỗ trợ. |
| Học phần | [Thông báo học kỳ 1 năm học 2026–2027](https://daotao.ut.edu.vn/thong-bao-gia-han-thoi-gian-dang-ky-hoc-phan-hoc-ky-1-nam-hoc-2026-2027/) xác nhận hình thức đăng ký qua Portal. Mỗi đợt có lịch riêng tại [Phòng Đào tạo](https://daotao.ut.edu.vn/). |
| Học phí | [Tin tức và thông báo trên Portal](https://portal.ut.edu.vn/) và [Phòng Kế hoạch – Tài vụ](https://ut.edu.vn/articles/phong-ke-hoach-%E2%80%93-tai-vu-57.html). Hướng dẫn dùng thông báo của từng học kỳ vì thời hạn và hình thức nộp có thể thay đổi. |
| Học bổng | [Cổng học bổng UTH](https://hocbong.uth.edu.vn/) hướng dẫn xem điều kiện, chuẩn bị hồ sơ và nộp trực tuyến. |
| Thư viện | [Tài liệu hướng dẫn DSpace](https://lic.ut.edu.vn/wp-content/uploads/2024/04/2024-Huong-dan-su-dung-Thu-vien-so-DSPACE.pdf) và [hỗ trợ thư viện](https://lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/). |

## Danh bạ và liên hệ

[Danh bạ](features/departments/data/unit-info.json) dùng 31 đầu mối có trong menu của [trang trường](https://ut.edu.vn/). Trường `source` ghi nguồn cho từng mục. Chỉ hiển thị số điện thoại và email có thể đối chiếu được. Một số viện và phòng ban chỉ có tên trên [sơ đồ tổ chức](https://ut.edu.vn/articles/co-cau-to-chuc-15.html) nên phần mô tả giới hạn ở lĩnh vực hoạt động.

[Thông tin liên hệ của trường](https://erp.ut.edu.vn/contactus) và [cổng xác minh văn bằng](https://verify.uth.edu.vn/tracuu) cùng ghi địa chỉ chung `ut-hcmc@ut.edu.vn`. Riêng [tư vấn tuyển sinh](https://tuyensinh.ut.edu.vn/) dùng `tuyensinh@ut.edu.vn`. Nút soạn email tạo bản nháp trên thiết bị của người dùng.
