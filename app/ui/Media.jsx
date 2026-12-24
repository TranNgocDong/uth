"use client";
import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import AutoScroll from "embla-carousel-auto-scroll";
import useEmblaCarousel from "embla-carousel-react";
import { useSwap, useTabIndicator, useBanner } from "../motion";
import { orgs, groups, slides, links } from "../content";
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

export function Hero() {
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
    <section aria-label="Banner UTH" className="portal-banners">
      <h2 className="font-headline">Thông tin từ UTH</h2>
      <div
        className="portal-slides"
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
          className="hero-window relative aspect-[25/8] overflow-hidden"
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
                loading="lazy"
                fetchPriority="low"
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
function DirectoryLogo({ id, large = false }) {
  return (
    <span className={large ? "partner-logo" : "directory-logo"} data-logo={id}>
      <img src={`/logos/${id}.png`} alt="" decoding="async" loading="lazy" />
    </span>
  );
}
export function Directory() {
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
        className="partners py-9 border-b border-line"
        aria-label="Đơn vị và tổ chức"
      >
        <div className="wrap">
          <div className="between mb-5">
            <h2 className="font-headline">Liên kết đơn vị và tổ chức</h2>
            <div className="row text-light-primary dark:text-dark-primary">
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
                      className="absolute top-3 right-3 text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      size={14}
                    />
                    <DirectoryLogo id={id} large />
                    <div className="text-light-primary dark:text-dark-primary text-base font-bold">
                      {n}
                    </div>
                    <p className="mt-1 text-light-on-surface-variant dark:text-dark-on-surface-variant text-sm">
                      {sub}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="other-links wrap pad">
        <h2 className="font-headline">Liên kết khác</h2>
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
                  ? "border-brand text-light-primary dark:text-dark-primary"
                  : "border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:text-dark-primary")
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
                <ExternalLink
                  size={14}
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
