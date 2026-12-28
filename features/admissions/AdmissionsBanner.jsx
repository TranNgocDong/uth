"use client";
import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useBanner } from "@/hooks/useTransitions";
import { slides } from "@/data/site";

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

export function AdmissionsBanner() {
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
