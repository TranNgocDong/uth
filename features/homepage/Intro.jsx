import StoryTitle from "./StoryTitle";
import { StoryChapter } from "./StoryChapter";
import { STORIES } from "./storyContent";
import { History } from "./History";
import { Brand } from "@/components/ui/Brand";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CirclePlay,
  Menu,
} from "lucide-react";
import { portal } from "@/config/endpoints";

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
          <StoryChapter story={STORIES.brand} />

          <StoryChapter story={STORIES.people} />

          <History />

          <StoryChapter story={STORIES.training} />

          <StoryChapter story={STORIES.research} />

          <StoryChapter story={STORIES.international} />

          <StoryChapter story={STORIES.students} />

          <StoryChapter story={STORIES.campuses} campuses />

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
                  href={portal}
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
          <StoryChapter story={STORIES.brand} mobile />
          <StoryChapter story={STORIES.people} mobile />
          <History mobile />
          <StoryChapter story={STORIES.training} mobile />
          <StoryChapter story={STORIES.international} mobile />
          <StoryChapter story={STORIES.campuses} mobile campuses />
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
