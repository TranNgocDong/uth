"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import Blueprint from "./Blueprint";
import { drawBlueprint } from "./drawBlueprint";
import "./blueprint-reveal.css";

// The drawing stays in the shared layout while Next replaces the page beneath it.
export default function BlueprintReveal({ href, finish }) {
  const router = useRouter();
  const path = usePathname();
  const stage = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useLayoutEffect(() => {
    const el = stage.current;
    const animation = gsap.timeline({ onComplete: () => setDrawn(true) });
    animation
      .from(el.querySelector(".plan-wash"), { opacity: 0, duration: 0.33 }, 0)
      .from(
        el.querySelector(".plan-front"),
        { opacity: 0, duration: 0.25 },
        0.13,
      )
      .from(
        el.querySelector(".plan-front"),
        { scale: 0.94, duration: 0.96, ease: "power2.out" },
        0.12,
      )
      .add(drawBlueprint(el.querySelector("svg")).play(), 0.14)
      .call(
        () => {
          if (href) router.push(href, { scroll: false });
          else window.scrollTo({ top: 0, behavior: "instant" });
        },
        null,
        0.35,
      );

    const timeout = setTimeout(finish, 6500);
    window.addEventListener("popstate", finish);
    return () => {
      animation.revert();
      clearTimeout(timeout);
      window.removeEventListener("popstate", finish);
    };
  }, [href, router, finish]);

  useLayoutEffect(() => {
    if (!drawn || path !== "/hub") return;
    const gate = document.querySelector("#uth-hub.gate");
    const model = gate?.querySelector(".gate-model");
    if (!model) {
      finish();
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    const plan = stage.current.querySelector(".plan-front");
    const rect = model.getBoundingClientRect();
    const origin = plan.getBoundingClientRect();
    // Match the camera's two aspect ratios in scene.js, including its mobile framing.
    const width = Math.min(
      rect.width * (rect.width < 520 ? 0.895 : 0.796),
      rect.height * 1.38,
    );
    const scale = width / origin.width;
    const overlap = (50 * width) / rect.width;
    const q = gsap.utils.selector(gate);
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power2.inOut" }, onComplete: finish })
        .to(
          plan,
          {
            x: rect.left + rect.width / 2 - (origin.left + origin.width / 2),
            y: rect.top + rect.height * 0.49 - (origin.top + origin.height / 2),
            scaleX: scale,
            scaleY: scale * 1.08,
            duration: 0.67,
            ease: "power3.inOut",
          },
          0,
        )
        .to(
          stage.current.querySelector(".plan-wash"),
          { opacity: 0, duration: 0.48 },
          0.24,
        )
        .fromTo(
          plan,
          { clipPath: "inset(-30% 0% -30% 0%)" },
          { clipPath: "inset(-30% 0% -30% 100%)", duration: 0.52 },
          0.44,
        )
        .fromTo(
          model,
          { clipPath: `inset(0% ${50 + overlap}% 0% 0%)` },
          { clipPath: `inset(0% ${50 - overlap}% 0% 0%)`, duration: 0.52 },
          0.44,
        )
        .set(model, { clipPath: "none" }, 0.96)
        .from(
          q(".gate-heading span"),
          {
            opacity: 0,
            yPercent: 28,
            duration: 0.58,
            stagger: 0.07,
            ease: "power4.out",
          },
          0.4,
        )
        .from(
          q(".gate-search,.gate-quick a"),
          {
            opacity: 0,
            y: 14,
            duration: 0.42,
            ease: "power3.out",
            stagger: 0.044,
          },
          0.48,
        )
        .from(
          q(".gate-top,.gate-flags,.gate-hint,.gate-gallery,.gate-contact"),
          { opacity: 0, duration: 0.39 },
          0.47,
        )
        .from(
          q(".gate-sections a"),
          {
            opacity: 0,
            y: 15,
            duration: 0.42,
            ease: "power3.out",
            stagger: 0.035,
          },
          0.53,
        );
    });
    return () => ctx.revert();
  }, [drawn, path, finish]);

  return (
    <div className="plan-screen" ref={stage}>
      <div className="plan-wash" />
      <div className="plan-front">
        <Blueprint />
      </div>
    </div>
  );
}
