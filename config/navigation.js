import { portal } from "./endpoints";
import { departments } from "@/features/departments/data/units";

const MENU_LABELS = [
  "Giới thiệu",
  "Tuyển sinh",
  "Đào tạo",
  "Khoa học – Công nghệ",
  "Hợp tác quốc tế",
  "Quản trị đại học",
  "Các đơn vị",
  "Tiện ích",
];

export const pages = [
  ["Cổng thông tin", "/hub"],
  ["Tuyển sinh", "/tuyen-sinh"],
  ["Danh bạ 31 đơn vị", "/don-vi"],
  ["Tin tức – Sự kiện", "/tin-tuc"],
  ["Dịch vụ trực tuyến", "/dich-vu"],
  ["Cổng sinh viên", portal],
  ["Thông báo", "/thong-bao"],
  ["Sinh viên", "/sinh-vien"],
];

export const sections = [
  [
    ["Tổng quan về UTH", "/gioi-thieu"],
    ["Lịch sử hình thành", "/lich-su"],
    ["Sứ mệnh và triết lý giáo dục", "/su-menh"],
    ["Chức năng và nhiệm vụ", "/chuc-nang-nhiem-vu"],
    ["Ban Giám hiệu", "/ban-giam-hieu"],
    ["Cơ sở vật chất và địa chỉ", "/co-so-vat-chat"],
    pages[7],
    ["Đời sống sinh viên", "/doi-song-sinh-vien"],
    pages[3],
  ],
  [
    ["Tra ngành và điểm chuẩn 2026", "/tuyen-sinh"],
    ["Học phí theo tín chỉ", "/hoc-phi"],
    ["Học bổng", "/hoc-bong"],
    ["Dành cho phụ huynh", "/phu-huynh"],
    ["Tư vấn tuyển sinh", "/don-vi/41"],
  ],
  [
    ["Tổng quan đào tạo", "/dao-tao"],
    ["Đại học chính quy", "/tuyen-sinh#chuong-trinh"],
    ["Sau đại học", "/tuyen-sinh?he=saudaihoc#chuong-trinh"],
    ["Liên kết quốc tế", "/tuyen-sinh?he=quocte#chuong-trinh"],
    ["Đào tạo thường xuyên", "/don-vi/49"],
    ["Phòng Đào tạo", "/don-vi/35"],
  ],
  [["Khoa học – Công nghệ", "/nghien-cuu"]],
  [["Hợp tác quốc tế", "/hop-tac-quoc-te"]],
  [
    ["Quản trị đại học", "/quan-tri"],
    ["Cơ cấu tổ chức", "/don-vi"],
    ["Văn phòng trường", "/don-vi/34"],
    ["Kế hoạch và tài vụ", "/don-vi/37"],
    ["Thông tin công khai", "/thong-tin-cong-khai"],
    ["Đảm bảo chất lượng và ISO", "/dam-bao-chat-luong"],
    ["Hội đồng Giáo sư cơ sở", "/hoi-dong-giao-su"],
  ],
  [pages[2], ...departments],
  [
    pages[0],
    pages[3],
    pages[6],
    pages[7],
    pages[4],
    ["Tra cứu văn bằng", "/tra-cuu-van-bang"],
    ["Hướng dẫn sinh viên", "/dich-vu#huong-dan"],
    ["Thư viện", "/don-vi/42"],
    ["Các dịch vụ trực tuyến", "/dich-vu#tien-ich"],
  ],
];
export const menuItems = MENU_LABELS.map((label, i) => ({
  label,
  href: sections[i].length === 1 ? sections[i][0][1] : null,
  items: sections[i],
}));
