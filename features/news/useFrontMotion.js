"use client";

import { useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useFrontMotion(root) {
  const [{ size, pinned }, setLayout] = useState({ size: 3, pinned: false });
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      const stage = root.current;
      const frame = stage.querySelector(".front-frame");
      const run = stage.querySelector(".front-run");
      const lead = stage.querySelector(".front-lead");
      const gallery = stage.querySelector(".front-gallery");
      media.add(
        {
          wide: "(min-width: 1000px)",
          tablet: "(min-width: 660px)",
          tall: "(min-height: 630px)",
          all: "all",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions: { wide, tablet, tall, reduce } }) => {
          setLayout({
            size: wide ? 3 : tablet ? 2 : 1,
            pinned: wide && tall && !reduce,
          });
          if (reduce) return;
          gsap.from(".front-copy > *", {
            opacity: 0,
            y: 20,
            stagger: 0.07,
            duration: 0.65,
            delay: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
          gsap.from(".front-image", {
            clipPath: "inset(0 0 0 100%)",
            ease: "power3.inOut",
            duration: 0.95,
            clearProps: "clipPath",
          });
          if (wide && tall) {
            // Sticky is native. The strip moves by exactly the offset between the
            // two layouts, including after resizing or returning from an article.
            const updateFocus = (progress) => {
              const pastLead = progress > 0.78;
              const beforeGallery = progress < 0.18;
              if (lead.inert !== pastLead) lead.inert = pastLead;
              if (gallery.inert !== beforeGallery)
                gallery.inert = beforeGallery;
            };
            updateFocus(0);
            gsap
              .timeline({
                defaults: { duration: 1, ease: "power1.inOut" },
                scrollTrigger: {
                  trigger: stage,
                  start: "top top",
                  end: () => "+=" + (stage.offsetHeight - frame.offsetHeight),
                  scrub: 0.32,
                  invalidateOnRefresh: true,
                  onUpdate: (self) => updateFocus(self.progress),
                  onRefresh: (self) => updateFocus(self.progress),
                },
              })
              .to(
                run,
                { x: () => -gallery.offsetLeft, y: () => -gallery.offsetTop },
                0,
              )
              .from(".front-controls", { opacity: 0, duration: 0.22 }, 0.16)
              .to(".front-copy", { autoAlpha: 0, duration: 0.21 }, 0.21)
              .to(".front-lines", { yPercent: -14, scale: 1.18 }, 0)
              .to(".front-image img", { scale: 1.12 }, 0);
            return () => {
              lead.inert = false;
              gallery.inert = false;
            };
          }
          gsap.from(".front-shelf", {
            xPercent: 42,
            y: 88,
            ease: "power2.out",
            scrollTrigger: {
              trigger: gallery,
              start: "top bottom",
              end: "top 40%",
              scrub: 0.3,
            },
          });
        },
      );
      return () => media.revert();
    },
    { scope: root },
  );
  return { size, pinned };
}
