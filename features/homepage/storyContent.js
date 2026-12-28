// The compact layout combines chapters 04–05 and 06–07. Only list overrides
// for fields that differ, keeping anchor IDs independent of editorial text.
export const STORIES = {
  brand: {
    id: "topic-01",
    backdrop: true,
    label: "Thương hiệu",
    lines: ["Dấu ấn UTH"],
    summary:
      "Tên tiếng Anh của trường là University of Transport Ho Chi Minh City. UTH cũng là mã trường khi đăng ký xét tuyển đại học năm 2026.",
    src: "/uth/5.webp",
    alt: "",
    mobile: {
      label: "THƯƠNG HIỆU",
      summary:
        "UTH là tên viết tắt của trường, đồng thời là mã trường khi đăng ký xét tuyển đại học năm 2026.",
    },
  },
  people: {
    id: "topic-02",
    label: "CON NGƯỜI UTH",
    lines: ["Sinh viên", "làm nghiên cứu"],
    summary:
      "Năm sinh viên UTH xây dựng hệ thống chọn giờ khởi hành cho tàu thuyền ở Đồng bằng sông Cửu Long. Đề tài giành giải Ba Euréka 2026.",
    src: "/uth/4.webp",
    alt: "Hai sinh viên UTH thực hành với thiết bị trong phòng thí nghiệm",
    mobile: {
      summary:
        "Năm sinh viên UTH đoạt giải Ba Euréka 2026 với đề tài chọn giờ khởi hành cho tàu thuyền.",
    },
  },
  training: {
    id: "topic-04",
    label: "ĐÀO TẠO CHUYÊN MÔN",
    lines: ["Thực hành trên", "buồng lái mô phỏng"],
    summary:
      "Sinh viên ngành Điều khiển tàu biển tập đọc hải đồ điện tử, điều động tàu và phối hợp với đồng đội.",
    src: "/uth/3.webp",
    alt: "Thực hành điều khiển tàu biển trên buồng lái mô phỏng tại UTH",
    mobile: {
      label: "ĐÀO TẠO & CÔNG NGHỆ",
      lines: ["Từ hàng hải", "đến đường sắt"],
      summary:
        "Sinh viên tập điều động tàu biển trên buồng lái mô phỏng và học điều độ tàu tại phòng mô phỏng đường sắt tốc độ cao.",
      src: "/uth/lab.avif",
      alt: "Phòng mô phỏng điều khiển và khai thác đường sắt tốc độ cao tại UTH",
    },
  },
  research: {
    id: "topic-05",
    label: "KHOA HỌC & CÔNG NGHỆ",
    lines: ["Mô phỏng", "đường sắt tốc độ cao"],
    summary:
      "Sinh viên thực hành điều độ tàu và xử lý sự cố trong phòng mô phỏng trung tâm điều hành đường sắt.",
    src: "/uth/lab.avif",
    alt: "Nghiên cứu và mô phỏng đường sắt tốc độ cao tại UTH",
    copyFirst: true,
  },
  international: {
    id: "topic-06",
    label: "HỢP TÁC QUỐC TẾ",
    lines: ["Hợp tác với Hàn Quốc"],
    summary:
      "Tháng 4/2026, UTH và Tổng Lãnh sự quán Hàn Quốc tại TP.HCM trao đổi về cơ hội hợp tác nghiên cứu kỹ thuật tàu thủy và công nghệ đường sắt.",
    src: "/uth/uth-korea.webp",
    alt: "Đại diện UTH làm việc với Tổng Lãnh sự quán Hàn Quốc tại TP.HCM",
    mobile: {
      label: "QUỐC TẾ & SINH VIÊN",
      lines: ["Ngày hội bóng đá sinh viên"],
      summary:
        "Trên sân bóng số 70 Tô Ký, 24 đội với 360 cầu thủ đã góp mặt tại Giải bóng đá sinh viên UTH 2026.",
      src: "/uth/uth-students.webp",
      alt: "Sinh viên biểu diễn tại lễ khai mạc Giải bóng đá sinh viên UTH 2026",
    },
  },
  students: {
    id: "topic-07",
    label: "ĐỜI SỐNG SINH VIÊN",
    lines: ["Ngày hội bóng đá sinh viên"],
    summary:
      "Trên sân bóng số 70 Tô Ký, sinh viên UTH biểu diễn chào mừng 24 đội bóng với 360 cầu thủ tham dự mùa giải 2026.",
    src: "/uth/uth-students.webp",
    alt: "Sinh viên biểu diễn tại lễ khai mạc Giải bóng đá sinh viên UTH 2026",
    copyFirst: true,
  },
  campuses: {
    id: "topic-08",
    label: "CƠ SỞ VẬT CHẤT",
    lines: ["Hệ thống 6 cơ sở", "TP.HCM & Đồng Nai"],
    summary:
      "Ngoài năm giảng đường tại TP.HCM, UTH có khu thực hành rộng 20 ha ở xã Bình An, Đồng Nai, dành cho các ngành cơ khí ô tô, logistics và đường sắt tốc độ cao.",
    src: "/uth/2.webp",
    alt: "Mặt tiền giảng đường Trường Đại học Giao thông vận tải TP.HCM",
    mobile: {
      summary:
        "Từ năm giảng đường tại TP.HCM đến khu thực hành rộng 20 ha ở xã Bình An, Đồng Nai.",
    },
  },
};

export const MILESTONES = [
  {
    year: "1988",
    title: "Khóa sinh viên đầu tiên",
    text: "Năm học 1988–1989, 20 cán bộ và giảng viên tại trung tâm đào tạo ở TP.HCM đón 253 sinh viên đầu tiên.",
    image: "/uth/1.webp",
    caption: "Tư liệu lễ khai giảng của trường",
  },
  {
    year: "1991",
    title: "Phân hiệu Đại học Hàng hải",
    text: "Ngày 20/8/1991, Trung tâm Đại học Hàng hải phía Nam trở thành phân hiệu trực thuộc Trường Đại học Hàng hải.",
    image: "/news/29530.webp",
    caption: "Minh họa · Đoàn UTH tại xưởng đóng tàu, 2026",
  },
  {
    year: "2001",
    title: "Thành lập trường",
    text: "Ngày 26/4/2001, Trường Đại học Giao thông vận tải TP.HCM được thành lập trên cơ sở Phân hiệu Đại học Hàng hải.",
    image: "/uth/2.webp",
    caption: "Mặt tiền giảng đường UTH ngày nay",
  },
  {
    year: "2013",
    title: "Huân chương Độc lập",
    text: "Năm 2013, nhân dịp kỷ niệm 25 năm hình thành và phát triển, trường đón nhận Huân chương Độc lập hạng Ba.",
    image: "/uth/7.webp",
    caption: "Khuôn viên UTH ngày nay",
  },
  {
    year: "2026",
    title: "Kết nối hàng hải châu Á",
    text: "Tại Hải Phòng, UTH nhận cờ đăng cai Diễn đàn các trường đại học hàng hải và thủy sản châu Á năm 2027.",
    image: "/news/29682.webp",
    caption: "Đại diện UTH tại lễ bế mạc AMFUF 2026",
  },
];
