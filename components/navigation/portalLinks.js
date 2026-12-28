export const mainLinks = [
  ["Tuyển sinh", "/tuyen-sinh", "admission"],
  ["Đào tạo", "/dao-tao", "study"],
  ["Sinh viên", "/sinh-vien", "student"],
  ["Khoa học & Công nghệ", "/nghien-cuu", "research"],
  ["Hợp tác quốc tế", "/hop-tac-quoc-te", "global"],
  ["Tin tức & Sự kiện", "/tin-tuc", "news"],
];
export const utilities = [
  ["Thông báo", "/thong-bao", "notices"],
  ["Dịch vụ trực tuyến", "/dich-vu", "services"],
  ["Danh bạ đơn vị", "/don-vi", "directory"],
];
export const additional = [
  ["Tra cứu văn bằng", "/tra-cuu-van-bang", "certificate"],
  ["Giới thiệu trường", "/gioi-thieu"],
  ["Quản trị đại học", "/quan-tri"],
  ["Cơ sở và địa chỉ", "/co-so-vat-chat"],
  ["Phụ huynh", "/phu-huynh"],
];

export const gallery = [...mainLinks, ...utilities, ...additional].filter(
  ([, , model]) => model,
);
