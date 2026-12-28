# Báo cáo tái cấu trúc website UTH

**Phạm vi** · Thư mục `uth-chi`, kho `TranNgocDong/uth`. Bản gốc `232b3ee` trên `main` có cây làm việc sạch. Các thay đổi nằm cục bộ trên nhánh `refactor/feature-structure`, chưa đưa vào vùng chờ, chưa commit, chưa push và chưa triển khai. Trang công khai giữ nguyên.

## Khảo sát trước khi sửa

| Mức ưu tiên | Quan sát | Biện pháp |
| --- | --- | --- |
| Cao | Trong 106 tệp dưới `app/`, 50 tệp nằm chung trong `app/ui/`. `Navigation.jsx` có 430 dòng chứa menu, chủ đề màu, biểu tượng, tìm kiếm và hộp thoại. | Tách thành phần dùng chung, giữ các tệp trang ở đúng đường dẫn cũ. |
| Cao | `records.js` vừa ghép tin và đơn vị, vừa dựng menu và chỉ mục. Tìm kiếm nhanh đưa cả đồ thị dữ liệu vào mã phía trình duyệt. | Chuyển dữ liệu đến tính năng quản lý, truyền chỉ mục đã rút gọn từ máy chủ. Đo cả JS lẫn chi phí HTML. |
| Cao | `Intro.jsx` có 457 dòng, `Hub.jsx` có 324 dòng. Nội dung, markup, vuốt và vòng đời 3D khó kiểm tra độc lập. Khởi tạo bộ vẽ bị gián đoạn có thể để lại tài nguyên. | Để sau các trang dữ liệu. Tách cảnh dùng chung, quản lý khởi tạo muộn, dọn dẹp khi có lỗi và khi rời trang. |
| Trung bình | CSS của nhiều thế hệ giao diện dùng chung phạm vi. Có cả bộ chọn cũ và ghi đè có chủ đích. | Xác minh bằng mã, DOM tĩnh và các lớp tạo động. Giữ thứ tự nạp và giá trị hiển thị, tách biến theo phạm vi. |
| Trung bình | Mã ngành, mã đơn vị, sự kiện và hướng dẫn dùng nhiều cơ chế tạo liên kết. README trỏ đến các thành phần cũ và dự án khác. | Bổ sung kiểm thử, danh mục toàn bộ URL và ghi chú về dữ liệu ghép theo vị trí. |

Trước khi di chuyển tệp đã build bản gốc, ghi HTML, manifest và kích thước script, chụp các trang chính. Sau khi phiên trình duyệt đặt lại, đã dựng lại đúng mã `232b3ee` từ Git để lưu trọn bộ ảnh so sánh lâu dài. Các thay đổi được thực hiện theo nhóm, bắt đầu từ dữ liệu và giao diện dùng chung, trang nghiệp vụ, sau đó đến cổng và trang chủ. Tệp khóa gói, phiên bản thư viện, các đường dẫn công khai và 83 tài nguyên trong `public/` được giữ nguyên.

## Cấu trúc trước và sau

```text
Trước                                      Sau
app/                                       app/
  layout.jsx, page.jsx, globals.css          layout.jsx, globals.css, page.jsx
  15 tệp trang khác, có cả CSS và JSX        15 tệp trang khác
  ui/  (50 tệp)                            components/{layout,navigation,ui}/
  dữ liệu, CSS và mã hoạt ảnh              features/{news,admissions,services,topics}/
  hub/  (trang, CSS và mô hình)            features/{departments,search,campuses}/
  tin-tuc/  (trang, lịch và bài đọc)       features/{homepage,portal}/
public/                                    animations/  hooks/  graphics/{scene,map}/
ghi chú nguồn ở thư mục gốc                 config/  data/  styles/  utils/
                                           public/  tests/  docs/
                                           README.md, AGENTS.md và ghi chú nguồn
```

