import { services } from "@/features/services/data/servicePaths";
import { courses } from "@/features/admissions/data/courses";
import topics from "./topics.json";

export const actions = {
  "dao-tao": ["Mở cổng Đào tạo", services[2][1]],
  "hoc-bong": ["Mở cổng đăng ký học bổng", services[3][1]],
  "hoi-dong-giao-su": ["Tra hồ sơ tại UTH", services[5][1]],
};
export const photos = {
  "gioi-thieu": ["7.webp", "Khuôn viên UTH"],
  "ban-giam-hieu": ["7.webp", "Mặt tiền giảng đường UTH"],
  "su-menh": ["3.webp", "Sinh viên thực hành trên hệ thống mô phỏng hàng hải"],
  "co-so-vat-chat": ["2.webp", "Mặt tiền giảng đường UTH"],
  "phu-huynh": ["5.webp", "Sinh viên UTH tại hành lang giảng đường"],
  "dao-tao": ["4.webp", "Giờ thực hành của sinh viên UTH"],
  "nghien-cuu": ["lab.avif", "Hoạt động tại phòng mô phỏng đường sắt"],
  "hop-tac-quoc-te": [
    "uth-korea.webp",
    "Buổi làm việc của UTH với Tổng Lãnh sự quán Hàn Quốc",
  ],
  "doi-song-sinh-vien": [
    "uth-students.webp",
    "Sinh viên trong ngày khai mạc giải bóng đá UTH",
  ],
};
const related = {
  "gioi-thieu": ["lich-su", "su-menh", "co-so-vat-chat", "doi-song-sinh-vien"],
  "lich-su": ["gioi-thieu", "su-menh", "quan-tri"],
  "su-menh": ["gioi-thieu", "dao-tao", "nghien-cuu"],
  "co-so-vat-chat": ["dao-tao", "doi-song-sinh-vien", "phu-huynh"],
  "doi-song-sinh-vien": ["hoc-bong", "co-so-vat-chat", "dao-tao"],
  "dao-tao": ["hoc-phi", "hoc-bong", "hop-tac-quoc-te"],
  "nghien-cuu": ["dao-tao", "hop-tac-quoc-te", "co-so-vat-chat"],
  "hop-tac-quoc-te": ["dao-tao", "nghien-cuu", "doi-song-sinh-vien"],
  "quan-tri": [
    "thong-tin-cong-khai",
    "dam-bao-chat-luong",
    "chuc-nang-nhiem-vu",
    "ban-giam-hieu",
    "hoi-dong-giao-su",
  ],
  "ban-giam-hieu": ["quan-tri", "chuc-nang-nhiem-vu", "hop-tac-quoc-te"],
  "hoi-dong-giao-su": ["nghien-cuu", "quan-tri", "thong-tin-cong-khai"],
  "thong-tin-cong-khai": ["quan-tri", "dam-bao-chat-luong", "phu-huynh"],
  "dam-bao-chat-luong": ["quan-tri", "dao-tao", "thong-tin-cong-khai"],
  "chuc-nang-nhiem-vu": ["gioi-thieu", "quan-tri", "ban-giam-hieu"],
  "hoc-bong": ["hoc-phi", "phu-huynh", "doi-song-sinh-vien"],
  "hoc-phi": ["hoc-bong", "phu-huynh", "dao-tao"],
  "phu-huynh": ["hoc-phi", "hoc-bong", "co-so-vat-chat"],
};
// Curated examples link directly to the corresponding entry in the admissions catalog.
export const fields = [
  ["Công trình", "bridge", ["UTHKGT01D", "UTHKGT02D", "UTHKXD01A"]],
  ["Cơ khí", "study", ["UTHCCK01A", "UTHKOT01A", "UTHKCK03A"]],
  ["Công nghệ số", "services", ["UTHKDL01A", "UTHMMT01A", "UTHUIT05A"]],
  ["Logistics", "global", ["UTHLOG01A", "UTHKHH05A", "UTHKMT02A"]],
  ["Hàng hải", "research", ["UTHKHH03D", "UTHKTT01D", "UTHKHH04D"]],
].map(([name, model, codes]) => ({
  name,
  model,
  items: codes.map((code) => {
    const match = courses.find((item) => item.code === code);
    return { code, name: match.name, slug: match.slug };
  }),
}));

// Keep the action immediately next to the explanation that points to it.
export const sectionLinks = {
  "quan-tri": [
    ["Tìm đơn vị", "/don-vi"],
    ["Tra báo cáo", "/thong-tin-cong-khai"],
    ["Tìm hiểu quy trình", "/dam-bao-chat-luong"],
  ],
  "phu-huynh": [
    ["Tính học phí", "/hoc-phi"],
    ["Kết quả Học kỳ doanh nghiệp", topics["phu-huynh"].sources[1][1]],
    ["Báo cáo việc làm năm 2025", topics["phu-huynh"].sources[2][1]],
    ["Soạn câu hỏi tuyển sinh", "/hoi-tuyen-sinh"],
  ],
  "hoc-bong": [
    ["Chính sách học bổng", topics["hoc-bong"].sources[0][1]],
    null,
    ["Hướng dẫn đăng ký", "/dich-vu#hoc-bong"],
    ["Tiếp sức đến trường", topics["hoc-bong"].sources[2][1]],
  ],
  "doi-song-sinh-vien": [
    ["Hướng dẫn dùng thẻ", "/dich-vu#the-sinh-vien"],
    ["Giải bóng đá sinh viên UTH", "/tin-tuc/29534"],
    ["Nghiên cứu tại UTH", "/nghien-cuu"],
  ],
  "dao-tao": [
    ["Tính học phí", "/hoc-phi"],
    null,
    ["Các chương trình sau đại học", "/tuyen-sinh?he=saudaihoc#chuong-trinh"],
  ],
};

export const images = {
  "gioi-thieu": [
    "/uth/3.webp",
    "Thực hành trên buồng lái mô phỏng hàng hải tại UTH",
  ],
  "su-menh": [
    "/uth/4.webp",
    "Sinh viên thực hành trong phòng thí nghiệm của trường",
  ],
  "nghien-cuu": [
    "/uth3.webp",
    "Sinh viên UTH nhận giải thưởng nghiên cứu khoa học Euréka 2026",
  ],
  "ban-giam-hieu": [
    "/news/29695.webp",
    "Đại diện UTH và Đại học Giao thông vận tải Liên bang Nga ký ý định thư hợp tác",
  ],
  "doi-song-sinh-vien": [
    "/news/29693.webp",
    "Chung kết cuộc thi Tìm kiếm tài năng MC UTH 2026",
  ],
};

export function relatedTopics(slug) {
  return [
    ...(slug === "lich-su"
      ? [
          ["Xem dòng thời gian", "/#topic-03"],
          ["UTH tại AMFUF 2026", "/tin-tuc/29682"],
        ]
      : []),
    ["Tra ngành và điểm chuẩn", "/tuyen-sinh"],
    ...(related[slug] || []).map((s) => [topics[s].title, "/" + s]),
    ["Danh bạ đơn vị", "/don-vi"],
    ["Hướng dẫn sinh viên", "/huong-dan"],
  ];
}
