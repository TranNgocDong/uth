# Danh mục đường dẫn UTH

Ứng dụng có **163 trang công khai** do 16 tệp `page.jsx` tạo ra. Các bảng dưới đây liệt kê đường dẫn tính từ tên miền gốc. Hai trang nội bộ `/_global-error` và `/_not-found` của Next.js được loại khỏi danh mục.

`app/layout.jsx` đặt ngôn ngữ `vi`, tiêu đề, mô tả, biểu tượng và `robots` mặc định là `noindex, nofollow` cho bản thiết kế. Các trang có thể thay tiêu đề hoặc mô tả qua `metadata`. Bốn nhóm `[slug]` tạo tiêu đề bằng `generateMetadata`, liệt kê tham số tại `generateStaticParams` và đặt `dynamicParams = false`. Mã ngoài danh sách trả về 404.

Các trang con dùng `components/layout/Detail.jsx`. Các trang đọc dùng thêm `components/layout/Reading.jsx` hoặc mẫu bài tin chuyên biệt. [Hướng dẫn nội dung](CONTENT.md) mô tả cách thêm dữ liệu cho từng nhóm.

## Đường dẫn cố định (12)

Cột cuối ghi các thành phần chính trong tệp trang. Mục tra cứu văn bằng chuyển người dùng sang hệ thống xác minh của trường.

| URL | Trang | Tệp | Thành phần chính |
| --- | --- | --- | --- |
| `/` | Trang giới thiệu UTH | `app/page.jsx` | `DesktopIntro`, `MobileIntro` |
| `/hub` | Cổng thông tin UTH | `app/hub/page.jsx` | `Hub` |
| `/tin-tuc` | Tin tức và sự kiện | `app/tin-tuc/page.jsx` | `NewsShowcase`, `Programme`, `NewsArchive` |
| `/thong-bao` | Thông báo | `app/thong-bao/page.jsx` | `PortalHero`, `NewsArchive` |
| `/tuyen-sinh` | Tra ngành và điểm chuẩn 2026 | `app/tuyen-sinh/page.jsx` | `Programs`, `CampusStories`, `AdmissionsBanner` |
| `/hoi-tuyen-sinh` | Hỏi tuyển sinh | `app/hoi-tuyen-sinh/page.jsx` | `PortalHero`, `QuestionDraft` |
| `/sinh-vien` | Sinh viên | `app/sinh-vien/page.jsx` | `PortalHero`, `Services`, `CampusStories` |
| `/dich-vu` | Dịch vụ trực tuyến | `app/dich-vu/page.jsx` | `PortalHero`, `Services`, `Guides` |
| `/huong-dan` | Hướng dẫn sử dụng dịch vụ | `app/huong-dan/page.jsx` | `PortalHero`, `Guides` |
| `/tra-cuu-van-bang` | Tra cứu văn bằng và chứng chỉ | `app/tra-cuu-van-bang/page.jsx` | `PortalHero` |
| `/don-vi` | Danh bạ đơn vị | `app/don-vi/page.jsx` | `PortalHero`, `Units`, `PartnerDirectory` |
| `/tim-kiem` | Tìm kiếm toàn trường | `app/tim-kiem/page.jsx` | `Finder` |

## Chuyên mục (17)

Tệp `app/[slug]/page.jsx` lấy khóa từ `features/topics/topics.json`. Mọi mục đều dùng `Reading` và `features/topics/TopicContent.jsx`. Cột cuối chỉ ra phần riêng của từng mục. Ở trang cơ sở, `Reading` hiển thị `CampusTour`, còn `TopicContent` hiển thị `Directions`.