Thư mục `app/` còn 18 tệp. Số lượng tệp toàn bộ phần mã, dữ liệu và CSS tăng từ 106 lên 131 do các trách nhiệm đã được tách ra. Chuyên mục dùng cùng giao diện vẫn dùng mẫu chung tại `features/topics/`. Tin và thông báo dùng chung kho bài. Dữ liệu dành cho sinh viên dùng lại danh mục dịch vụ. [Kiến trúc](ARCHITECTURE.md) và [danh sách trang](ROUTES.md) giải thích cách tra cứu.

## Thay đổi chính

- Tách phần lấy dữ liệu, thao tác người dùng và hiệu ứng. `app/tin-tuc/page.jsx` chỉ lấy kết quả từ `getNewsPage()` rồi ghép các khối tin, lịch và kho bài. Bộ lọc ngành, việc tạo thẻ dịch vụ, công cụ chuẩn hóa tiếng Việt và ngày đăng đều có thể kiểm thử riêng.
- Tách hộp thoại, tìm nhanh, menu trang chủ, biểu tượng và công tắc màu. Đưa nhãn điều hướng, liên kết nghiệp vụ và thông tin liên hệ vào `config/`. Chỉ mục loại cặp nhãn và URL trùng bằng Set, giữ thứ tự gốc. Trang tìm kiếm chỉ chuẩn hóa lại danh sách khi đầu vào thay đổi.
- Tách dữ liệu câu chuyện, thành phần cảnh và logic vuốt. Giữ GSAP, Lenis và cách ghim, chia chữ, chuyển cảnh, lướt chéo của tin. Bổ sung giải phóng tài nguyên cho trường hợp vẽ WebGL lỗi hoặc chưa khởi tạo xong và dọn lớp cùng nguồn dữ liệu bản đồ. Xem [quản lý chuyển động](ANIMATIONS.md).
- CSS chuyển từ 21 sang 23 tệp, gồm hai tệp biến bổ sung. PostCSS đếm được 1.693 quy tắc trước và 1.521 sau. Đã đối chiếu các lớp cũ, rút gọn danh sách bộ chọn và loại 172 quy tắc. Giữ 13 khai báo `!important` đang điều khiển thứ tự ưu tiên, giảm chuyển động và trạng thái đặc biệt. Giữ CSS Module của bài tin, giới hạn kiểu riêng theo vùng giao diện. Xem [hệ thống thiết kế](DESIGN-SYSTEM.md).
- `app/ui/Overview.jsx` đã được loại sau khi xác minh không có đường nhập từ ứng dụng. Năm tài nguyên chưa tìm thấy tham chiếu trực tiếp vẫn được giữ để bảo toàn liên kết ngoài, gồm `/uth-icon.png`, `/uth-logo.png`, `/uth/0.webp`, `/uth/6.webp` và `/uth/hai-trinh.mp4`.
- Giữ nguyên font cục bộ, đường dẫn ảnh, cách tải ảnh, video và tải động mô-đun lớn. Không có bằng chứng cần đổi định dạng ảnh, cài plugin hay nâng cấp thư viện. Giữ nguyên các thuộc tính SEO của bản minh họa và trạng thái `noindex, nofollow`.

## Kích thước đo được

Tổng byte của các tệp JavaScript duy nhất có `script src` trực tiếp trong HTML bản build Webpack. Không gồm mã nội tuyến, tải động, mã nén truyền qua mạng hoặc tác động của bộ nhớ đệm. Hai cột HTML dùng gzip của Node trên toàn tệp để thấy chi phí của chỉ mục tìm kiếm truyền qua React.

