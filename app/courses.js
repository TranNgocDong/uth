import majors from "./majors.json";
import other from "./ui/programs.json";
export const levels = ["daihoc", "saudaihoc", "quocte"];
export const courses = [
  ...majors.map((item) => ({
    ...item,
    level: "daihoc",
    slug: item.code.toLowerCase(),
  })),
  ...other.map(([level, track, name, description, , , source], i) => ({
    level,
    track,
    name,
    description,
    source,
    slug: [
      "xay-dung-giao-thong",
      "quan-ly-van-tai",
      "khoa-hoc-hang-hai",
      "tongmyong",
      "pukyong",
      "kmou",
    ][i],
  })),
];
export const bulletin =
  "https://ut.edu.vn/thong-bao-moi/thong-tin-tuyen-sinh-nam-2026-29511.html";
export const decision = majors[0].source;