| URL | Chuyên mục | Phần riêng |
| --- | --- | --- |
| `/ban-giam-hieu` | Ban Giám hiệu | Các mục nội dung |
| `/chuc-nang-nhiem-vu` | Chức năng và nhiệm vụ | Các mục nội dung |
| `/co-so-vat-chat` | Các cơ sở của UTH | `CampusTour`, `Directions` |
| `/dam-bao-chat-luong` | Bảo đảm chất lượng | Các mục nội dung |
| `/dao-tao` | Đào tạo tại UTH | `CourseGroups` |
| `/doi-song-sinh-vien` | Đời sống sinh viên | Các mục nội dung |
| `/gioi-thieu` | Giới thiệu UTH | Các mục nội dung |
| `/hoc-bong` | Học bổng UTH | `Explanations` |
| `/hoc-phi` | Học phí khóa 2026 | `Tuition`, `Explanations` |
| `/hoi-dong-giao-su` | Hội đồng Giáo sư cơ sở | Danh sách hồ sơ và các mục nội dung |
| `/hop-tac-quoc-te` | Hợp tác quốc tế | Các mục nội dung |
| `/lich-su` | Lịch sử hình thành | `Milestones` |
| `/nghien-cuu` | Khoa học và công nghệ | Các mục nội dung |
| `/phu-huynh` | Dành cho phụ huynh | `Explanations` |
| `/quan-tri` | Quản trị đại học | Các mục nội dung |
| `/su-menh` | Sứ mệnh và tầm nhìn | Các mục nội dung |
| `/thong-tin-cong-khai` | Thông tin công khai | `Reports` |

## Tin, thông báo và lịch (33)

Tệp `app/tin-tuc/[slug]/page.jsx` lấy `posts` và `exam` từ `features/news/data/`. `articlePath` trong `headlines.js` giữ mã bài hoặc tên tệp gốc. Mốc trong `events.js` dùng cùng mã với bài đích. Tin và thông báo có lịch dùng `features/news/NewsArticle.jsx`. Thông báo không kèm lịch dùng `Reading`.