| URL | JS gốc (B) | JS mới (B) | Giảm (B) | HTML gzip gốc (B) | HTML gzip mới (B) |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 862580 | 810720 | 51860 | 14215 | 20507 |
| `/hub` | 855892 | 803100 | 52792 | 8478 | 14535 |
| `/tin-tuc` | 864092 | 811472 | 52620 | 20664 | 26216 |
| `/don-vi` | 881824 | 833800 | 48024 | 15890 | 21841 |
| `/tuyen-sinh` | 884658 | 838436 | 46222 | 14160 | 20261 |
| `/dich-vu` | 878642 | 831679 | 46963 | 16291 | 21935 |
| `/tim-kiem` | 851272 | 798703 | 52569 | 11436 | 17462 |
| `/co-so-vat-chat` | 859764 | 806733 | 53031 | 14604 | 20586 |
| `/tin-tuc/29698` | 852975 | 799937 | 53038 | 13136 | 19564 |

Lượng JS theo phép đo này giảm 46,2–53,0 kB mỗi trang mẫu. HTML gzip tăng khoảng 5,6–6,4 kB. Hai loại số liệu dùng cách đo khác nhau. Cần đo riêng trên mạng và thiết bị thực để kết luận thời gian tải hoặc tốc độ khung hình.

## Kiểm tra và giới hạn

| Hạng mục | Kết quả |
| --- | --- |
| Build trước và sau | Đều thành công với Node 24.24.0 và Next.js 16.5.3, tạo 163 URL công khai và 2 trang nội bộ. |
| Đường dẫn và HTML | Cùng danh sách 165 đường dẫn. Nội dung body và tập thẻ title, description, robots, canonical, icon khớp ở cả 165. Bỏ qua script, thứ tự các thẻ metadata và hậu tố tên lớp CSS Module do trình biên dịch tạo. |
| HTTP | 163/163 trang công khai và 77/77 tài nguyên tham chiếu trực tiếp trả về 200 trên localhost. Không có đích nội bộ chưa phân giải trong thuộc tính được kiểm tra. Không kiểm tra tính khả dụng từng máy chủ ngoài hoặc mọi URL do JS phát sinh. |
| Kiểm thử tự động | 7/7 bài đạt. Bao gồm tìm tiếng Việt, xếp hạng, liên kết danh bạ và ngành, ngày và slug, lịch thi riêng, bộ lọc, dịch vụ, 6 cơ sở, liên hệ và menu. |
| Tài nguyên và dữ liệu | Đọc được kích thước của 82 ảnh bao gồm SVG. Kiểm tra chữ ký MP4. 11 tệp JSON di chuyển giữ nguyên nội dung khi chuẩn hóa xuống dòng. Chưa kiểm tra từng khung video. |
| Hiển thị | Đo 163 trang × 8 khung nhìn CSS, tổng cộng 1.304 tổ hợp. Không phát hiện tràn ngang cấp trang, thiếu H1 có chiều rộng hoặc ảnh đã tải xong có kích thước tự nhiên bằng 0 tại thời điểm đo. Đã đo lại một khung 430 px vì trình duyệt chưa kịp đổi kích thước. |
| Đối chiếu trước và sau | Trang chủ, cổng và tin tức có 24 cặp đo khớp sau khi chờ cập nhật bố cục. Kiểm tra chiều cao tài liệu, kích thước, kiểu chữ và màu ở các phần tử chính. Có 48 ảnh chụp. Hoạt ảnh có thể ở các thời điểm khác nhau. Không khẳng định pixel giống tuyệt đối. |
| Tương tác | Đã cuộn trang giới thiệu, mở menu, chuyển sáng và tối rồi trả màu ban đầu, đổi mô hình 3D, dùng Escape và kiểm tra tiêu điểm, tìm nhanh “hoc phi”, tìm toàn trường “dao tao”, lọc theo mã UTHCCK01A và nhóm thí sinh, chọn Võ Oanh, phát và dừng hành trình, mở trang 2 kho tin, đọc bài 29683 và Back. Không thấy cảnh báo hay lỗi console/hydration trong các lượt kiểm tra này. |
| Tài nguyên trình duyệt | Thử vòng đời cảnh bằng bộ vẽ và DOM giả lập cho lỗi khung đầu, lỗi bất đồng bộ, rời khi biên dịch, rời khi đang chạy và hủy lặp. Không còn listener hoặc observer trong mô phỏng. Chưa đo bộ nhớ GPU, CLS, tốc độ khung hình và bộ nhớ dài hạn trên thiết bị thật. |
| Kiểm tra mã | `git diff --check` đạt. Dự án ban đầu không có lệnh test, lint hay cấu hình ESLint. Đã bổ sung test dùng Node. Chưa chạy lint. |

