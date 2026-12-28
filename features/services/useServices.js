"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(Flip, ScrollTrigger);

// Retain each service's DOM node so Flip can follow it to its new cell.
export function useServices() {
  const [group, select] = useState(0);
  const frame = useRef(null),
    pending = useRef(null),
    running = useRef(null);
  function change(next) {
    if (next === group) return;
    running.current?.progress(1);
    const root = frame.current;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pending.current = {
        height: root.offsetHeight,
        positions: Flip.getState(root.querySelectorAll(".service-slot")),
        pill: Flip.getState(
          root.previousElementSibling.querySelector(".filter-ink"),
        ),
      };
    }
    select(next);
  }
  useLayoutEffect(() => {
    const root = frame.current,
      prev = pending.current;
    if (!prev) {
      ScrollTrigger.refresh(true);
      return;
    }
    pending.current = null;
    const height = root.offsetHeight;
    const duration = innerWidth < 768 ? 0.43 : 0.6;
    const timeline = gsap.timeline({
      onComplete() {
        root.style.height = "";
        running.current = null;
        ScrollTrigger.refresh(true);
      },
    });
    running.current = timeline;
    timeline.add(
      Flip.from(prev.positions, {
        duration,
        ease: "power3.inOut",
        absoluteOnLeave: true,
        prune: true,
        onLeave: (cells) =>
          gsap.to(cells, {
            opacity: 0,
            scale: 0.88,
            duration: 0.2,
            ease: "power2.out",
          }),
        onEnter: (cells) =>
          gsap.fromTo(
            cells,
            { opacity: 0, y: 18, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.34,
              stagger: 0.028,
              delay: 0.13,
              ease: "power3.out",
            },
          ),
      }),
      0,
    );
    timeline.add(
      Flip.from(prev.pill, {
        targets: root.previousElementSibling.querySelector(".filter-ink"),
        duration: 0.42,
        ease: "power3.out",
        scale: true,
      }),
      0,
    );
    if (height !== prev.height)
      timeline.fromTo(
        root,
        { height: prev.height },
        {
          height,
          duration,
          ease: "power3.inOut",
        },
        0,
      );
    return () => {
      timeline.progress(1).kill();
    };
  }, [group]);
  return [group, change, frame];
}