| URL | Tên bài | Thành phần |
| --- | --- | --- |
| `/tin-tuc/261119_0001` | Thông báo về việc lựa chọn tổ chức hành nghề đấu giá tài sản | `Reading` |
| `/tin-tuc/29299` | Thông báo về việc cảnh báo tình trạng lừa đảo liên quan đến học bổng và du học quốc tế | `Reading` |
| `/tin-tuc/29381` | Hướng dẫn xác nhận nhập học và làm thủ tục cho tân sinh viên năm 2025 | `Reading` |
| `/tin-tuc/29452` | Thông báo Về việc đăng ký nhiệm vụ khoa học, công nghệ và đổi mới sáng tạo cấp Trường năm học 2025-2026 | `Reading` |
| `/tin-tuc/29477` | Kế hoạch tổ chức “Ngày nghiên cứu khoa học sinh viên” | `Reading` |
| `/tin-tuc/29505` | Thông báo V/v đăng ký tham gia Giải bóng đá sinh viên UTH năm 2026 | `Reading` |
| `/tin-tuc/29511` | Thông tin tuyển sinh năm 2026 | `Reading` |
| `/tin-tuc/29519` | Thông báo V/v triển khai đăng ký hướng nghiên cứu khoa học sinh viên năm 2026 | `Reading` |
| `/tin-tuc/29530` | Nhu cầu nhân lực kỹ thuật tàu thủy và hướng đào tạo làm chủ công nghệ | `NewsArticle` |
| `/tin-tuc/29532` | Bản tin số 40 – Sự kiện UTH tháng 3/2026 | `NewsArticle` |
| `/tin-tuc/29533` | UTH làm việc với Tổng Lãnh sự quán Hàn Quốc tại TP. Hồ Chí Minh: Thúc đẩy hợp tác đào tạo và nghiên cứu | `NewsArticle` |
| `/tin-tuc/29534` | Giải bóng đá sinh viên UTH 2026 chính thức khởi tranh: khơi dậy đam mê thể thao trong cộng đồng sinh viên UTH | `NewsArticle` |
| `/tin-tuc/29625` | Tuyển sinh đại học chính quy năm 2026 đợt bổ sung | `Reading` |
| `/tin-tuc/29628` | Phát triển đường sắt đô thị: Từ mở rộng mạng lưới đến làm chủ công nghệ và nguồn nhân lực | `NewsArticle` |
| `/tin-tuc/29664` | Bóng tròn kết nối - UTH và cơ quan báo chí năm 2026 | `Reading` |
| `/tin-tuc/29682` | UTH ghi dấu ấn tại AMFUF 2026 và chính thức đăng cai diễn đàn năm 2027 | `NewsArticle` |
| `/tin-tuc/29683` | UTH kỷ niệm 44 năm Ngày Nhà giáo Việt Nam: Tri ân những người vun đắp sự nghiệp giáo dục | `NewsArticle` |
| `/tin-tuc/29684` | Thư chúc mừng nhân dịp kỷ niệm 44 năm Ngày Nhà giáo Việt Nam (20/11/1982-20/11/2026) | `Reading` |
| `/tin-tuc/29685` | Thư cảm ơn nhân dịp kỷ niệm 44 năm Ngày Nhà giáo Việt Nam (20/11/1982-20/11/2026) | `Reading` |
| `/tin-tuc/29686` | Hi!UTH 2026: "Starland" thắp sáng thanh xuân sinh viên UTH | `NewsArticle` |
| `/tin-tuc/29687` | Thông báo Về việc Đăng ký tham gia Lễ Vinh danh Tân Tiến sĩ, Thạc sĩ,  Kỹ sư và Cử nhân năm 2026 | `Reading` |
| `/tin-tuc/29688` | UTH Runners 2026 lan tỏa tinh thần rèn luyện, gắn kết và cống hiến | `NewsArticle` |
| `/tin-tuc/29692` | UTH đăng cai ICEOE 2026: Kết nối tri thức, thúc đẩy hợp tác nghiên cứu quốc tế | `NewsArticle` |
| `/tin-tuc/29693` | Ba thí sinh nổi bật tại chung kết cuộc thi tìm kiếm tài năng MC UTH 2026 | `NewsArticle` |
| `/tin-tuc/29695` | UTH thiết lập quan hệ đối tác chiến lược với Trường Đại học Giao thông vận tải Liên bang Nga | `NewsArticle` |
| `/tin-tuc/29696` | Thông báo V/v mời viết bài cho Hội thảo Khoa học chủ đề: “Khoa học và Công nghệ Giao thông vận tải - CTST 2027” | `NewsArticle` |
| `/tin-tuc/29698` | UTH khép lại hành trình Euréka 2026 với dấu ấn giải Ba và những thành tích đáng tự hào | `NewsArticle` |
| `/tin-tuc/29699` | Bản tin số 48: Tổng hợp những tin tức - sự kiện nổi bật diễn ra tại UTH trong tháng 11/2026 | `NewsArticle` |
| `/tin-tuc/29700` | Sinh viên và học viên sau đại học UTH tiếp cận xu hướng chuyển đổi xanh trong ngành hàng hải cùng chuyên gia quốc tế | `NewsArticle` |
| `/tin-tuc/29701` | Sinh viên UTH ghi dấu ấn tại Olympic Tin học Sinh viên Việt Nam và kỳ thi lập trình ICPC quốc tế năm 2026 | `NewsArticle` |
| `/tin-tuc/29702` | Sinh viên UTH giành hai huy chương bạc tại Đại hội Thể thao Sinh viên Đông Nam Á 2026 | `NewsArticle` |
| `/tin-tuc/29703` | Hạ tầng thông tin và 5G/6G sẽ đóng vai trò gì với đường sắt tốc độ cao? | `NewsArticle` |
| `/tin-tuc/lich-thi-tieng-anh-01-2027` | Lịch thi tiếng Anh chuẩn đầu ra tháng 1/2027 | `NewsArticle` |

## Đơn vị (31)

Tệp `app/don-vi/[slug]/page.jsx` dùng `Reading`. Hàm `unitPath` trong `features/departments/data/units.js` tạo URL từ mã 26–56. Mã đồng thời là chỉ số trong `data/site.json` và khóa tra cứu ở `unit-info.json`, `unit-help.json`. Giữ ổn định mã khi sửa tên.

