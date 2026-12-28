import { services, servicePaths } from "@/features/services/data/servicePaths";
import catalog from "./catalog.json";

export const serviceGroups = catalog.groups;
export const serviceCards = catalog.cards.map(
  ([icon, title, text, groups, target]) => ({
    icon,
    title,
    text,
    groups: groups.split(" "),
    href: typeof target === "number" ? servicePaths[target] : target,
  }),
);

export const studentTasks = [
  [
    "menu_book",
    "Đăng ký học phần",
    "Chọn môn và kiểm tra lịch học",
    "/huong-dan#hoc-phan",
  ],
  [
    "calculate",
    "Học phí và thanh toán",
    "Xem các khoản thu và cách nộp",
    "/huong-dan#hoc-phi",
  ],
  ["school", "Học bổng", "Điều kiện và hồ sơ đăng ký", "/hoc-bong"],
  [
    "local_library",
    "Thư viện số",
    "Tìm tài liệu và giáo trình",
    "/huong-dan#thu-vien",
  ],
  [
    "description",
    "Giấy xác nhận",
    "Hướng dẫn đăng ký giấy tờ",
    "/huong-dan#giay-to",
  ],
  [
    "badge",
    "Thẻ sinh viên",
    "Thẻ điện tử và cập nhật ảnh",
    "/huong-dan#the-sinh-vien",
  ],
  [
    "support_agent",
    "Hỗ trợ nghiệp vụ",
    "Gửi yêu cầu đến trường",
    services[8][1],
  ],
  ["campaign", "Thông báo", "Thông tin học vụ và sự kiện", "/thong-bao"],
  ["grid_view", "Dịch vụ trực tuyến", "Xem tất cả dịch vụ của UTH", "/dich-vu"],
].map(([icon, title, text, href]) => ({ icon, title, text, href }));
