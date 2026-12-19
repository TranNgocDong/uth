"use client";
import { useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);
const reduce = "(prefers-reduced-motion: reduce)";
const desktop = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const reduced = () => window.matchMedia(reduce).matches;

export function usePageMotion() {
  const lenis = useRef(null);
  useGSAP(() => {
    const revealed = new WeakSet();
    const mm = gsap.matchMedia();
    mm.add(desktop + " and (prefers-reduced-motion: no-preference)", () => {
      const scroll = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1,
        syncTouch: false,
        autoRaf: false,
        anchors: true,
      });
      lenis.current = scroll;
      const tick = (t) => scroll.raf(t * 1000);
      scroll.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        scroll.destroy();
        lenis.current = null;
      };
    });
    mm.add(
      { desktop, tablet: "(min-width: 640px)", all: "all", reduce },
      ({ conditions: c }) => {
        if (c.reduce) return;
        const factor = c.desktop ? 1 : c.tablet ? 0.7 : 0.5;
        const duration = c.desktop ? 1 : c.tablet ? 0.85 : 0.65;
        const atTop = window.scrollY < 5 && !location.hash;
        if (atTop && !document.documentElement.dataset.uthIntro) {
          const intro = gsap.timeline({
            defaults: { ease: "power3.out", duration: 0.6 * duration },
            onComplete: () => {
              document.documentElement.dataset.uthIntro = "done";
            },
          });
          intro
            .from(
              "#top .wrap, header > .wrap",
              {
                y: -12 * factor,
                opacity: 0.72,
                clearProps: "transform,opacity",
              },
              0,
            )
            .from(
              ".hero-window",
              {
                clipPath: "inset(0% 100% 0% 0%)",
                duration: c.desktop ? 1.08 : 0.54,
                ease: "power3.inOut",
                clearProps: "clipPath",
              },
              0.05,
            )
            .from(
              ".hero-slide:first-child img",
              {
                scale: c.desktop ? 1.08 : 1.035,
                duration: c.desktop ? 1.6 : 0.55,
                clearProps: "transform",
              },
              0.05,
            );
          if (c.desktop)
            intro.from(
              "header nav .nav-action",
              {
                y: -8,
                opacity: 0,
                stagger: 0.045,
                duration: 0.34,
                clearProps: "opacity,transform",
              },
              0.08,
            );
        }
        const cleanups = [];
        const sections = [
          "#tin-tuc",
          "#thong-bao",
          "#services",
          ".partners",
          ".other-links",
          "footer",
        ];
        for (const selector of sections) {
          const el = document.querySelector(selector);
          if (!el || revealed.has(el)) continue;
          const q = gsap.utils.selector(el);
          const tl = gsap.timeline({
            paused: true,
            defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          });
          function add(
            target,
            y = 24,
            stagger = 0.06,
            at = 0,
            seconds = 0.65,
            x = 0,
            scale = 1,
          ) {
            const nodes = q(target);
            if (!nodes.length) return;
            tl.from(
              nodes,
              {
                opacity: 0,
                x: x * factor,
                y: y * factor,
                scale,
                stagger: stagger * factor,
                duration: seconds * duration,
              },
              at * duration,
            );
          }
          if (selector !== "footer") add("h2", 18, 0);
          if (selector === "#tin-tuc") {
            add("a.panel", 46, 0.11, 0.1, 0.8);
            if (c.desktop && q(".news-image img").length)
              tl.from(
                q(".news-image img"),
                { scale: 1.1, duration: 1.2, stagger: 0.11 },
                0.1,
              );
          } else if (selector === "#thong-bao") {
            add(
              "a.panel",
              c.desktop ? 0 : 36,
              0.1,
              0.13,
              0.67,
              c.desktop ? 48 : 0,
            );
          } else if (selector === "#services") {
            add(".between > p", 20, 0, 0.08);
            add(".service-item", 38, 0.05, 0.15, 0.6, 0, 0.96);
            add(
              "a.panel",
              c.desktop ? 0 : 32,
              0,
              0.24,
              0.7,
              c.desktop ? 44 : 0,
            );
          } else if (selector === ".partners") {
            add(
              ".partner-logo",
              30,
              0.07,
              0.09,
              0.7,
              0,
              c.desktop ? 0.85 : 0.96,
            );
          } else if (selector === ".other-links") {
            add(".directory-tab", 18, 0.04, 0.06, 0.42);
            add(".directory-entry", 24, 0.045, 0.15, 0.48);
          } else {
            add(".wrap > .grid > div", 34, 0.09, 0, 0.72);
            add(".wrap > .grid :is(a,p)", 0, 0.028, 0.1, 0.5);
            add(".wrap > .border-t", 20, 0, 0.55, 0.56);
          }
          ScrollTrigger.create({
            trigger: el,
            start: "clamp(top 88%)",
            once: true,
            onEnter: (self) => {
              revealed.add(el);
              if (
                el.getBoundingClientRect().bottom < 0 ||
                Math.abs(self.getVelocity()) > 3000
              )
                tl.progress(1);
              else tl.play();
            },
            onLeave: () => tl.progress(1),
          });
          const finish = () => {
            revealed.add(el);
            if (tl.progress() < 1) tl.progress(1);
          };
          el.addEventListener("focusin", finish, { once: true });
          el.addEventListener("pointerdown", finish, { once: true });
          // Register cleanup with the breakpoint context.
          const events = () => {
            el.removeEventListener("focusin", finish);
            el.removeEventListener("pointerdown", finish);
          };
          cleanups.push(events);
        }
        return () => cleanups.forEach((fn) => fn());
      },
    );
    return () => mm.revert();
  }, []);
  return () => {
    document.getElementById("top")?.focus({ preventScroll: true });
    if (lenis.current)
      lenis.current.scrollTo(0, {
        duration: 0.78,
        lerp: 0,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    else
      window.scrollTo({ top: 0, behavior: reduced() ? "instant" : "smooth" });
  };
}

export function useBanner(index, count) {
  const root = useRef(null),
    current = useRef(0);
  const animation = useRef(null);
  useLayoutEffect(() => {
    const slides = Array.from(root.current.querySelectorAll(".hero-slide"));
    const next = slides[index];
    let cancelled = false;
    async function show() {
      const image = next.firstElementChild;
      if (image.decode) await image.decode().catch(() => {});
      if (cancelled) return;
      slides[(index + 1) % count].firstElementChild.decode?.().catch(() => {});
      if (current.current === index) return;
      const old = slides[current.current];
      const distance = (index - current.current + count) % count;
      const dir = distance <= count / 2 ? 1 : -1;
      current.current = index;
      animation.current?.progress(1);
      next.hidden = false;
      const finish = () => {
        old.hidden = true;
        gsap.set([old, next], { clearProps: "transform" });
        animation.current = null;
      };
      if (reduced() || root.current.getBoundingClientRect().bottom <= 0) {
        finish();
        return;
      }
      const small = window.matchMedia("(max-width: 1023px)").matches;
      animation.current = gsap
        .timeline({
          defaults: { duration: small ? 0.46 : 0.85, ease: "power3.inOut" },
          onComplete: finish,
        })
        .to(old, { xPercent: -100 * dir }, 0)
        .fromTo(next, { xPercent: 100 * dir }, { xPercent: 0 }, 0);
    }
    show();
    return () => {
      cancelled = true;
    };
  }, [index, count]);
  useLayoutEffect(() => () => animation.current?.kill(), []);
  return root;
}

// Keep the outgoing frame outside layout while React commits the next result.
export function useSwap(kind) {
  const [value, commit] = useState(0);
  const ref = useRef(null),
    pending = useRef(null),
    running = useRef(null);
  function change(next) {
    if (next === value) return;
    running.current?.progress(1);
    const box = ref.current;
    if (!reduced() && box) {
      const old = box.firstElementChild.cloneNode(true);
      old.inert = true;
      old.setAttribute("aria-hidden", "true");
      old.classList.add("motion-copy");
      pending.current = {
        old,
        height: box.offsetHeight,
        dir: Math.sign(next - value),
      };
    }
    commit(next);
  }
  useLayoutEffect(() => {
    const box = ref.current,
      prev = pending.current;
    if (!prev) return;
    pending.current = null;
    const content = box.firstElementChild;
    const height = content.offsetHeight;
    const mobile = window.innerWidth < 640;
    const feed = kind === "feed";
    const travel = feed ? prev.dir * (mobile ? 34 : 76) : 0;
    const items = content.querySelectorAll("a");
    box.append(prev.old);
    const finish = () => {
      prev.old.remove();
      box.style.height = "";
      box.classList.remove("switching");
      running.current = null;
      if (height !== prev.height) ScrollTrigger.refresh(true);
    };
    box.classList.add("switching");
    const tl = gsap.timeline({
      onComplete: finish,
      defaults: { ease: "power3.out" },
    });
    running.current = tl;
    if (prev.height !== height)
      tl.fromTo(
        box,
        { height: prev.height },
        { height, duration: mobile ? 0.32 : 0.48, ease: "power2.inOut" },
        0,
      );
    tl.to(
      prev.old,
      {
        opacity: 0,
        x: -travel,
        duration: mobile ? 0.18 : feed ? 0.3 : 0.2,
        ease: "power2.inOut",
      },
      0,
    ).from(
      items,
      {
        opacity: 0,
        x: travel,
        y: feed ? 0 : 14,
        stagger: mobile ? 0.017 : 0.032,
        duration: mobile ? 0.32 : feed ? 0.54 : 0.38,
        clearProps: "transform,opacity",
      },
      mobile ? 0.1 : feed ? 0.18 : 0.12,
    );
    return () => {
      tl.kill();
      prev.old.remove();
    };
  }, [value, kind]);
  return [value, change, ref];
}

export function useTabIndicator(tab) {
  const ref = useRef(null);
  useGSAP(
    () => {
      const bar = ref.current;
      const indicator = bar.lastElementChild;
      const active = bar.children[tab];
      const place = () => {
        indicator.style.transform =
          "translate(" +
          active.offsetLeft +
          "px," +
          (active.offsetTop + active.offsetHeight - 2) +
          "px) scaleX(" +
          active.offsetWidth +
          ")";
      };
      place();
      const observer = new ResizeObserver(place);
      observer.observe(bar);
      observer.observe(active);
      return () => observer.disconnect();
    },
    { scope: ref, dependencies: [tab], revertOnUpdate: true },
  );
  return ref;
}
