import { app, portal } from "@/config/endpoints";
import { services } from "@/features/services/data/servicePaths";

// Each action leads to a university system. Only public instructions live here.
const training = "https://daotao.ut.edu.vn/";
const cardGuide = training + "huong-dan-su-dung-the-sinh-vien-dien-tu-uth/";
const support = services[8][1];
export const guides = [
  {
    id: "mat-khau",
    label: "Quên mật khẩu",
    title: "Quên mật khẩu Cổng sinh viên, lấy lại ở đâu?",
    keywords: "đăng nhập tài khoản portal không vào được khôi phục mật khẩu",
    body: "Trên trang khôi phục của UTH, chọn số điện thoại hoặc email. Điền tên đăng nhập và thông tin liên hệ đã đăng ký, rồi chọn “Lấy lại mật khẩu”. Nếu bạn đã đổi số hoặc không còn dùng email cũ, hãy gửi yêu cầu hỗ trợ.",
    actions: [
      ["Khôi phục tài khoản", portal + "?tab=recover"],
      ["Gửi yêu cầu hỗ trợ", support],
    ],
  },
  {
    id: "giay-to",
    label: "Xin giấy tờ",
    title: "Làm sao để đăng ký nhận giấy tờ sinh viên?",
    keywords:
      "giấy xác nhận sinh viên thủ tục hành chính giấy tờ dịch vụ sinh viên",
    body: "Đăng nhập Cổng sinh viên, mở “Hỗ trợ trực tuyến” rồi chọn “Dịch vụ sinh viên”. Tìm loại giấy bạn cần và xem hướng dẫn nhận kết quả của từng dịch vụ.",
    actions: [
      ["Vào Cổng sinh viên", portal],
      [
        "Hướng dẫn của Phòng Đào tạo",
        training + "huong-dan-dang-ky-nhan-cac-giay-to-sinh-vien/",
      ],
    ],
  },
  {
    id: "the-sinh-vien",
    label: "Thẻ sinh viên",
    title: "Xem thẻ sinh viên điện tử và cập nhật ảnh thế nào?",
    keywords: "app uth thẻ sinh viên điện tử ảnh thẻ cài đặt tải ứng dụng",
    body: "Đăng nhập ứng dụng UTH bằng tài khoản trường cấp và mở “Thẻ sinh viên điện tử”. Muốn đổi ảnh, vào Cổng sinh viên, chọn “Thông tin chung”, “Cập nhật thông tin” rồi “Ảnh sinh viên”. Nếu thẻ chưa hiện hoặc có thông tin sai, gửi yêu cầu cho Trung tâm Thông tin – Thư viện.",
    actions: [
      ["Tải ứng dụng UTH", app],
      ["Hướng dẫn về thẻ", cardGuide],
      ["Báo lỗi", support],
    ],
  },
  {
    id: "hoc-phan",
    label: "Đăng ký học phần",
    title: "Đăng ký hoặc điều chỉnh học phần ở đâu?",
    keywords: "thời khóa biểu lịch học đăng ký môn học tín chỉ lớp học phần",
    body: "Xem thông báo của Phòng Đào tạo để biết đợt đăng ký dành cho khóa và hệ học của bạn. Trong thời gian mở đăng ký, vào Cổng sinh viên để chọn lớp và kiểm tra lại các học phần đã đăng ký.",
    actions: [
      ["Vào Cổng sinh viên", portal],
      ["Xem lịch của Phòng Đào tạo", training],
    ],
  },
  {
    id: "hoc-phi",
    label: "Học phí",
    title: "Tìm thông báo học phí đúng học kỳ ở đâu?",
    keywords: "đóng học phí công nợ thanh toán học phí tài vụ",
    body: "Mở mục tin tức và thông báo trên Cổng sinh viên. Đối chiếu năm học, học kỳ và hệ đào tạo trước khi xem thời hạn và cách nộp. Nếu số tiền chưa khớp, liên hệ Phòng Kế hoạch – Tài vụ để được kiểm tra.",
    actions: [
      ["Xem thông báo học phí", portal],
      ["Phòng Kế hoạch – Tài vụ", "/don-vi#don-vi-37"],
    ],
  },
  {
    id: "hoc-bong",
    label: "Học bổng",
    title: "Cần chuẩn bị gì khi đăng ký học bổng UTH?",
    keywords: "học bổng điều kiện hồ sơ xét học bổng",
    body: "Đọc điều kiện và thời hạn của từng học bổng, nhất là yêu cầu về kết quả học tập và ngoại ngữ. Chuẩn bị các minh chứng được yêu cầu. Một số học bổng có thể cần bài luận hoặc thư giới thiệu. Kiểm tra lại tệp trước khi nộp trên cổng học bổng.",
    actions: [["Xem hướng dẫn và học bổng UTH", services[3][1]]],
  },
  {
    id: "thu-vien",
    label: "Thư viện số",
    title: "Tìm giáo trình và tài liệu học tập bằng cách nào?",
    keywords:
      "tài liệu luận văn tìm giáo trình bài giảng báo cáo thực tập thư viện số dspace",
    body: "Gõ tên tài liệu hoặc từ khóa vào ô tìm kiếm của Thư viện số. Bạn cũng có thể duyệt từng bộ sưu tập như giáo trình, bài giảng hoặc báo cáo thực tập. Khi cần đăng ký tài khoản thư viện, dùng email do trường cấp.",
    actions: [
      ["Tìm tài liệu", "https://thuvienso.ut.edu.vn/home"],
      [
        "Hướng dẫn thư viện (PDF)",
        "https://lic.ut.edu.vn/wp-content/uploads/2024/04/2024-Huong-dan-su-dung-Thu-vien-so-DSPACE.pdf",
      ],
      [
        "Hỗ trợ thư viện",
        "https://lic.ut.edu.vn/dich-vu-thu-vien/ho-tro-nhanh/",
      ],
    ],
  },
];
