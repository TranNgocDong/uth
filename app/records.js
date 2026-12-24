import { links, services, orgs, menus, portal } from "./content";
import photos from "./news-images.json";
import { guides } from "./guides";
import { courses } from "./courses";
import unitInfo from "./unit-info.json";
import archive from "./archive.json";

export const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function matches(query, ...items) {
  const haystack = normalize(items.join(" "));
  return normalize(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}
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
const tags = ["Thể thao", "Học thuật", "Hàng hải", "Nghiên cứu"];
const summaries = [
  "Thành tích của đoàn sinh viên UTH tại đấu trường thể thao khu vực.",
  "Nhìn lại hành trình tranh tài của các đội tuyển lập trình UTH.",
  "Góc nhìn của chuyên gia quốc tế về phát triển hàng hải bền vững.",
  "Những kết quả nổi bật của sinh viên tại giải thưởng nghiên cứu khoa học.",
];
function dateKey(date = "") {
  return date.split("/").reverse().join("");
}
export const news = [...links.slice(60, 65), ...archive.news]
  .map(([title, url]) => {
    const { src, date = "", alt, cover } = photos[url] || {};
    const tag = [60, 61, 62, 64].findIndex((k) => links[k][1] === url);
    return [
      title,
      url,
      src,
      date + (tag < 0 ? "" : " · " + tags[tag]),
      summaries[tag],
      alt,
      cover,
    ];
  })
  .sort((a, b) =>
    dateKey(photos[b[1]]?.date).localeCompare(dateKey(photos[a[1]]?.date)),
  );
export const notices = [...links.slice(66, 73), ...archive.notices].map(
  ([title, url]) => [
    url.endsWith("-29511.html") ? "Thông tin tuyển sinh năm 2026" : title,
    url,
  ],
);
export const units = links.slice(26, 57).map(([title, url], i) => ({
  ...unitInfo[i + 26],
  id: "don-vi-" + (i + 26),
  title: title.replace(/\s*\(xem cơ cấu tổ chức\)$/i, ""),
  url,
  category: /^(Viện|Khoa)/.test(title)
    ? 0
    : /^(Phòng|Văn phòng)/.test(title)
      ? 1
      : 2,
}));
export const directoryLabels = [
  "Viện & Khoa",
  "Phòng & Ban",
  "Trung tâm & Tổ chức",
];

export const unitPath = (id) => "/don-vi/" + id.replace("don-vi-", "");
export const articlePath = (url) =>
  "/tin-tuc/" +
  (url.match(/-(\d+)\.html/)?.[1] || url.split("/").pop().split(".")[0]);
export const departments = units.map(({ id, title }) => [title, unitPath(id)]);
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
export const menuItems = menus.map(([label], i) => ({
  label,
  href: sections[i].length === 1 ? sections[i][0][1] : null,
  items: sections[i],
}));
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
export const searchIndex = [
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
].filter(
  ([label, url], i, a) =>
    a.findIndex(([n, u]) => u === url && label === n) === i,
);