| URL | Đơn vị |
| --- | --- |
| `/don-vi/26` | Viện Đường sắt tốc độ cao |
| `/don-vi/27` | Viện Kiến trúc và Xây dựng |
| `/don-vi/28` | Viện Kinh doanh và Quản lý |
| `/don-vi/29` | Viện Kỹ thuật và Công nghệ |
| `/don-vi/30` | Viện Nghiên cứu & đào tạo Đèo Cả |
| `/don-vi/31` | Viện Ngôn ngữ, KHCT & xã hội |
| `/don-vi/32` | Viện Vận tải và Môi trường |
| `/don-vi/33` | Trung tâm GDQP&GDĐC |
| `/don-vi/34` | Văn phòng Trường |
| `/don-vi/35` | Phòng Đào tạo |
| `/don-vi/36` | Phòng Tổ chức cán bộ |
| `/don-vi/37` | Phòng Kế hoạch – Tài vụ |
| `/don-vi/38` | Phòng KHCN & NCPT |
| `/don-vi/39` | Phòng Quản lý dự án & CSVC |
| `/don-vi/40` | Phòng Quản lý chất lượng |
| `/don-vi/41` | Trung tâm Tư vấn - Tuyển sinh |
| `/don-vi/42` | Trung tâm Thông tin - Thư viện |
| `/don-vi/43` | Viện Đào tạo Sau đại học |
| `/don-vi/44` | Tạp chí KHCN và GTVT |
| `/don-vi/45` | Journal of Transportation and Sustainable Technologies |
| `/don-vi/46` | TT Nhân lực và HL hàng hải |
| `/don-vi/47` | Trung tâm Dịch vụ & Hỗ trợ SV |
| `/don-vi/48` | TT NN, CNTT & đào tạo nghiệp vụ |
| `/don-vi/49` | Trung tâm Đào tạo thường xuyên |
| `/don-vi/50` | Viện Đào tạo Chất lượng cao |
| `/don-vi/51` | Viện Năng lượng & Giao thông |
| `/don-vi/52` | Viện Đào tạo & Hợp tác quốc tế |
| `/don-vi/53` | Đảng bộ |
| `/don-vi/54` | Công đoàn |
| `/don-vi/55` | Đoàn - Hội sinh viên |
| `/don-vi/56` | Không gian văn hóa Hồ Chí Minh |

## Chương trình tuyển sinh (70)

Tệp `app/tuyen-sinh/[slug]/page.jsx` dùng `Reading`. `features/admissions/data/courses.js` chuyển mã đại học trong `majors.json` thành chữ thường. Sáu mã còn lại ghép theo thứ tự các dòng trong `programs.json`. Hai chương trình cùng tên có thể khác mã, nơi học hoặc hệ đào tạo.

