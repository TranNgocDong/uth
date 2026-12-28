import { services } from "@/features/services/data/servicePaths";
import { links } from "@/data/site";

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