Các kích thước gồm 1920 × 1080, 1440 × 900, 1366 × 768, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844 và 360 × 800. Kích thước ảnh JPEG có thể nhỏ hơn khung CSS do trình duyệt trừ thanh cuộn. Bộ ảnh được lưu sau khi tách tính năng và trước khi gom liên hệ. Bản cuối đã qua đối chiếu HTML và đo lại bố cục. [Mở thư viện ảnh cục bộ](../deliverables/refactor/frames/index.html) trên máy thực hiện. Thư mục `deliverables/` nằm ngoài Git và Vercel.

**Điểm còn tồn tại.** Bản gốc lẫn bản mới đều trả thanh cuộn về vị trí đã mở bài, nhưng phân trang nội bộ về trang 1 khi bấm Back từ bài ở trang 2. Giữ hành vi hiện tại theo phạm vi bảo toàn chức năng. Vị trí phần ghim có thể được tính lại sau khi đổi kích thước. Kiểm tra cuộn và bàn phím mới bao phủ các luồng mẫu. Chưa thử đầy đủ trình đọc màn hình, cảm ứng thật, bật giảm chuyển động ở hệ điều hành hoặc đo mọi chuyển cảnh theo khung hình. Địa chỉ và ID đơn vị vẫn có một số phụ thuộc vị trí dữ liệu, được ghi tại [hướng dẫn nội dung](CONTENT.md).

## Cách chạy lại

Máy thực hiện có sẵn Node và thư viện trong `node_modules`. Các lệnh được gọi trực tiếp bằng Node vì npm không sẵn trong PATH. Trên máy khác xem [README](../README.md). Chạy từ gốc dự án.

```powershell
node --test tests/*.test.mjs
node node_modules/next/dist/bin/next build --webpack
node tests/check-build.mjs
node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3150
```

Mở PowerShell thứ hai tại cùng thư mục. Đối chiếu với bản gốc cục bộ khi dữ liệu và nội dung cần giữ nguyên.

```powershell
$env:CHECK_LOCAL_PORT = '3150'
node tests/check-build.mjs deliverables/refactor/before
```

Đối số cuối là thư mục chứa bản sao HTML theo đường dẫn từ `.next/server/app/` và `routes.json` sao từ `.next/prerender-manifest.json`. Tệp `sizes.json` tùy chọn lưu byte script theo từng đường dẫn. Nếu không có bản gốc, bỏ đối số thư mục. Khi đó chỉ kiểm tra liên kết, tài nguyên và HTTP nếu đã đặt biến cổng.

## Bảng tra di chuyển

87 tệp gốc có vị trí mới hoặc được chia theo trách nhiệm. Các tệp `page.jsx`, `layout.jsx` và `globals.css` ở nguyên đường dẫn. `styles/base-tokens.css` nhận biến từ CSS gốc. `config/contacts.js` tập hợp dữ liệu từ chân trang, tư vấn và tuyển sinh. Các bổ sung khác gồm `jsconfig.json`, hai tệp trong `tests/`, các hướng dẫn trong `docs/` và `AGENTS.md`. Các sổ nguồn tại thư mục gốc được sửa đường dẫn tham chiếu.

