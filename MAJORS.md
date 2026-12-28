# Tra cứu mã xét tuyển UTH năm 2026

[`features/admissions/data/majors.json`](features/admissions/data/majors.json) có 64 mã đại học chính quy, xếp theo thứ tự trong [bảng điểm chuẩn do Phòng Đào tạo UTH công bố ngày 09/08/2026](https://tuyensinh.ut.edu.vn/thong-bao-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-tai-uth-nam-2026/). Đây là điểm trúng tuyển theo phương thức xét tuyển kết hợp của đợt đầu. Một ngành có thể có nhiều mã và một mã có thể gồm nhiều chuyên ngành.

## Nguồn và kết quả đối chiếu

- UTH cung cấp mã, ngành hoặc chuyên ngành, chương trình, điểm và ghi chú về nơi học. [Thông tin tuyển sinh năm 2026](https://ut.edu.vn/thong-bao-moi/thong-tin-tuyen-sinh-nam-2026-29511.html) liệt kê riêng nhóm học tại số 17 đường 3 tháng 2, phường Phước Thắng.
- Mục [tìm ngành của UTH-FE](https://lytrungtruc04.github.io/UTH-FE/index.html#tim-nganh) và [bảng dữ liệu tìm kiếm](https://lytrungtruc04.github.io/UTH-FE/assets/js/find-major.js?v=4) là nguồn tham khảo bổ sung. Đã so khớp theo từng mã, điểm chuẩn và cờ học tại Vũng Tàu. Cả 64 mã đều khớp. Dữ liệu tra cứu này không gồm học phí hoặc tỷ lệ việc làm.
- [Bảng điểm đợt bổ sung](https://tuyensinh.ut.edu.vn/thong-bao-diem-chuan-trung-tuyen-dai-hoc-chinh-quy-tai-uth-nam-2026-dot-bo-sung/) có phạm vi riêng. Khi cập nhật, cần phân biệt điểm của từng đợt và ngưỡng nhận hồ sơ.

## Cách đọc dữ liệu

| Trường | Ý nghĩa |
| --- | --- |
| `code` | Mã xét tuyển duy nhất trong kỳ này. Dùng mã để tra cứu hoặc so sánh. |
| `name` | Tên hiển thị rút gọn theo ngành, chuyên ngành hoặc nhóm chuyên ngành. |
| `track` | 8 mã Chuẩn, 52 mã Tiên tiến, 4 mã Tiếng Anh. Nhóm Tiếng Anh học hoàn toàn bằng tiếng Anh. |
| `location` | 11 mã đuôi V có nhãn Vũng Tàu theo ghi chú của UTH. 53 mã khác có nhãn TP.HCM. Đây là cách nhóm khu vực học, không quy định giảng đường cho từng học phần. |
| `score` | Điểm trúng tuyển dạng số theo thang gốc của thông báo, từ 600 đến 1080 trong tập dữ liệu này. |
| `description` | Nội dung tự biên soạn dựa trên lĩnh vực của từng mã. Các ví dụ minh họa giúp tìm hiểu ngành, không thay thế đề cương môn học hoặc cam kết đầu ra. |
| `source` | Liên kết đến bảng điểm chính thức để đọc tên đầy đủ và kiểm tra điểm theo mã. |
