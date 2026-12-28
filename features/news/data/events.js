export function campusDay() {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(new Date());
}

// Programme dates are distinct from the publication dates in articles.json.
export const events = [
  {
    slug: "29703",
    date: "2026-12-26",
    label: "Hội thảo",
    description: "Hạ tầng thông tin và 5G/6G cho đường sắt tốc độ cao",
  },
  {
    slug: "lich-thi-tieng-anh-01-2027",
    date: "2027-01-13",
    end: "2027-01-15",
    label: "Chương trình Hoàn toàn tiếng Anh",
    posterLabel: "Lịch thi dự kiến",
    description: "Thi tiếng Anh chuẩn đầu ra",
  },
  {
    slug: "29696",
    date: "2027-03-31",
    label: "Hạn gửi bài toàn văn",
    description: "Gửi bài tham gia hội thảo CTST 2027",
  },
  {
    slug: "29696",
    date: "2027-05-15",
    label: "CTST 2027 · Dự kiến",
    posterLabel: "Ngày hội thảo dự kiến",
    description: "Hội thảo Khoa học và Công nghệ Giao thông vận tải",
  },
];
