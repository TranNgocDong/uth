"use client";
import { usePathname, useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createStory } from "@/features/homepage/chapters";
import { animateHub, serviceHover } from "./hubMotion";
import Lenis from "lenis";
import { useRef } from "react";
import { ArrowUp } from "lucide-react";
if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);
const reduce = "(prefers-reduced-motion: reduce)";
const aliases = {
  services: "hub-services",
  "tin-tuc": "hub-news",
  "m-news": "hub-news",
};
const portalAnchors = new Map([
  ["uth-hub", "/hub"],
  ["hub-services", "/dich-vu"],
  ["hub-news", "/tin-tuc"],
  ["hub-units", "/don-vi"],
  ["hub-footer", "/co-so-vat-chat#hub-footer"],
  ["thong-bao", "/thong-bao"],
]);
function anchorId(hash) {
  const key = hash.replace(/^#/, "");
  return aliases[key] || key;
}
function targetFor(hash) {
  let id = anchorId(hash);
  if (innerWidth < 768) {
    if (id === "exp-hero" || id === "uth-experience") id = "m-hero";
    if (id.startsWith("topic-"))
      id =
        "m-" +
        ({
          "topic-05": "topic-04",
          "topic-07": "topic-06",
        }[id] || id);
  }
  return document.getElementById(id);
}
export default function Motion() {
  const path = usePathname(),
    router = useRouter(),
    back = useRef(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      let lenis, story;
      const curtain = document.querySelector("#hub-transition-curtain");
      media.add(
        "(min-width:1024px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
        () => {
          const instance = new Lenis({
            virtualScroll: () => curtain.hidden,
            lerp: 0.12,
            smoothWheel: true,
            syncTouch: false,
            autoRaf: false,
          });

          lenis = instance;
          const tick = (t) => instance.raf(t * 1000);
          instance.on("scroll", ScrollTrigger.update);
          gsap.ticker.add(tick);
          return () => {
            gsap.ticker.remove(tick);

            instance.destroy();
            lenis = null;
          };
        },
      );
      media.add(
        {
          mobile: "(width < 768px)",
          roomy:
            "(min-height:560px) and (min-width:1024px), (min-height:650px) and (min-width:768px), (min-height:535px) and (width < 768px)",
          all: "all",
          reduce,
        },
        ({ conditions: c }) => {
          if (c.reduce) return;
          const small = c.mobile || navigator.hardwareConcurrency <= 4;
          const intro = document.querySelector(
            c.mobile ? "#m-experience" : "#uth-experience",
          );
          if (intro && c.roomy)
            story = createStory(intro, (position) => {
              if (lenis) lenis.scrollTo(position, { immediate: true });
              else window.scrollTo({ top: position, behavior: "instant" });
              ScrollTrigger.update();
            });
          const main = document.querySelector(".paper main");
          const dispose = main && animateHub(main, small, curtain);
          return () => {
            dispose?.();
            story?.destroy();
            story = null;
          };
        },
      );
      media.add(
        "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
        () => {
          const main = document.querySelector(".paper main");
          if (main) return serviceHover(main);
        },
      );
      const scrollToEl = (el, instant = false) => {
        if (!el) return;
        if (el.matches("details.guide")) el.open = true;
        const previous = document.querySelector(".unit-card[data-highlight]");
        previous?.removeAttribute("data-highlight");
        if (el.matches(".unit-card")) el.dataset.highlight = "";
        const destination = story?.position(el);
        if (destination !== undefined) {
          if (lenis) {
            // The sticky story expands before Lenis observes its new scroll limit.
            lenis.resize();
            lenis.scrollTo(destination, { immediate: true });
          } else window.scrollTo({ top: destination, behavior: "instant" });
          ScrollTrigger.update();
        } else if (lenis)
          lenis.scrollTo(el, {
            immediate: instant,
            duration: 0.75,
            easing: (t) => 1 - (1 - t) ** 4,
          });
        else
          el.scrollIntoView({
            behavior:
              instant || matchMedia(reduce).matches ? "instant" : "smooth",
          });
      };
      const restore = () => {
        if (!location.hash || location.pathname !== path) return;
        const id = anchorId(location.hash);
        if (
          ((path === "/" || path === "/hub") && portalAnchors.has(id)) ||
          (path === "/tin-tuc" && id === "thong-bao")
        ) {
          router.replace(portalAnchors.get(id));
          return;
        }
        scrollToEl(targetFor(location.hash), true);
      };
      const initial = requestAnimationFrame(restore);
      const compact = matchMedia("(width < 768px)");
      compact.addEventListener("change", restore);
      window.addEventListener("hashchange", restore);
      function click(e) {
        const a = e.target.closest("a[href^='#'],.return-top");
        if (
          !a ||
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const hash = a === back.current ? "#top" : a.hash;
        if (!hash) return;
        const target = targetFor(hash);
        if (!target) return;
        e.preventDefault();
        if (location.hash !== hash) history.pushState(null, "", hash);
        scrollToEl(target);
      }
      const update = () =>
        back.current?.toggleAttribute("data-active", scrollY > 560);
      update();
      document.addEventListener("click", click);
      window.addEventListener("popstate", restore);
      if (back.current)
        window.addEventListener("scroll", update, { passive: true });
      return () => {
        cancelAnimationFrame(initial);
        compact.removeEventListener("change", restore);
        window.removeEventListener("hashchange", restore);
        media.revert();
        document.removeEventListener("click", click);
        window.removeEventListener("popstate", restore);
        window.removeEventListener("scroll", update);
      };
    },
    { dependencies: [path, router], revertOnUpdate: true },
  );
  if (path === "/") return null;
  return (
    <button ref={back} className="return-top" aria-label="Quay về đầu trang">
      <ArrowUp size={21} />
    </button>
  );
}
