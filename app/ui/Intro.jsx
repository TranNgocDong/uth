import StoryTitle from "./StoryTitle";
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
            <div className="hero-caption">
              <span className="story-label">
                TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI TP.HCM · TỪ 1988
              </span>
              <StoryTitle
                as="h1"
                lines={["Kiến thức – Kỹ năng", "Sáng tạo – Hội nhập"]}
              />
              <p>
                Theo chân sinh viên UTH từ giảng đường đến buồng lái tàu biển và
                phòng điều độ đường sắt.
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
            <div className="story-copy col-span-12 flex flex-col gap-gutter-sm">
              <span className="story-label">Thương hiệu</span>
              <StoryTitle lines={["Dấu ấn UTH"]} />
              <p>
                Tên tiếng Anh của trường là University of Transport Ho Chi Minh
                City. UTH cũng là mã trường khi đăng ký xét tuyển đại học năm
                2026.
              </p>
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
              <span className="story-label">CON NGƯỜI UTH</span>
              <StoryTitle lines={["Sinh viên", "làm nghiên cứu"]} />
              <p>
                Năm sinh viên UTH xây dựng hệ thống chọn giờ khởi hành cho tàu
                thuyền ở Đồng bằng sông Cửu Long. Đề tài giành giải Ba Euréka
                2026.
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
              <span className="story-label">ĐÀO TẠO CHUYÊN MÔN</span>
              <StoryTitle lines={["Thực hành trên", "buồng lái mô phỏng"]} />
              <p>
                Sinh viên ngành Điều khiển tàu biển tập đọc hải đồ điện tử, điều
                động tàu và phối hợp với đồng đội.
              </p>
            </div>
          </article>

          <article
            className="exp-chapter grid grid-cols-12 gap-gutter-xl items-center"
            id="topic-05"
          >
            <div className="story-copy col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="story-label">KHOA HỌC &amp; CÔNG NGHỆ</span>
              <StoryTitle lines={["Mô phỏng", "đường sắt tốc độ cao"]} />
              <p>
                Sinh viên thực hành điều độ tàu và xử lý sự cố trong phòng mô
                phỏng trung tâm điều hành đường sắt.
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
              <span className="story-label">HỢP TÁC QUỐC TẾ</span>
              <StoryTitle lines={["Hợp tác với Hàn Quốc"]} />
              <p>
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
              <span className="story-label">ĐỜI SỐNG SINH VIÊN</span>
              <StoryTitle lines={["Ngày hội bóng đá sinh viên"]} />
              <p>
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
                <span className="story-label">CƠ SỞ VẬT CHẤT</span>
                <StoryTitle lines={["Hệ thống 6 cơ sở", "TP.HCM & Đồng Nai"]} />
                <p>
                  Ngoài năm giảng đường tại TP.HCM, UTH có khu thực hành rộng 20
                  ha ở xã Bình An, Đồng Nai, dành cho các ngành cơ khí ô tô,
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
              <span className="story-label">TIN TỨC &amp; DỊCH VỤ</span>
              <StoryTitle lines={["Cổng thông tin UTH"]} />
              <p>
                Tìm ngành học, đọc thông báo hoặc tra cứu danh bạ các đơn vị. Mở
                Cổng sinh viên để đăng ký học phần và xem lịch học.
              </p>
              <div className="experience-actions">
                <a className="experience-start" data-launch-hub="" href="/hub">
                  Mở cổng thông tin <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="experience-portal"
                  href="https://portal.ut.edu.vn/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Cổng sinh viên <ArrowUpRight size={17} aria-hidden="true" />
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
            <span className="story-label">UTH · TỪ 1988</span>
            <StoryTitle
              as="h1"
              lines={["Kiến thức – Kỹ năng", "Sáng tạo – Hội nhập"]}
            />
            <p>Khám phá Trường Đại học Giao thông vận tải TP.HCM.</p>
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
              <span className="story-label">THƯƠNG HIỆU</span>
              <StoryTitle lines={["Dấu ấn UTH"]} />
              <p>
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
              <span className="story-label">CON NGƯỜI UTH</span>
              <StoryTitle lines={["Sinh viên", "làm nghiên cứu"]} />
              <p>
                Năm sinh viên UTH đoạt giải Ba Euréka 2026 với đề tài chọn giờ
                khởi hành cho tàu thuyền.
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
              <span className="story-label">ĐÀO TẠO &amp; CÔNG NGHỆ</span>
              <StoryTitle lines={["Từ hàng hải", "đến đường sắt"]} />
              <p>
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
              <span className="story-label">QUỐC TẾ &amp; SINH VIÊN</span>
              <StoryTitle lines={["Ngày hội bóng đá sinh viên"]} />
              <p>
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
              <span className="story-label">CƠ SỞ VẬT CHẤT</span>
              <StoryTitle lines={["Hệ thống 6 cơ sở", "TP.HCM & Đồng Nai"]} />
              <p>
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
              <span className="story-label">TIN TỨC &amp; DỊCH VỤ</span>
              <StoryTitle lines={["Cổng thông tin UTH"]} />
              <a className="experience-start" data-launch-hub="" href="/hub">
                Mở cổng thông tin
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
