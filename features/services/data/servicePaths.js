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
import { portal, admissions, app } from "@/config/endpoints";
import { links } from "@/data/site";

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

// Same order as the services displayed on the university website.
export const servicePaths = [
  portal,
  "/tuyen-sinh",
  "/dao-tao",
  "/hoc-bong",
  "/tra-cuu-van-bang",
  "/hoi-dong-giao-su",
  services[6][1],
  "/don-vi/42",
  services[8][1],
  "/tuyen-sinh?he=saudaihoc#chuong-trinh",
  "/don-vi/49",
  "/hop-tac-quoc-te",
  services[12][1],
  "/thong-bao",
];
