import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

// Called inside Motion's matchMedia context. Each timeline belongs to the
// current route and is reverted automatically on navigation or reduced motion.
export function animateHub(main, small, curtain) {
  const sections = main.querySelectorAll(":scope > section");
  const step = small ? 0.035 : 0.052;
  const splits = [];
  function entrance(target, delay = 0) {
    return gsap.timeline({
      defaults: { duration: small ? 0.55 : 0.76, ease: "power3.out" },
      delay,
      scrollTrigger: {
        trigger: target,
        start: "top 99%",
        once: true,
        fastScrollEnd: true,
      },
    });
  }
  const hero = main.querySelector(".portal-hero");
  if (hero) {
    const visual = hero.querySelector(".portal-visual");
    const opening = entrance(hero, curtain.hidden ? 0 : 0.18);
    opening.from(
      hero.querySelectorAll(".portal-intro > *"),
      {
        y: small ? 12 : 20,
        opacity: 0,
        stagger: 0.065,
        duration: 0.6,
        clearProps: "transform,opacity",
      },
      0,
    );
    if (visual)
      opening.fromTo(
        visual,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.72,
          ease: "power3.inOut",
          clearProps: "clipPath",
        },
        0,
      );
  }
  for (const section of sections) {
    const title = section.querySelector(
      "h1:not(.sr-only), h2.font-headline, .partners h2",
    );
    if (title && !section.classList.contains("portal-hero")) {
      const text = title.querySelector("a") || title;
      const split = SplitText.create(text, {
        type: "words",
        mask: "words",
        tag: "span",
        wordsClass: "reveal-word",
      });
      splits.push(split);
      const eyebrow = title.previousElementSibling;
      const tl = entrance(
        title,
        !curtain.hidden && section === sections[0] ? 0.31 : 0,
      );
      if (eyebrow?.matches("span"))
        tl.from(
          eyebrow,
          {
            opacity: 0,
            x: -16,
            duration: 0.42,
            clearProps: "opacity,transform",
          },
          0,
        );
      tl.from(
        split.words,
        {
          yPercent: 118,
          rotation: 3,
          duration: 0.7,
          stagger: step,
          clearProps: "transform",
        },
        0.05,
      );
    }
    const services = section.querySelectorAll(
      ".service-slot:not([data-out]) .service-card",
    );
    if (services.length) {
      entrance(services[0], curtain.hidden ? 0.04 : 0.44).from(services, {
        opacity: 0,
        y: small ? 24 : 46,
        scale: 0.955,
        stagger: { grid: "auto", from: "start", amount: small ? 0.32 : 0.52 },
        clearProps: "opacity,transform",
      });
    }
    const app = section.querySelector(".portal-app");
    if (app)
      entrance(app).from(app.querySelector("img"), {
        y: 14,
        opacity: 0,
        clearProps: "opacity,transform",
      });
  }
  for (const group of main.querySelectorAll(
    ".student-group, .portal-instructions, .portal-next, .portal-figure",
  )) {
    entrance(group).from(group.children, {
      opacity: 0,
      y: 16,
      stagger: 0.05,
      clearProps: "transform,opacity",
    });
  }
  main.querySelectorAll(".news-card, .lead-story").forEach((card, i) => {
    const photo = card.querySelector(".news-window");
    const copy = card.querySelector(".news-copy");
    const tl = entrance(card, small ? 0 : (i % 2) * 0.1);
    if (photo)
      tl.fromTo(
        photo,
        { clipPath: "inset(0 0 100% 0 round 16px)" },
        {
          clipPath: "inset(0 0 0% 0 round 0px)",
          duration: 0.94,
          ease: "power3.inOut",
          clearProps: "clipPath",
        },
        0,
      );
    if (copy)
      tl.from(
        copy.children,
        {
          y: 22,
          opacity: 0,
          stagger: 0.06,
          clearProps: "transform,opacity",
        },
        0.2,
      );
  });
  // A filter can bring the bottom of a long page into view without scrolling.
  let refresh;
  const size = new ResizeObserver(() => {
    clearTimeout(refresh);
    refresh = setTimeout(() => ScrollTrigger.refresh(true), 100);
  });
  size.observe(main);
  return () => {
    size.disconnect();
    clearTimeout(refresh);
    splits.forEach((split) => split.revert());
  };
}

// A circle expands from the entry point, then retracts toward the exit edge.
export function serviceHover(main) {
  const cleanups = [];
  for (const card of main.querySelectorAll(".service-card")) {
    const wash = card.querySelector(".wash");
    const icon = card.querySelector(".material-symbols-outlined,.ink");
    const arrow = card.querySelector(".service-icons svg");
    const x =
      arrow && gsap.quickTo(arrow, "x", { duration: 0.32, ease: "power3.out" });
    const y =
      arrow && gsap.quickTo(arrow, "y", { duration: 0.32, ease: "power3.out" });
    let bounds;
    function paint(event, over) {
      if (event.pointerType === "touch") return;
      bounds = card.getBoundingClientRect();
      const center =
        event.clientX -
        bounds.left +
        "px " +
        (event.clientY - bounds.top) +
        "px";
      gsap.fromTo(
        wash,
        {
          clipPath: "circle(" + (over ? "0%" : "145%") + " at " + center + ")",
        },
        {
          clipPath: "circle(" + (over ? "145%" : "0%") + " at " + center + ")",
          duration: over ? 0.58 : 0.4,
          ease: "power3.out",
          overwrite: true,
        },
      );
      gsap.to(icon, {
        rotation: over ? -9 : 0,
        scale: over ? 1.13 : 1,
        ease: "back.out(2)",
        duration: 0.42,
        overwrite: true,
      });
    }
    function enter(event) {
      paint(event, true);
    }
    function move(event) {
      if (!arrow || !bounds || event.pointerType === "touch") return;
      x(((event.clientX - bounds.left) / bounds.width) * 12 - 6);
      y(((event.clientY - bounds.top) / bounds.height) * 10 - 5);
    }
    function leave(event) {
      paint(event, false);
      if (arrow) {
        x(0);
        y(0);
      }
    }
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    cleanups.push(() => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
      const elements = [wash, icon, arrow].filter(Boolean);
      gsap.killTweensOf(elements);
      gsap.set(elements, { clearProps: "transform,clipPath" });
    });
  }
  return () => cleanups.forEach((cleanup) => cleanup());
}
