"use client";
import { usePageMotion, useBanner, useSwap, useTabIndicator } from "./motion";
import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import archive from "./archive.json";
import { FaFacebook, FaYoutube, FaRss } from "react-icons/fa6";
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Menu,
  X,
  GraduationCap,
  ExternalLink,
  Phone,
  Mail,
  MapPin,
  Globe,
} from "lucide-react";
import {
  links,
  slides,
  portal,
  admissions,
  app,
  services,
  menus,
  groups,
  orgs,
  addresses,
} from "./content";

const name = "TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI THÀNH PHỐ HỒ CHÍ MINH";
const motto = "Triết lý giáo dục: Kiến thức – Kỹ năng – Sáng tạo – Hội nhập";
const clean = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d");
function Logo({ footer = false }) {
  return (
    <a
      className={
        footer
          ? "flex flex-col items-start sm:flex-row sm:items-center gap-4 sm:gap-6 w-fit"
          : "row !gap-4"
      }
      href="#top"
      aria-label={name}
    >
      <img
        src="/uth-logo.png"
        alt="UTH"
        width="2048"
        height="390"
        className={
          footer
            ? "w-56 max-w-full shrink-0 bg-white px-2 py-2 rounded-md"
            : "w-48 max-w-full shrink-0 sm:w-40 xl:w-52 h-auto"
        }
      />
      <div
        className={footer ? "" : "hidden sm:block border-l border-line pl-4"}
      >
        <div
          className={
            "display text-xs md:text-[17px] " +
            (footer ? "footer-name" : "text-brand")
          }
        >
          {footer ? (
            <>
              TRƯỜNG ĐẠI HỌC GIAO THÔNG VẬN TẢI{" "}
              <span>THÀNH PHỐ HỒ CHÍ MINH</span>
            </>
          ) : (
            name
          )}
        </div>
        {footer && (
          <p className="mt-1.5 font-normal text-white text-balance">{motto}</p>
        )}
      </div>
    </a>
  );
}
function ThemeToggle() {
  const [teal, setTeal] = useState(false);
  useEffect(() => {
    setTeal(document.documentElement.dataset.theme === "teal");
  }, []);
  function switchTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "teal" ? "cobalt" : "teal";
    root.dataset.theme = next;
    setTeal(next === "teal");
    try {
      localStorage.setItem("uth-theme", next);
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }
  return (
    <button
      type="button"
      aria-label="Đổi màu giao diện"
      aria-pressed={teal}
      title={teal ? "Trở về xanh cobalt" : "Chuyển sang teal và cam ấm"}
      onClick={switchTheme}
      className="row border border-line rounded-full p-2 xl:pr-3 text-brand bg-mist hover:border-brand text-xs"
    >
      <span className="theme-swatch size-5 rounded-full" aria-hidden="true" />
      <span className="hidden xl:inline">Đổi màu</span>
    </button>
  );
}
function Header() {
  const [open, set] = useState(-1),
    [mobile, toggle] = useState(false),
    [q, query] = useState("");
  const desktopMouse = (event) =>
    event.pointerType === "mouse" &&
    window.matchMedia("(min-width: 64rem)").matches;
  const close = () => {
    set(-1);
    toggle(false);
    query("");
  };
  const results = q.trim()
    ? [...services, ...links, ...archive.news, ...archive.notices].filter(
        ([n, u], i, a) =>
          clean(n).includes(clean(q.trim())) &&
          a.findIndex(([k, v]) => v === u) === i,
      )
    : [];
  return (
    <>
      <div
        id="top"
        tabIndex={-1}
        className="bg-brand text-white text-xs font-semibold outline-none"
      >
        <div className="wrap between py-2">
          <span className="hidden md:block">{motto}</span>
          <div className="row !gap-4 max-md:w-full max-md:justify-between">
            <a href={admissions}>Tuyển sinh</a>
            <div className="row rounded-full bg-sea p-1 pr-3">
              <span className="bg-white text-brand rounded-full px-2 py-0.5">
                VN
              </span>
              <a href="https://ut.edu.vn/en/">EN</a>
            </div>
            <a className="portal-cta pill bg-white text-brand" href={portal}>
              <GraduationCap size={17} />
              Cổng sinh viên
            </a>
          </div>
        </div>
      </div>
      <header
        className="bg-white sticky top-0 z-40 border-b border-line"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        <div className="wrap between py-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <Logo />
          </div>
          <ThemeToggle />
          <button
            aria-label="Menu"
            aria-expanded={mobile}
            className="lg:hidden text-brand p-2"
            onClick={() => {
              close();
              toggle(!mobile);
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <form
            role="search"
            className={
              "relative w-full lg:w-72 lg:flex " + (mobile ? "flex" : "hidden")
            }
            onSubmit={(e) => {
              e.preventDefault();
              if (q.trim() && results.length) location.href = results[0][1];
            }}
          >
            <input
              aria-label="Tìm kiếm thông tin"
              type="search"
              value={q}
              onChange={(e) => {
                set(-1);
                query(e.target.value);
              }}
              placeholder="Tìm kiếm thông tin..."
              className="w-full bg-mist border border-line px-4 py-2.5 rounded-l-md"
            />
            <button
              aria-label="Tìm kiếm"
              className="px-4 bg-brand text-white rounded-r-md"
            >
              <Search size={19} />
            </button>
            {q.trim() && (
              <div
                data-lenis-prevent
                className="panel absolute top-full right-0 w-full lg:w-96 z-50 max-h-[50vh] overflow-auto shadow-xl p-2"
              >
                {results.length ? (
                  results.map(([n, u]) => (
                    <a className="block p-3 menu-link" key={u} href={u}>
                      {n}
                    </a>
                  ))
                ) : (
                  <p className="p-3">Không tìm thấy kết quả phù hợp.</p>
                )}
              </div>
            )}
          </form>
        </div>
        <nav
          data-mobile={mobile}
          onPointerLeave={(event) => {
            if (desktopMouse(event)) set(-1);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) set(-1);
          }}
          className={
            "bg-mist border-t border-line relative max-lg:max-h-[60vh] max-lg:overflow-auto lg:block " +
            (mobile ? "" : "hidden")
          }
        >
          <div className="wrap lg:flex justify-between text-brand font-semibold">
            {menus.map(([n, start, end], i) => (
              <div
                key={n}
                className="lg:relative"
                onPointerEnter={(event) => {
                  if (desktopMouse(event) && !q.trim()) set(end ? i : -1);
                }}
              >
                {end ? (
                  <>
                    <button
                      className="row py-3.5 nav-action w-full"
                      aria-expanded={i === open}
                      onClick={(event) => {
                        query("");
                        set(
                          open === i && !desktopMouse(event.nativeEvent)
                            ? -1
                            : i,
                        );
                      }}
                    >
                      {n}
                      <ChevronDown
                        size={16}
                        className={i === open ? "rotate-180" : ""}
                      />
                    </button>
                    <div
                      data-closed={i !== open}
                      inert={i !== open}
                      data-lenis-prevent
                      data-dropdown
                      className={
                        "lg:absolute lg:top-full lg:w-max lg:min-w-56 lg:max-w-80 bg-white lg:rounded-b-lg lg:shadow-lg lg:border lg:border-line max-h-[min(65dvh,calc(100dvh-12rem))] overflow-y-auto overscroll-contain " +
                        (i >= 5 ? "lg:right-0" : "lg:left-0")
                      }
                    >
                      <div className="grid grid-cols-1 p-1.5">
                        {i === 7 && (
                          <a
                            className="p-3 menu-link rounded-md"
                            href="#services"
                            onClick={close}
                          >
                            Tất cả tiện ích
                          </a>
                        )}
                        {links.slice(start, end).map(([label, url], j) => (
                          <a
                            key={label}
                            style={{ "--delay": Math.min(j, 5) * 26 + "ms" }}
                            href={url}
                            className="p-3 menu-link rounded-md"
                          >
                            {label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <a className="block py-3.5 nav-action" href={links[start][1]}>
                    {n}
                  </a>
                )}
              </div>
            ))}
          </div>
        </nav>
      </header>
      {(open >= 0 || mobile || q.trim()) && (
        <button
          aria-label="Đóng"
          className="fixed inset-0 z-30 bg-black/20"
          onClick={close}
        />
      )}
    </>
  );
}
function Arrows({ change, label, children }) {
  return (
    <div className="row">
      {[-1, 1].map((dir) => (
        <div className="row" key={dir}>
          {dir === 1 && children}
          <button
            className="pager"
            aria-label={label + (dir === 1 ? " tiếp theo" : " trước")}
            onClick={() => change(dir)}
          >
            {dir === 1 ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
          </button>
        </div>
      ))}
    </div>
  );
}
function useSlidePause() {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return [
    hover || focus || touching || reduced,
    {
      onPointerEnter: (e) => setHover(e.pointerType === "mouse"),
      onPointerLeave: () => setHover(false),
      onFocus: (e) => setFocus(e.target.matches(":focus-visible")),
      onBlur: () => setFocus(false),
      onTouchStartCapture: () => setTouching(true),
      onTouchEndCapture: () => setTouching(false),
      onTouchCancelCapture: () => setTouching(false),
    },
  ];
}

function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, pauseEvents] = useSlidePause();
  const touch = useRef(null);
  const banner = useBanner(index, slides.length);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      if (
        !document.hidden &&
        banner.current?.getBoundingClientRect().bottom > 0
      )
        setIndex((i) => (i + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [paused, banner]);
  function choose(i) {
    setIndex((i + slides.length) % slides.length);
  }
  return (
    <section aria-label="Banner UTH" className="bg-brand text-white">
      <h1 className="sr-only">{name}</h1>
      <div
        className="max-w-7xl mx-auto md:px-6 md:py-5"
        {...pauseEvents}
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - touch.current;
          if (touch.current !== null && Math.abs(delta) > 45)
            choose(index + (delta < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
        <div
          ref={banner}
          className="hero-window relative aspect-[25/8] overflow-hidden md:rounded-md"
        >
          {slides.map((slide, i) => (
            <div
              key={slide.img}
              hidden={i !== 0}
              aria-hidden={index !== i}
              className="hero-slide absolute inset-0 overflow-hidden"
            >
              <img
                decoding="async"
                src={slide.img}
                alt={slide.title}
                fetchPriority={i === 0 ? "high" : "low"}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir < 0 ? "Banner trước" : "Banner tiếp theo"}
              onClick={() => choose(index + dir)}
              className={
                "absolute top-1/2 -translate-y-1/2 bg-black/35 hover:bg-black/60 grid place-items-center w-6 h-10 md:w-10 md:h-16 " +
                (dir < 0 ? "left-0 rounded-r" : "right-0 rounded-l")
              }
            >
              {dir < 0 ? <ChevronLeft /> : <ChevronRight />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
const news = [
  [60, 0, "Thể thao", "16/12"],
  [61, 1, "Học thuật", "16/12"],
  [62, 2, "Hàng hải", "16/12"],
  [64, 3, "Nghiên cứu", "14/12"],
];
const moreNews = [links[63], ...archive.news];
const notices = [...links.slice(66, 73), ...archive.notices];
const noticeDates = ["18/12", "11/12", "06/12", "27/11", "23/11", "21/11"];

function Feed({ notice = false }) {
  const [page, set, feedRef] = useSwap("feed");
  const title = notice ? "Thông báo mới" : "Tin tức – Sự kiện";
  const featuredPages = Math.ceil(news.length / 2);
  const pages = notice
    ? Math.ceil(notices.length / 3)
    : featuredPages + Math.ceil(moreNews.length / 5);
  const start = (page - featuredPages) * 5;
  return (
    <section
      id={notice ? "thong-bao" : "tin-tuc"}
      aria-label={title}
      className={notice ? "lg:col-span-5" : "lg:col-span-7"}
    >
      <div className="between mb-5 flex-wrap">
        <h2>{title}</h2>
        <div className="row text-xs">
          <button
            className="pager text-brand disabled:opacity-35 disabled:cursor-default"
            aria-label={title + " trang trước"}
            disabled={!page}
            onClick={() => set(page - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          <select
            className="panel px-2 h-8 text-brand font-semibold cursor-pointer"
            aria-label={"Chọn trang " + title}
            value={page}
            onChange={(e) => set(Number(e.target.value))}
          >
            {Array.from({ length: pages }, (_, k) => (
              <option key={k} value={k}>
                {k + 1} / {pages}
              </option>
            ))}
          </select>
          <button
            className="pager text-brand disabled:opacity-35 disabled:cursor-default"
            aria-label={title + " trang sau"}
            disabled={page === pages - 1}
            onClick={() => set(page + 1)}
          >
            <ChevronRight size={16} />
          </button>
          <a className="link row ml-2" href={links[notice ? 73 : 65][1]}>
            Xem thêm <ArrowRight size={14} />
          </a>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">
        {title}, trang {page + 1} trên {pages}
      </span>
      <div ref={feedRef} className="motion-box">
        <div key={page}>
          {notice ? (
            <div className="grid gap-3">
              {notices.slice(3 * page, 3 * page + 3).map(([n, u], i) => (
                <a key={u} href={u} className="panel p-4 hover:border-brand">
                  <div className="between">
                    {noticeDates[page * 3 + i] && (
                      <time className="meta">
                        {noticeDates[page * 3 + i]}/2026
                      </time>
                    )}
                    <span className="text-xs px-2 bg-mist rounded text-brand">
                      Thông báo
                    </span>
                  </div>
                  <h3 className="my-2 text-base">{n}</h3>
                  <span className="link row text-xs">
                    {u.endsWith(".pdf")
                      ? "Tài liệu đính kèm (PDF)"
                      : "Xem chi tiết"}
                    <ArrowRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          ) : page >= featuredPages ? (
            <div className="grid gap-3">
              {moreNews.slice(start, start + 5).map(([headline, url], i) => (
                <a
                  href={url}
                  key={url}
                  className="panel flex items-center gap-3 p-4 hover:border-brand"
                >
                  <span
                    className="grid place-items-center shrink-0 size-9 rounded-full bg-mist text-brand font-bold text-sm"
                    aria-hidden="true"
                  >
                    {String(news.length + start + i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base">{headline}</h3>
                  <ArrowUpRight size={18} className="ml-auto text-brand" />
                </a>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {news
                .slice(page * 2, page * 2 + 2)
                .map(([id, pic, tag, date]) => (
                  <a
                    key={id}
                    href={links[id][1]}
                    className="panel overflow-hidden hover:border-brand flex flex-col"
                  >
                    <div className="news-image h-44 overflow-hidden">
                      <img
                        decoding="async"
                        loading="lazy"
                        src={"/uth" + pic + ".webp"}
                        alt=""
                        className="h-44 object-cover w-full"
                      />
                    </div>
                    <div className="p-4 flex flex-col gap-3 flex-1">
                      <div className="between">
                        <b className="text-brand uppercase text-xs">{tag}</b>
                        <time className="meta">{date}/2026</time>
                      </div>
                      <h3 className="text-lg">{links[id][0]}</h3>
                      <p className="text-muted">
                        {
                          [
                            "Thành tích của đoàn sinh viên UTH tại đấu trường thể thao khu vực.",
                            "Nhìn lại hành trình tranh tài của các đội tuyển lập trình UTH.",
                            "Góc nhìn của chuyên gia quốc tế về phát triển hàng hải bền vững.",
                            "Những kết quả nổi bật của sinh viên tại giải thưởng nghiên cứu khoa học.",
                          ][pic]
                        }
                      </p>
                      <span className="link row mt-auto pt-3">
                        Xem chi tiết <ArrowRight size={16} />
                      </span>
                    </div>
                  </a>
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
function Services() {
  const [filter, set, serviceRef] = useSwap("services");
  const visible = services.filter(
    ([, , , group]) => !filter || group === filter,
  );
  return (
    <section id="services" className="bg-brand text-white pad">
      <div className="wrap">
        <span className="tag">Hệ sinh thái số UTH</span>
        <h2 className="mt-3 mb-2 md:text-[34px] font-bold">
          Tiện ích và dịch vụ truy cập nhanh
        </h2>
        <div className="between flex-wrap mb-8">
          <p className="text-slate-200">
            Kết nối trực tiếp đến hệ thống đào tạo, tra cứu văn bằng và dịch vụ
            sinh viên UTH.
          </p>
          <div className="grid grid-cols-2 w-full sm:w-auto sm:flex gap-1 bg-sea p-1 rounded-2xl sm:rounded-full text-xs">
            {[
              "Tất cả (14)",
              "Sinh viên",
              "Đào tạo & Tuyển sinh",
              "Tra cứu & Nội bộ",
            ].map((n, k) => (
              <button
                key={k}
                onClick={() => set(k)}
                aria-pressed={filter === k}
                className="pill !px-3 service-filter"
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div ref={serviceRef} className="motion-box">
          <div key={filter} className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 grid sm:grid-cols-6 auto-rows-fr gap-3">
              {visible.map(([n, url, Icon], k) => (
                <a
                  key={n}
                  href={url}
                  className={
                    "service-item between min-h-16 px-3 py-2 rounded-full font-semibold bg-sea " +
                    (visible.length === 4 || k < 2
                      ? "sm:col-span-3"
                      : "sm:col-span-2")
                  }
                >
                  <div className="row">
                    <span className="p-2 rounded-full bg-brand text-white">
                      <Icon size={20} />
                    </span>
                    <span>
                      {n}
                      {!filter && k < 2 && (
                        <small className="block text-xs font-normal">
                          {k
                            ? "Đại học & Sau đại học"
                            : "Đăng ký học phần & học phí"}
                        </small>
                      )}
                    </span>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            <a
              href={app}
              className={
                "panel text-center text-brand mx-auto w-full flex items-center justify-center " +
                (filter ? "gap-3 p-3 max-w-sm" : "flex-col p-5 max-w-sm")
              }
            >
              {!filter && (
                <b className="text-muted text-xs uppercase">APP UTH Di động</b>
              )}
              <img
                loading="lazy"
                src="/app.svg"
                width="156"
                height="156"
                className={filter ? "w-28 max-w-[48%] h-auto" : "mx-auto my-2"}
                alt="QR tải ứng dụng UTH"
              />
              <div>
                <h3 className={filter ? "text-base mb-2" : "text-lg"}>
                  {filter ? "APP UTH" : "Mã QR ứng dụng UTH"}
                </h3>
                {!filter && (
                  <p className="text-muted mt-2 mb-4 text-sm">
                    Quét mã để cài đặt APP UTH trên điện thoại
                  </p>
                )}
                <span
                  className={
                    "pill bg-brand text-white " +
                    (filter ? "text-xs !px-3" : "")
                  }
                >
                  {filter ? "Tải app" : "Tải trực tiếp APP UTH"}{" "}
                  <ArrowRight size={16} />
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function DirectoryLogo({ id, large = false }) {
  return (
    <span className={large ? "partner-logo" : "directory-logo"} data-logo={id}>
      <img src={`/logos/${id}.png`} alt="" decoding="async" loading="lazy" />
    </span>
  );
}
function Directory() {
  const [strip, carousel] = useEmblaCarousel({ loop: true, align: "start" }, [
    AutoScroll({
      speed: 0.5,
      playOnInit: false,
      startDelay: 0,
      stopOnInteraction: false,
      breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
    }),
  ]);
  const [tab, set, groupRef] = useSwap("links");
  const tabs = useTabIndicator(tab);
  const inView = useRef(false);
  useEffect(() => {
    if (!carousel) return;
    const sync = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const plugin = carousel.plugins().autoScroll;
      if (inView.current && !document.hidden) plugin.play();
      else plugin.stop();
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      sync();
    });
    observer.observe(carousel.rootNode());
    carousel.on("reInit", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      carousel.off("reInit", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [carousel]);
  function shift(direction) {
    if (!carousel) return;
    const motion = carousel.plugins().autoScroll;
    const instant = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!instant && motion.isPlaying()) {
      motion.stop();
      const resume = () => {
        carousel.off("settle", resume);
        if (
          inView.current &&
          !document.hidden &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          motion.play();
      };
      carousel.on("settle", resume);
    }
    if (direction > 0) carousel.scrollNext(instant);
    else carousel.scrollPrev(instant);
  }
  return (
    <>
      <section
        className="partners bg-white py-9 border-b border-line"
        aria-label="Đơn vị và tổ chức"
      >
        <div className="wrap">
          <div className="between mb-5">
            <h2>Liên kết đơn vị và tổ chức</h2>
            <div className="row text-brand">
              <Arrows label="Tổ chức" change={shift} />
            </div>
          </div>
          <div className="p-1">
            <div ref={strip} className="overflow-hidden">
              <div className="flex touch-pan-y gap-4 py-1">
                {orgs.map(([n, sub, url, id]) => (
                  <a
                    href={url}
                    key={n}
                    className="panel relative text-center last:mr-4 focus-visible:-outline-offset-4 shrink-0 w-[80%] sm:w-[calc(50%_-_8px)] lg:w-[calc(25%_-_12px)] p-5"
                  >
                    <ExternalLink
                      className="absolute top-3 right-3 text-muted"
                      size={14}
                    />
                    <DirectoryLogo id={id} large />
                    <div className="text-brand text-base font-bold">{n}</div>
                    <p className="mt-1 text-muted text-sm">{sub}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="other-links wrap pad">
        <h2>Liên kết khác</h2>
        <div
          ref={tabs}
          className="relative flex gap-x-6 flex-wrap my-5 border-b border-line"
        >
          {groups.map(([n], k) => (
            <button
              key={n}
              aria-pressed={tab === k}
              onClick={() => set(k)}
              className={
                "directory-tab border-b-2 py-3 " +
                (tab === k
                  ? "border-brand text-brand"
                  : "border-transparent text-muted hover:text-brand")
              }
            >
              {n}
            </button>
          ))}
          <span
            aria-hidden="true"
            className="tab-indicator absolute left-0 top-0 h-0.5 w-px bg-brand origin-left pointer-events-none"
          />
        </div>
        <div ref={groupRef} className="motion-box">
          <div key={tab} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {links.slice(groups[tab][1], groups[tab][2]).map(([n, url, id]) => (
              <a
                key={n}
                href={url}
                className="panel row px-3 py-3 font-semibold directory-entry"
              >
                <DirectoryLogo id={id} />
                <span className="grow">{n}</span>
                <ExternalLink size={14} className="text-muted" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
const socialLinks = [
  [
    "Facebook",
    FaFacebook,
    "https://www.facebook.com/TruongDHGiaothongvantaiTPHCM",
  ],
  [
    "YouTube",
    FaYoutube,
    "https://www.youtube.com/TruongDHGiaothongvantaiTPHCM",
  ],
  ["RSS", FaRss, links[57][1]],
];
function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="wrap pt-10 pb-6">
        <div className="grid footer-grid gap-8">
          <div className="footer-brand border-b border-white/25 pb-6">
            <Logo footer />
          </div>
          <div className="footer-column">
            <h3 className="text-lg">THÔNG TIN LIÊN HỆ</h3>
            <div className="footer-list">
              {[
                "Tuyển sinh|028 3512 8986",
                "Phòng Đào tạo|028 3899 2862",
                "Văn thư|028 3899 1373",
              ].map((x) => {
                const [n, t] = x.split("|");
                return (
                  <a
                    key={n}
                    className="row"
                    href={"tel:" + t.replaceAll(" ", "")}
                  >
                    <Phone size={15} />
                    {n}: {t}
                  </a>
                );
              })}
              <a className="row" href="mailto:uth-hcmc@ut.edu.vn">
                <Mail size={15} />
                uth-hcmc@ut.edu.vn
              </a>
              <a className="row" href="https://ut.edu.vn/">
                <Globe size={15} />
                ut.edu.vn
              </a>
            </div>
          </div>
          <div className="footer-column">
            <h3 className="text-lg">ĐỊA CHỈ CÁC CƠ SỞ</h3>
            <div className="footer-list">
              {addresses.map((n) => (
                <p key={n} className="flex items-start gap-2">
                  <MapPin size={16} className="mt-1" aria-hidden="true" />
                  <span className="text-pretty">{n}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="footer-column">
            <h3 className="text-lg">KẾT NỐI VỚI UTH</h3>
            <div className="footer-list footer-social">
              {socialLinks.map(([n, Icon, url]) => (
                <a
                  key={n}
                  className="pill border border-white/35 !justify-start min-h-12"
                  href={url}
                >
                  <Icon size={20} aria-hidden="true" />
                  {n}
                  <ArrowUpRight size={16} className="ml-auto" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/25 pt-5 mt-8 text-xs">
          Bản thiết kế minh họa trang chủ UTH · Website chính thức của trường
          tại{" "}
          <a className="underline" href="https://ut.edu.vn/">
            ut.edu.vn
          </a>
        </div>
      </div>
    </footer>
  );
}

function BackToTop({ onTop }) {
  const button = useRef(null);
  useEffect(() => {
    const el = button.current;
    let visible = false;
    const update = () => {
      const next = window.scrollY > 400;
      if (visible === next) return;
      visible = next;
      el.toggleAttribute("data-visible", next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <button
      ref={button}
      type="button"
      aria-label="Quay về đầu trang"
      onClick={onTop}
      className="back-top group fixed z-20 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] md:right-6 md:bottom-6 grid size-12 place-items-center rounded-full border-2 border-white/80 bg-brand text-white shadow-md hover:bg-[#ffb478] hover:text-[#102529]"
    >
      <ArrowUp size={24} strokeWidth={2.5} aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-md bg-brand px-3 py-2 text-xs text-white opacity-0 transition-opacity md:group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        Quay về đầu trang
      </span>
    </button>
  );
}

export default function Home() {
  const onTop = usePageMotion();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="wrap pad grid gap-8 lg:grid-cols-12">
          <Feed />
          <Feed notice />
        </div>
        <Services />
        <Directory />
      </main>
      <Footer />
      <BackToTop onTop={onTop} />
    </>
  );
}
