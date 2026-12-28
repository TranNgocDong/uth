import { orgs } from "@/features/departments/data/partners";
import { pages, sections } from "@/config/navigation";
import { news, notices, articlePath } from "@/features/news/data/headlines";
import { units, unitPath } from "@/features/departments/data/units";
import { services, servicePaths } from "@/features/services/data/servicePaths";
import { guides } from "@/features/services/data/guides";
import { courses } from "@/features/admissions/data/courses";

const entries = [
  ...pages,
  [
    "Mã trường UTH và thông tin xét tuyển 2026",
    "/tuyen-sinh",
    "mã tuyển sinh điểm chuẩn mã ngành",
  ],
  [
    "Địa chỉ các cơ sở UTH",
    "/co-so-vat-chat",
    "đường Võ Oanh Tô Ký Đào Trí Đồng Nai liên hệ",
  ],
  ...guides.map(({ title, id, keywords, label }) => [
    title,
    "/dich-vu#" + id,
    label + " " + keywords,
  ]),
  ...services.map(([label], i) => [label, servicePaths[i]]),
  ...courses.map(({ code, slug, name, track, location }) => [
    name + " · " + (code || track),
    "/tuyen-sinh/" + slug,
    [location, track].join(" "),
  ]),
  ...units.map(({ title, id, description, phone, email }) => [
    title,
    unitPath(id),
    [description, phone, email].join(" "),
  ]),
  ...news.map(([label, url]) => [label, articlePath(url)]),
  ...notices.map(([label, url]) => [label, articlePath(url)]),
  ["Tra cứu trong kho tin UTH", "/tin-tuc#kho-tin", "tìm tin tức sự kiện"],
  ...sections.flat(),
  ...orgs.map(([n, t, url]) => [n + " · " + t, url]),
];

// Keep the first occurrence, including its keywords and menu order.
const seen = new Set();
export const searchIndex = entries.filter(([label, url]) => {
  const key = JSON.stringify([label, url]);
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});
