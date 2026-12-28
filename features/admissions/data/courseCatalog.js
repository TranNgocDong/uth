import { matches } from "@/utils/text";
import { courses } from "./courses";

export const PROGRAM_LEVELS = {
  daihoc: {
    name: "Đại học chính quy",
    photo: "/uth/7.webp",
    alt: "Mặt tiền giảng đường UTH",
    lead: "Tìm ngành học, đối chiếu điểm chuẩn và dự trù học phí cho hành trình tại UTH.",
  },
  saudaihoc: {
    name: "Sau đại học",
    photo: "/uth/4.webp",
    alt: "Sinh viên UTH thực hành tại phòng thí nghiệm",
    lead: "Khám phá chương trình thạc sĩ và tiến sĩ về công trình giao thông, vận tải và hàng hải.",
  },
  quocte: {
    name: "Liên kết quốc tế",
    photo: "/uth/uth-korea.webp",
    alt: "UTH làm việc với Tổng Lãnh sự quán Hàn Quốc tại TP.HCM",
    lead: "Tìm hiểu lộ trình học hai năm tại UTH và hai năm tại trường đối tác ở Hàn Quốc.",
  },
};

export const EMPTY_FILTERS = { term: "", track: "", campus: "", score: "" };
export const courseTracks = [
  ...new Set(courses.filter((c) => c.code).map((c) => c.track)),
];
export const studyLocations = [
  ...new Set(courses.map((c) => c.location).filter(Boolean)),
];

export function filterCourses(level, { term, track, campus, score }) {
  return courses.filter(
    (item) =>
      item.level === level &&
      matches(
        term,
        item.name,
        item.code,
        item.track,
        item.description,
        item.location,
      ) &&
      (!track || item.track === track) &&
      (!campus || item.location === campus) &&
      (score === "" || item.score <= Number(score)),
  );
}
