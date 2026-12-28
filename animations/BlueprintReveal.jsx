"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Blueprint from "@/components/ui/Blueprint";
import { drawBlueprint } from "./drawBlueprint";
import "./blueprint-reveal.css";

const glide = "cubic-bezier(.42,0,.25,1)";
const settle = "cubic-bezier(.18,.72,.2,1)";

// Keep the illustration in the shared layout. Its gentle dolly continues on
// the compositor while the route changes under the opaque background.
export default function BlueprintReveal({ href, finish }) {
  const router = useRouter();
  const path = usePathname();
  const stage = useRef(null);
  const [drawn, setDrawn] = useState(false);

  useLayoutEffect(() => {
    const el = stage.current;
    const plan = el.querySelector(".plan-front");
    const wash = el.querySelector(".plan-wash");
    const stopDrawing = drawBlueprint(plan.querySelector("svg"), 140);
    const fade = wash.animate(
      { opacity: [0, 1] },
      { duration: 430, easing: "ease-out" },
    );
    const zoom = plan.animate(
      [
        { transform: "scale(.935)", opacity: 0 },
        { opacity: 1, offset: 0.21 },
        { transform: "scale(1)", opacity: 1 },
      ],
      { duration: 1740, easing: "ease-out" },
    );
    // Give the strokes time to resolve before React mounts the model.
    const navigate = setTimeout(() => {
      if (href) router.push(href, { scroll: false });
      else window.scrollTo({ top: 0, behavior: "instant" });
    }, 1230);
    zoom.onfinish = () => setDrawn(true);
    const timeout = setTimeout(finish, 8000);
    window.addEventListener("popstate", finish);
    return () => {
      clearTimeout(navigate);
      clearTimeout(timeout);
      zoom.onfinish = null;
      zoom.cancel();
      fade.cancel();
      stopDrawing();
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
    // Match the two perspective camera framings in scene.js.
    const small = rect.width < 520;
    const width = Math.min(
      rect.width * (small ? 0.895 : 0.796),
      rect.height * (small ? 1.55 : 1.38),
    );
    const scale = width / origin.width;
    const overlap = (50 * width) / rect.width;
    const x = rect.left + rect.width / 2 - (origin.left + origin.width / 2);
    const y = rect.top + rect.height * 0.49 - (origin.top + origin.height / 2);
    const effects = [];
    function play(node, frames, delay, duration, easing = glide) {
      const animation = node.animate(frames, {
        delay,
        duration,
        easing,
        fill: "both",
      });
      effects.push(animation);
      return animation;
    }
    function enter(selector, delay, duration, stagger = 0, lift = 0) {
      const frames = { opacity: [0, 1] };
      if (lift) frames.translate = [`0 ${lift}px`, "0 0"];
      gate
        .querySelectorAll(selector)
        .forEach((node, i) =>
          play(node, frames, delay + i * stagger, duration, settle),
        );
    }
    play(
      plan,
      {
        transform: [
          "translate3d(0,0,0) scale(1)",
          `translate3d(${x}px,${y}px,0) scale(${scale},${scale * 1.08})`,
        ],
      },
      0,
      910,
    );
    play(
      stage.current.querySelector(".plan-wash"),
      { opacity: [1, 0] },
      335,
      670,
    );
    // Use the same clock and easing for both sides of the wipe.
    play(
      plan,
      { clipPath: ["inset(-30% 0% -30% 0%)", "inset(-30% 0% -30% 100%)"] },
      660,
      875,
    );
    const wipe = play(
      model,
      {
        clipPath: [
          `inset(0% ${50 + overlap}% 0% 0%)`,
          `inset(0% ${50 - overlap}% 0% 0%)`,
        ],
      },
      660,
      875,
    );
    enter(".gate-heading span", 555, 710, 90, 20);
    enter(".gate-search,.gate-quick a", 675, 515, 58, 12);
    enter(
      ".gate-top,.gate-flags,.gate-hint,.gate-gallery,.gate-contact",
      670,
      580,
    );
    enter(".gate-sections a", 722, 545, 52, 14);
    wipe.onfinish = finish;
    return () => {
      wipe.onfinish = null;
      effects.forEach((animation) => animation.cancel());
    };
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
