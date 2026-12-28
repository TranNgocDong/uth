import { links } from "@/data/site";
import { isoDate } from "@/utils/date";
import photos from "./news-images.json";
import archive from "./archive.json";

export const articlePath = (url) =>
  "/tin-tuc/" +
  (url.match(/-(\d+)\.html/)?.[1] || url.split("/").pop().split(".")[0]);

const tags = ["Thể thao", "Học thuật", "Hàng hải", "Nghiên cứu"];
const summaries = [
  "Thành tích của đoàn sinh viên UTH tại đấu trường thể thao khu vực.",
  "Nhìn lại hành trình tranh tài của các đội tuyển lập trình UTH.",
  "Góc nhìn của chuyên gia quốc tế về phát triển hàng hải bền vững.",
  "Những kết quả nổi bật của sinh viên tại giải thưởng nghiên cứu khoa học.",
];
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
    isoDate(photos[b[1]]?.date).localeCompare(isoDate(photos[a[1]]?.date)),
  );
export const notices = [...links.slice(66, 73), ...archive.notices].map(
  ([title, url]) => [
    url.endsWith("-29511.html") ? "Thông tin tuyển sinh năm 2026" : title,
    url,
  ],
);
