"use client";
import { useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
export function useSwap(kind, initial = 0) {
  const [value, commit] = useState(initial);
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
      if (height !== prev.height || kind === "news")
        ScrollTrigger.refresh(true);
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
    if (kind === "news") {
      const movingRight = prev.dir < 0;
      const closed = movingRight
        ? "inset(0 0 0 100% round 20px)"
        : "inset(0 100% 0 0 round 20px)";
      const open = "inset(0 0% 0 0% round 20px)";
      const photos = content.querySelectorAll(".news-window");
      tl.to(
        prev.old,
        {
          xPercent: prev.dir * -9,
          opacity: 0,
          scale: 0.96,
          duration: 0.33,
          ease: "power2.inOut",
        },
        0,
      )
        .fromTo(
          items,
          { clipPath: closed, x: prev.dir * (mobile ? 12 : 32) },
          {
            clipPath: open,
            x: 0,
            stagger: 0.075,
            duration: 0.57,
            ease: "power3.inOut",
            clearProps: "clipPath,transform",
          },
          0.06,
        )
        .from(
          content.querySelectorAll(".news-copy"),
          {
            y: 20,
            opacity: 0,
            duration: 0.41,
            stagger: 0.08,
            clearProps: "opacity,transform",
          },
          0.26,
        );
      if (photos.length)
        tl.from(
          photos,
          {
            scale: 1.14,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.16,
        );
    } else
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
        items.length ? items : content,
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