| URL | Chương trình | Hệ hoặc nhóm |
| --- | --- | --- |
| `/tuyen-sinh/khoa-hoc-hang-hai` | Khoa học hàng hải | Sau đại học |
| `/tuyen-sinh/kmou` | Logistics và quản lý chuỗi cung ứng (KMOU) | Liên kết quốc tế |
| `/tuyen-sinh/pukyong` | Logistics và quản lý chuỗi cung ứng toàn cầu | Liên kết quốc tế |
| `/tuyen-sinh/quan-ly-van-tai` | Tổ chức và quản lý vận tải | Sau đại học |
| `/tuyen-sinh/tongmyong` | Quản lý cảng và logistics | Liên kết quốc tế |
| `/tuyen-sinh/uthcck01a` | Công nghệ kỹ thuật cơ khí | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthcdk01a` | Công nghệ kỹ thuật điều khiển và tự động hóa | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthcgt01d` | Công nghệ kỹ thuật giao thông | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthcot01a` | Công nghệ kỹ thuật ô tô | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthgit01v` | Công nghệ thông tin và khoa học dữ liệu | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthgit02v` | Công nghệ số và kinh tế số | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthhql01a` | Hệ thống thông tin quản lý | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthhql02a` | Kinh tế số và trí tuệ nhân tạo | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthhql02e` | Kinh tế số và trí tuệ nhân tạo | Tiếng Anh · TP.HCM |
| `/tuyen-sinh/uthkck01a` | Cơ khí tự động | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkck02a` | Cơ khí đường sắt tốc độ cao và đường sắt đô thị | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkck03a` | Kỹ thuật cơ khí hàng không | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkdk01a` | Kỹ thuật điều khiển và tự động hóa | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkdk02a` | Điều khiển thiết bị bay không người lái (UAS) | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkdk03a` | Kỹ thuật năng lượng gió và tự động hóa | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkdk04a` | Điều khiển tự động và tín hiệu đường sắt | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkdl01a` | Khoa học dữ liệu | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkdv01a` | Kỹ thuật điện tử – viễn thông | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkgt01d` | Kỹ thuật xây dựng công trình giao thông | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthkgt02d` | Xây dựng đường sắt tốc độ cao và đường sắt đô thị | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthkhh01a` | Khoa học hàng hải – điện và cơ điện tử | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkhh01v` | Khoa học hàng hải – đường thủy và cảng | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthkhh02a` | Quản lý hàng hải và đường thủy | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkhh03d` | Điều khiển và quản lý tàu biển | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthkhh04d` | Khai thác máy tàu thủy và quản lý kỹ thuật | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthkhh05a` | Quản lý cảng và logistics | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkmt01d` | Kỹ thuật môi trường | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthkmt02a` | Logistics xanh và phát triển bền vững | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkmt02v` | Logistics xanh và phát triển bền vững | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthkot01a` | Kỹ thuật ô tô | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkqx01a` | Quản lý xây dựng | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthktd01a` | Kỹ thuật điện | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkth01a` | Quản trị logistics và vận tải đa phương thức | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkth01v` | Khai thác vận tải | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthkth02a` | Khai thác đường sắt tốc độ cao và đường sắt đô thị | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkth03a` | Quản lý và kinh doanh vận tải | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthktt01d` | Kỹ thuật tàu thủy | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthktv01a` | Kinh tế hàng hải và đường thủy | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthktv01v` | Kinh tế hàng hải và đường thủy | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthktv02a` | Kinh tế hàng không | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthktx01a` | Kinh tế xây dựng | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthktx02a` | Kinh tế và quản lý bất động sản | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkxd01a` | Xây dựng dân dụng và công nghiệp | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkxd02a` | Thiết kế nội thất | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkxd03a` | Xây dựng dân dụng ứng dụng công nghệ số | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthkxt01d` | Xây dựng và quản lý cảng, công trình giao thông thủy | Chuẩn · TP.HCM |
| `/tuyen-sinh/uthlaw01a` | Luật và chính sách hàng hải | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthlaw01v` | Luật và chính sách hàng hải | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthlog01a` | Logistics và quản lý chuỗi cung ứng | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthlog01e` | Logistics và quản lý chuỗi cung ứng | Tiếng Anh · TP.HCM |
| `/tuyen-sinh/uthlog01v` | Logistics và quản lý chuỗi cung ứng | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthmmt01a` | Mạng máy tính và truyền thông dữ liệu | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthnna01a` | Ngôn ngữ Anh | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthnna01e` | Tiếng Anh thương mại, logistics và vận tải quốc tế | Tiếng Anh · TP.HCM |
| `/tuyen-sinh/uthnna01v` | Ngôn ngữ Anh | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthqtd01a` | Quản trị kinh doanh | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthqtd01v` | Quản trị kinh doanh | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthuit01a` | Truyền thông số và đổi mới sáng tạo | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthuit02a` | Smart logistics | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthuit02v` | Smart logistics | Tiên tiến · Vũng Tàu |
| `/tuyen-sinh/uthuit03a` | Khoa học dữ liệu và AI | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthuit04a` | Công nghệ ô tô số | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthuit05a` | Công nghệ thông tin | Tiên tiến · TP.HCM |
| `/tuyen-sinh/uthuit05e` | Công nghệ thông tin | Tiếng Anh · TP.HCM |
| `/tuyen-sinh/xay-dung-giao-thong` | Kỹ thuật xây dựng công trình giao thông | Sau đại học |

## Khi thay đổi đường dẫn

1. Giữ nguyên các tham số và mã neo đã được chia sẻ như `/tuyen-sinh?he=quocte#chuong-trinh`, `/don-vi?nhom=1` và `/tin-tuc#kho-tin`. Chúng trỏ tới trạng thái trên trang, không tạo thêm trang tĩnh.
2. Kiểm tra menu, chỉ mục tìm kiếm, nguồn liên kết liên quan và tiêu đề khi thêm trang.
3. Sau `npm run build`, đối chiếu các khóa trong `.next/prerender-manifest.json` ở trường `routes` với cột URL của từng bảng, cập nhật các mục thay đổi rồi kiểm tra bằng trình duyệt.
