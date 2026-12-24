import CampusTour from "./CampusTour";
import { History } from "./History";
import { Brand } from "./Brand";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Menu,
} from "lucide-react";
import { portal } from "../content";

function BannerControls() {
  return (
    <>
      <a
        className="experience-brand"
        href="#exp-hero"
        aria-label="UTH · Về đầu trang giới thiệu"
      >
        <Brand />
      </a>
      <button
        type="button"
        className="experience-menu"
        data-story-menu=""
        aria-haspopup="dialog"
        aria-controls="uth-overlay"
      >
        Menu <Menu size={19} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </>
  );
}
function HeroActions({ mobile = false }) {
  return (
    <div className="experience-actions">
      <a
        className="experience-start"
        href="/hub"
        data-launch-hub=""
        id={mobile ? undefined : "start-hub-btn"}
      >
        Cổng thông tin <ArrowRight size={18} aria-hidden="true" />
      </a>
      <button
        type="button"
        data-film=""
        id={mobile ? undefined : "watch-film-btn"}
      >
        <CirclePlay size={22} strokeWidth={1.65} aria-hidden="true" /> Xem phim
        giới thiệu
      </button>
      {!mobile && (
        <a href={portal} target="_blank" rel="noopener noreferrer">
          Cổng sinh viên <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
function ExploreLink() {
  return (
    <a className="experience-explore" href="#topic-01">
      <ArrowDown size={17} aria-hidden="true" /> Cuộn khám phá
    </a>
  );
}
export function DesktopIntro() {
  return (
    <div
      className="min-h-[1024px] bg-light-on-tertiary-container text-light-on-primary desktop-only"
      id="uth-experience"
    >
      <div className="story-stage">
        <BannerControls />

        <section
          className="relative min-h-[1024px] flex items-center overflow-hidden"
          id="exp-hero"
        >
          <div className="story-photo absolute inset-0">
            <img
              alt="Khuôn viên Trường Đại học Giao thông vận tải TP.HCM"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              decoding="async"
              fetchPriority="high"
              src="/uth/7.webp"
            />
            <div className="absolute inset-0 bg-linear-to-r from-light-on-tertiary-container/95 via-light-on-tertiary-container/75 to-light-on-tertiary-container/40"></div>
          </div>
          <div className="story-copy relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
            <div className="flex flex-col gap-gutter-md max-w-4xl">
              <span className="font-mono text-mono-md text-accent tracking-widest">
                TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM · TỪ 1988
              </span>
              <h1 className="font-display text-display-lg text-light-on-primary leading-none">
                Kiến thức – Kỹ năng
                <br />
                Sáng tạo – Hội nhập
              </h1>
              <p className="font-body text-body-lg text-light-on-primary/85 max-w-2xl">
                Khám phá cách sinh viên UTH tập điều khiển tàu biển, điều độ tàu
                hỏa và nghiên cứu giao thông.
              </p>
              <HeroActions />
              <ExploreLink />
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-20">
          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-01"
          >
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/5.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-md text-accent">
                  NHẬN DIỆN THƯƠNG HIỆU UTH
                </span>
                <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                  Dấu ấn UTH
                </h2>
                <p className="font-body text-body-lg text-light-on-primary/80">
                  UTH là tên viết tắt của Trường Đại học Giao thông vận tải
                  TP.HCM. Khi đăng ký xét tuyển đại học năm 2026, thí sinh dùng
                  mã trường UTH.
                </p>
              </div>
              <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-gutter-md">
                <div className="p-6 rounded-xl bg-light-primary-container border border-light-on-primary/15 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-accent">
                    TRIẾT LÝ GIÁO DỤC
                  </span>
                  <h3 className="font-title text-title-lg">
                    Kiến thức – Kỹ năng – Sáng tạo – Hội nhập
                  </h3>
                </div>
                <div className="p-6 rounded-xl bg-light-primary-container border border-light-on-primary/15 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-md text-accent">
                    TÊN TIẾNG ANH
                  </span>
                  <h3 className="font-title text-title-lg">
                    University of Transport Ho Chi Minh City
                  </h3>
                </div>
              </div>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-02"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Hai sinh viên UTH thực hành với thiết bị trong phòng thí nghiệm"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/4.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                CON NGƯỜI UTH
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Sinh viên làm nghiên cứu
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Một nhóm năm sinh viên UTH xây dựng hệ thống chọn giờ khởi hành
                cho tàu thuyền ở Đồng bằng sông Cửu Long. Đề tài giành giải Ba
                Euréka 2026.
              </p>
            </div>
          </article>

          <History />

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-04"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Thực hành điều khiển tàu biển trên buồng lái mô phỏng tại UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/3.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                ĐÀO TẠO CHUYÊN MÔN
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Thực hành trên buồng lái mô phỏng
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Sinh viên chuyên ngành Điều khiển tàu biển tập đọc hải đồ điện
                tử, điều động tàu và phối hợp với đồng đội trên buồng lái mô
                phỏng.
              </p>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-05"
          >
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                KHOA HỌC &amp; CÔNG NGHỆ
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Mô phỏng đường sắt tốc độ cao
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Trong phòng mô phỏng, sinh viên thực hành điều độ tàu và xử lý
                sự cố như tại một trung tâm điều hành đường sắt tốc độ cao.
              </p>
            </div>
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Nghiên cứu và mô phỏng đường sắt tốc độ cao tại UTH"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/lab.avif"
              />
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-06"
          >
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Đại diện UTH làm việc với Tổng Lãnh sự quán Hàn Quốc tại TP.HCM"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/uth-korea.webp"
              />
            </div>
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                HỢP TÁC QUỐC TẾ
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Hợp tác với Hàn Quốc
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Tháng 4/2026, UTH và Tổng Lãnh sự quán Hàn Quốc tại TP.HCM trao
                đổi về cơ hội hợp tác nghiên cứu kỹ thuật tàu thủy và công nghệ
                đường sắt.
              </p>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-07"
          >
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-md text-accent">
                ĐỜI SỐNG SINH VIÊN
              </span>
              <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                Ngày hội bóng đá sinh viên
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/80">
                Trên sân bóng số 70 Tô Ký, sinh viên UTH biểu diễn chào mừng 24
                đội bóng với 360 cầu thủ tham dự mùa giải 2026.
              </p>
            </div>
            <div className="story-photo col-span-12 lg:col-span-7">
              <img
                alt="Sinh viên biểu diễn tại lễ khai mạc Giải bóng đá sinh viên UTH 2026"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/uth-students.webp"
              />
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-08"
          >
            <div className="story-photo col-span-12">
              <img
                alt="Mặt tiền giảng đường Trường Đại học Giao thông vận tải TP.HCM"
                className="w-full h-80 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/2.webp"
              />
            </div>
            <div className="story-copy col-span-12 flex flex-col gap-gutter-sm">
              <div className="campus-caption">
                <span className="font-mono text-mono-md text-accent">
                  CƠ SỞ VẬT CHẤT
                </span>
                <h2 className="font-headline text-display-md text-light-on-primary leading-tight">
                  Hệ thống 6 cơ sở TP.HCM &amp; Đồng Nai
                </h2>
                <p className="font-body text-body-lg text-light-on-primary/80">
                  Ngoài năm giảng đường tại TP.HCM, UTH có khu thực hành rộng 20
                  ha ở xã Bình An, Đồng Nai, dành cho các ngành như cơ khí ô tô,
                  logistics và đường sắt tốc độ cao.
                </p>
              </div>
              <CampusTour />
            </div>
          </article>

          <article
            className="p-10 rounded-xl bg-light-primary-container border border-accent/40 text-center flex flex-col items-center gap-gutter-md"
            id="topic-09"
          >
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/7.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                TIN TỨC &amp; DỊCH VỤ
              </span>
              <h2 className="font-display text-display-md text-light-on-primary leading-tight">
                Cổng thông tin UTH
              </h2>
              <p className="font-body text-body-lg text-light-on-primary/85 max-w-2xl">
                Tìm ngành học, đọc thông báo hoặc tra cứu danh bạ các đơn vị. Mở
                Cổng sinh viên để đăng ký học phần và xem lịch học.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
                <a
                  className="inline-flex items-center gap-gutter-sm px-8 py-4 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg hover:opacity-95 transition-transform active:scale-95"
                  data-launch-hub=""
                  href="/hub"
                >
                  <span>Mở cổng thông tin</span>
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-[20px]"
                  >
                    arrow_forward
                  </span>
                </a>
                <a
                  className="inline-flex items-center gap-gutter-xs px-6 py-4 rounded-full border border-light-on-primary/35 text-light-on-primary font-label text-label-lg hover:border-accent transition-colors"
                  href="https://portal.ut.edu.vn/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span>Cổng sinh viên</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
export function MobileIntro() {
  return (
    <div
      className="min-h-[884px] bg-light-on-tertiary-container text-light-on-primary mobile-only"
      id="m-experience"
    >
      <div className="story-stage">
        <BannerControls />

        <section
          className="relative min-h-[689px] flex items-end overflow-hidden"
          id="m-hero"
        >
          <div className="story-photo absolute inset-0">
            <img
              alt="Khuôn viên UTH"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
              decoding="async"
              fetchPriority="high"
              src="/uth/7.webp"
            />
            <div className="absolute inset-0 bg-linear-to-t from-light-on-tertiary-container via-light-on-tertiary-container/70 to-transparent"></div>
          </div>
          <div className="story-copy relative z-10 px-4 py-10 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-accent">
              UTH · TỪ 1988
            </span>
            <h1 className="font-display text-display-lg-mobile text-light-on-primary leading-tight">
              Kiến thức – Kỹ năng
              <br />
              Sáng tạo – Hội nhập
            </h1>
            <p className="font-body text-body-md text-light-on-primary/85">
              Khám phá Trường Đại học Giao thông vận tải TP.HCM.
            </p>
            <HeroActions mobile />
            <ExploreLink />
          </div>
        </section>

        <div className="px-4 py-10 flex flex-col gap-10">
          <article className="flex flex-col gap-gutter-xs" id="m-topic-01">
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/5.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                NHẬN DIỆN THƯƠNG HIỆU
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Dấu ấn UTH
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                UTH là tên viết tắt của trường, đồng thời là mã trường khi đăng
                ký xét tuyển đại học năm 2026.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-02">
            <div className="story-photo contents">
              <img
                alt="Hai sinh viên UTH thực hành với thiết bị trong phòng thí nghiệm"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/4.webp"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                CON NGƯỜI UTH
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Sinh viên làm nghiên cứu
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Nhóm năm sinh viên UTH đoạt giải Ba Euréka 2026 với đề tài chọn
                giờ khởi hành cho tàu thuyền.
              </p>
            </div>
          </article>
          <History mobile />
          <article className="flex flex-col gap-gutter-sm" id="m-topic-04">
            <div className="story-photo contents">
              <img
                alt="Phòng mô phỏng điều khiển và khai thác đường sắt tốc độ cao tại UTH"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/lab.avif"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                ĐÀO TẠO &amp; CÔNG NGHỆ
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Từ hàng hải đến đường sắt
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Sinh viên tập điều động tàu biển trên buồng lái mô phỏng và học
                điều độ tàu tại phòng mô phỏng đường sắt tốc độ cao.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-06">
            <div className="story-photo contents">
              <img
                alt="Sinh viên biểu diễn tại lễ khai mạc Giải bóng đá sinh viên UTH 2026"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/uth-students.webp"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                QUỐC TẾ &amp; SINH VIÊN
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Ngày hội bóng đá sinh viên
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Trên sân bóng số 70 Tô Ký, 24 đội với 360 cầu thủ đã góp mặt tại
                Giải bóng đá sinh viên UTH 2026.
              </p>
            </div>
          </article>
          <article className="flex flex-col gap-gutter-sm" id="m-topic-08">
            <div className="story-photo contents">
              <img
                alt="Mặt tiền giảng đường Trường Đại học Giao thông vận tải TP.HCM"
                className="w-full h-44 object-cover rounded-xl border border-light-on-primary/20"
                decoding="async"
                loading="lazy"
                src="/uth/2.webp"
              />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                CƠ SỞ VẬT CHẤT
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Hệ thống 6 cơ sở TP.HCM &amp; Đồng Nai
              </h2>
              <p className="font-body text-body-md text-light-on-primary/80">
                Từ năm giảng đường tại TP.HCM đến khu thực hành rộng 20 ha ở xã
                Bình An, Đồng Nai.
              </p>
              <CampusTour />
            </div>
          </article>
          <article
            className="p-6 rounded-xl bg-light-primary-container border border-accent/40 text-center flex flex-col items-center gap-gutter-sm"
            id="m-topic-09"
          >
            <div className="story-photo story-extra" aria-hidden="true">
              <img src="/uth/7.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <div className="story-copy contents">
              <span className="font-mono text-mono-md text-accent">
                TIN TỨC &amp; DỊCH VỤ
              </span>
              <h2 className="font-headline text-headline-lg-mobile">
                Cổng thông tin UTH
              </h2>
              <a
                className="w-full py-3 rounded-full bg-accent text-light-on-tertiary-container font-label text-label-lg"
                data-launch-hub=""
                href="/hub"
              >
                Mở cổng thông tin
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