| Vị trí trước | Vị trí sau |
| --- | --- |
| `app/[slug]/TopicContent.jsx` | `features/topics/TopicContent.jsx`, `features/topics/topicConfig.js` |
| `app/[slug]/topics.css` | `features/topics/topics.css` |
| `app/archive.json` | `features/news/data/archive.json` |
| `app/articles.json` | `features/news/data/articles.json` |
| `app/content.js` | `data/site.js`, `config/endpoints.js`, `features/services/data/servicePaths.js`, `features/departments/data/partners.js`, `config/navigation.js` |
| `app/courses.js` | `features/admissions/data/courses.js` |
| `app/data.json` | `data/site.json` |
| `app/editorial.css` | `styles/editorial.css` |
| `app/guides.js` | `features/services/data/guides.js` |
| `app/history.css` | `features/homepage/history.css` |
| `app/hoi-tuyen-sinh/QuestionDraft.jsx` | `features/admissions/QuestionDraft.jsx` |
| `app/hoi-tuyen-sinh/consultation.css` | `features/admissions/consultation.css` |
| `app/hub.css` | `styles/hub.css` |
| `app/hub/bridge.js` | `graphics/scene/bridge.js` |
| `app/hub/gate.css` | `features/portal/gate.css`, `styles/portal-tokens.css` |
| `app/hub/modelLabels.js` | `graphics/scene/modelLabels.js` |
| `app/hub/models.js` | `graphics/scene/models.js` |
| `app/hub/scene.js` | `graphics/scene/scene.js` |
| `app/hub/utilityModels.js` | `graphics/scene/utilityModels.js` |
| `app/majors.json` | `features/admissions/data/majors.json` |
| `app/media.css` | `styles/media.css` |
| `app/motion.js` | `hooks/useTransitions.js` |
| `app/news-images.json` | `features/news/data/news-images.json` |
| `app/posts.js` | `features/news/data/posts.js`, `utils/date.js` |
| `app/records.js` | `features/search/searchIndex.js`, `features/news/data/headlines.js`, `features/departments/data/units.js`, `features/services/data/servicePaths.js`, `config/navigation.js`, `utils/text.js` |
| `app/story.css` | `features/homepage/story.css` |
| `app/tim-kiem/Finder.jsx` | `features/search/Finder.jsx`, `features/search/ranking.js` |
| `app/tin-tuc/Programme.jsx` | `features/news/Programme.jsx` |
| `app/tin-tuc/[slug]/NewsArticle.jsx` | `features/news/NewsArticle.jsx` |
| `app/tin-tuc/[slug]/article.module.css` | `features/news/article.module.css` |
| `app/tin-tuc/[slug]/exam.js` | `features/news/data/exam.js` |
| `app/tin-tuc/events.js` | `features/news/data/events.js` |
| `app/tin-tuc/front.css` | `features/news/front.css` |
| `app/tin-tuc/programme.css` | `features/news/programme.css` |
| `app/tokens.css` | `styles/tokens.css` |
| `app/topics.json` | `features/topics/topics.json` |
| `app/ui/Archive.jsx` | `features/news/NewsArchive.jsx` |
| `app/ui/Blueprint.jsx` | `components/ui/Blueprint.jsx` |
| `app/ui/BlueprintFooter.jsx` | `features/portal/BlueprintFooter.jsx` |
| `app/ui/BlueprintReveal.jsx` | `animations/BlueprintReveal.jsx` |
| `app/ui/Brand.jsx` | `components/ui/Brand.jsx` |
| `app/ui/CampusStories.jsx` | `features/campuses/CampusStories.jsx` |
| `app/ui/CampusTour.jsx` | `features/campuses/CampusTour.jsx` |
| `app/ui/CatalogTools.jsx` | `components/ui/CatalogTools.jsx` |
| `app/ui/Curtain.jsx` | `animations/Curtain.jsx` |
| `app/ui/Detail.jsx` | `components/layout/Detail.jsx` |
| `app/ui/Feeds.jsx` | `features/news/NewsShowcase.jsx`, `features/news/useFrontMotion.js`, `utils/date.js` |
| `app/ui/Guides.jsx` | `features/services/Guides.jsx` |
| `app/ui/History.jsx` | `features/homepage/History.jsx`, `features/homepage/storyContent.js` |
| `app/ui/Hub.jsx` | `features/portal/Hub.jsx`, `features/portal/usePortalSwipe.js`, `features/portal/usePortalScene.js` |
| `app/ui/HubChrome.jsx` | `components/layout/HubChrome.jsx` |
| `app/ui/Intro.jsx` | `features/homepage/Intro.jsx`, `features/homepage/StoryChapter.jsx`, `features/homepage/storyContent.js` |
| `app/ui/Lists.jsx` | `features/departments/DepartmentList.jsx` |
| `app/ui/Media.jsx` | `features/admissions/AdmissionsBanner.jsx`, `features/departments/PartnerDirectory.jsx` |
| `app/ui/Model.jsx` | `components/ui/Model.jsx` |
| `app/ui/Motion.jsx` | `animations/Motion.jsx` |
| `app/ui/Navigation.jsx` | `components/navigation/Navigation.jsx`, `components/navigation/Overlays.jsx`, `components/navigation/StoryMenu.jsx`, `components/ui/Icon.jsx`, `components/ui/Theme.jsx`, `features/search/QuickSearch.jsx` |
| `app/ui/NewsPager.jsx` | `features/news/NewsPager.jsx` |
| `app/ui/PortalHero.jsx` | `components/layout/PortalHero.jsx` |
| `app/ui/PortalMenu.jsx` | `components/navigation/PortalMenu.jsx` |
| `app/ui/Programs.jsx` | `features/admissions/Programs.jsx`, `features/admissions/data/courseCatalog.js` |
| `app/ui/Reading.jsx` | `components/layout/Reading.jsx` |
| `app/ui/Services.jsx` | `features/services/Services.jsx`, `features/services/data/serviceCards.js` |
| `app/ui/StoryTitle.jsx` | `features/homepage/StoryTitle.jsx` |
| `app/ui/TopicExplorers.jsx` | `features/topics/TopicExplorers.jsx` |
| `app/ui/Tuition.jsx` | `features/admissions/Tuition.jsx` |
| `app/ui/blueprint-footer.css` | `features/portal/blueprint-footer.css` |
| `app/ui/blueprint-reveal.css` | `animations/blueprint-reveal.css` |
| `app/ui/campus-stories.css` | `features/campuses/campus-stories.css` |
| `app/ui/campus.css` | `features/campuses/campus.css` |
| `app/ui/campusMap.js` | `graphics/map/campusMap.js` |
| `app/ui/campusRoute.json` | `graphics/map/campusRoute.json` |
| `app/ui/campuses.js` | `features/campuses/campuses.js` |
| `app/ui/catalog-pages.css` | `styles/catalog-pages.css` |
| `app/ui/catalog.json` | `features/services/data/catalog.json` |
| `app/ui/chapters.js` | `features/homepage/chapters.js` |
| `app/ui/detail.css` | `styles/detail.css` |
| `app/ui/drawBlueprint.js` | `animations/drawBlueprint.js` |
| `app/ui/historyWheel.js` | `features/homepage/historyWheel.js` |
| `app/ui/hubMotion.js` | `animations/hubMotion.js` |
| `app/ui/news-pages.css` | `features/news/news-pages.css` |
| `app/ui/portalLinks.js` | `components/navigation/portalLinks.js` |
| `app/ui/programs.json` | `features/admissions/data/programs.json` |
| `app/ui/tasks.css` | `styles/tasks.css` |
| `app/ui/useServices.js` | `features/services/useServices.js` |
| `app/unit-help.json` | `features/departments/data/unit-help.json` |
| `app/unit-info.json` | `features/departments/data/unit-info.json` |
