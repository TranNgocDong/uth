"use client";
import { Brand } from "@/components/ui/Brand";
import {
  createContext,
  useCallback,
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

import BlueprintReveal from "./BlueprintReveal";

export const HubTransition = createContext(null);

export function Curtain({ children }) {
  const [drawing, setDrawing] = useState(null);
  const finish = useCallback(() => setDrawing(null), []);
  const replay = useCallback(() => setDrawing({ href: null }), []);
  const router = useRouter();
  const path = usePathname();
  const cover = useRef(null);
  const pending = useRef(null);

  // The layout persists across routes. Uncover the new page only after it mounts.
  useLayoutEffect(() => {
    const run = pending.current;
    if (!run || path !== run.to) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("top")?.focus({ preventScroll: true });
    run.timeline.play();
  }, [path]);

  useEffect(() => {
    const el = cover.current;
    function clear() {
      clearTimeout(pending.current?.timeout);
      pending.current?.timeline.kill();
      pending.current = null;
      el.hidden = true;
      el.removeAttribute("data-section");
    }
    let warmed = false;
    function warmHub(e) {
      if (
        warmed ||
        !e.target.closest?.("a[data-launch-hub]") ||
        navigator.connection?.saveData
      )
        return;
      warmed = true;
      router.prefetch("/hub");
      // Only fetch the 3D module on intent, never create a second renderer.
      import("@/graphics/scene/scene").catch(() => {
        warmed = false;
      });
    }
    function navigate(e) {
      const a = e.target.closest(
        "a[data-launch-hub],a[data-back-experience],a[data-portal-page]",
      );
      if (
        !a ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey
      )
        return;
      if (a.pathname === location.pathname || a.origin !== location.origin)
        return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (pending.current || !el.hidden) return;
      if (a.hasAttribute("data-launch-hub") && a.pathname === "/hub") {
        warmHub(e);
        setDrawing({ href: a.pathname + a.search + a.hash });
        return;
      }
      const to = a.pathname;
      el.hidden = false;
      const page = a.hasAttribute("data-portal-page");
      el.toggleAttribute("data-section", page);
      el.querySelector("#curtain-title").textContent = page
        ? a.textContent
        : to === "/"
          ? "Quay lại trang giới thiệu"
          : "Đang mở cổng thông tin";
      const crest = el.querySelector("#curtain-crest");
      const timeline = page
        ? gsap
            .timeline({ onComplete: clear })
            .fromTo(
              el,
              { opacity: 1, clipPath: "inset(0 0 0 100%)" },
              {
                clipPath: "inset(0 0 0 0%)",
                ease: "power3.inOut",
                duration: 0.34,
              },
            )
            .set(crest, { opacity: 1, scale: 1 }, 0)
            .addPause(0.35, () =>
              router.push(to + a.search + a.hash, { scroll: false }),
            )
            .to(
              el,
              {
                clipPath: "inset(0 100% 0 0)",
                duration: 0.43,
                ease: "power3.inOut",
              },
              0.4,
            )
        : gsap
            .timeline({ onComplete: clear })
            .fromTo(
              el,
              { opacity: 1, clipPath: "circle(0% at 50% 50%)" },
              {
                clipPath: "circle(73% at 50% 50%)",
                duration: 0.41,
                ease: "power3.inOut",
              },
              0,
            )
            .fromTo(
              crest,
              { scale: 0.68, opacity: 0 },
              { scale: 1, opacity: 1, ease: "power3.out", duration: 0.35 },
              0.18,
            )
            .addPause(0.45, () =>
              router.push(to + a.search + a.hash, { scroll: false }),
            )
            .to(
              crest,
              { scale: 3.1, opacity: 0, duration: 0.41, ease: "power2.in" },
              0.62,
            )
            .to(el, { opacity: 0, ease: "power2.inOut", duration: 0.41 }, 0.62);
      pending.current = { timeline, to, timeout: setTimeout(clear, 6000) };
    }
    document.addEventListener("pointerover", warmHub);
    document.addEventListener("focusin", warmHub);
    document.addEventListener("click", navigate);
    window.addEventListener("popstate", clear);
    return () => {
      clear();
      document.removeEventListener("pointerover", warmHub);
      document.removeEventListener("focusin", warmHub);
      document.removeEventListener("click", navigate);
      window.removeEventListener("popstate", clear);
    };
  }, [router]);
  return (
    <HubTransition.Provider value={{ drawing: !!drawing, replay }}>
      {children}
      <div
        ref={cover}
        aria-hidden="true"
        className="fixed inset-0 z-[100] bg-light-primary-container text-light-on-primary flex flex-col items-center justify-center gap-gutter-md"
        hidden={!drawing}
        data-blueprint={drawing ? "" : undefined}
        id="hub-transition-curtain"
      >
        {drawing && <BlueprintReveal href={drawing.href} finish={finish} />}
        <div id="curtain-crest">
          <Brand />
        </div>
        <div className="flex flex-col items-center gap-gutter-xs text-center px-6">
          <p
            className="font-headline text-headline-lg text-light-on-primary"
            id="curtain-title"
          >
            Đang mở cổng thông tin
          </p>
        </div>
      </div>
    </HubTransition.Provider>
  );
}
