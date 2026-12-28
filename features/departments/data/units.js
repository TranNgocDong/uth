import { links } from "@/data/site";
import unitInfo from "./unit-info.json";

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
export const departments = units.map(({ id, title }) => [title, unitPath(id)]);
