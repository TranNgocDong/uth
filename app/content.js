import data from "./data.json";
import unitInfo from "./unit-info.json";
const { slides } = data;
const links = data.links.map((link, id) => {
  const info = unitInfo[id];
  if (info?.url)
    return [link[0].replace(/ (xem cơ cấu tổ chức)$/i, ""), info.url];
  return link;
});
import {
  GraduationCap,
  University,
  BookOpen,
  BriefcaseBusiness,
  FileCheck,
  Users,
  Smartphone,
  Library,
  Headset,
  ScrollText,
  Monitor,
  Globe,
  Mail,
  Newspaper,
} from "lucide-react";
export { links, slides };
export const portal = "https://portal.ut.edu.vn/",
  admissions = "https://tuyensinh.ut.edu.vn/",
  app = "https://lic.ut.edu.vn/app/index.html";
export const menus = [
  ["Giới thiệu", 0, 10],
  ["Tuyển sinh", 11, 15],
  ["Đào tạo", 15, 19],
  ["Khoa học – Công nghệ", 19],
  ["Hợp tác quốc tế", 20],
  ["Quản trị đại học", 21, 26],
  ["Các đơn vị", 26, 57],
  ["Tiện ích", 57, 60],
];
export const services = [
  ["Cổng sinh viên", portal, GraduationCap, 1],
  ["Tuyển sinh", admissions, University, 2],
  ["Đào tạo", "https://daotao.ut.edu.vn/", BookOpen, 2],
  ["Học bổng UTH", "https://hocbong.uth.edu.vn/", BriefcaseBusiness, 1],
  ["Tra cứu văn bằng", "https://verify.uth.edu.vn/tracuu", FileCheck, 3],
  ["Hội đồng Giáo sư cơ sở", links[25][1], Users, 3],
  ["APP UTH", app, Smartphone, 1],
  ["Thư viện", "https://lic.ut.edu.vn/", Library, 1],
  ["Hỗ trợ nghiệp vụ trực tuyến", "https://support.ut.edu.vn/", Headset, 1],
  ["Sau đại học", "https://sdh.ut.edu.vn/", ScrollText, 2],
  ["Đào tạo thường xuyên", links[17][1], Monitor, 2],
  ["Đào tạo quốc tế", "https://iec.ut.edu.vn/", Globe, 2],
  ["Webmail", "https://mail.google.com/", Mail, 3],
  ["Thông báo mới", links[73][1], Newspaper, 3],
];
export const orgs = [
  [
    "IAMU",
    "Hiệp hội Đại học Hàng hải Quốc tế",
    "https://iamu-edu.org/",
    "iamu",
  ],
  [
    "STINET",
    "Mạng liên kết thông tin khoa học và công nghệ TP.HCM",
    "https://stinet.gov.vn/",
    "stinet",
  ],
  [
    "Tạp chí KHCN & GTVT",
    "Tạp chí Khoa học Công nghệ Giao thông vận tải",
    "https://tapchi.uth.edu.vn/",
    "tapchi",
  ],
  [
    "JTST",
    "Journal of Transportation and Sustainable Technologies",
    "https://jtst.uth.edu.vn/",
    "jtst",
  ],
  ["LIC", "Trung tâm Thông tin – Thư viện", services[7][1], "lic"],
  ["IEC", "Viện Đào tạo và Hợp tác quốc tế", links[18][1], "iec"],
  [
    "Viện Đào tạo Sau đại học",
    "Đào tạo thạc sĩ và tiến sĩ",
    links[15][1],
    "sdh",
  ],
];
export const groups = [
  ["Cơ quan và tổ chức", 74, 84],
  ["Các trường đại học", 84, 91],
  ["Tổ chức hàng hải", 91, 95],
  ["Báo điện tử", 95, 99],
];
export const addresses = [
  "Số 2, đường Võ Oanh, Phường Thạnh Mỹ Tây, TP.HCM.",
  "Số 10, đường số 12, Phường An Khánh, TP.HCM.",
  "Số 70, đường Tô Ký, Phường Trung Mỹ Tây, TP.HCM.",
  "Số 17, đường 3 tháng 2, Phường Phước Thắng, TP.HCM.",
  "Số 33, đường Đào Trí, Phường Phú Thuận, TP.HCM.",
  "Cơ sở thực hành Đồng Nai, xã Bình An, Thành phố Đồng Nai.",
];
