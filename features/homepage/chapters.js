import { createHistoryWheel } from "./historyWheel";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// One sticky stage follows real scroll position, including touch, keyboard
// and scrollbar input. There is no wheel handler or scroll snapping.
export function createStory(root, jump) {
  const stage = root.querySelector(".story-stage");
  const sections = [...stage.querySelectorAll("section,article")];
  const historySection = sections.findIndex((s) =>
    s.classList.contains("history"),
  );
  const wheel = createHistoryWheel(sections[historySection], (i) =>
    jump(position(historySection + i)),
  );
  const stops = sections.flatMap((_, index) =>
    index === historySection ? Array(wheel.count).fill(index) : [index],
  );
  const travel = stops.length - 1 + 0.25;
  root.style.setProperty("--travel", travel * 82 + "svh");
  root.dataset.story = "";

  const frames = sections.map((section) => {
    const photo = section.querySelector(".story-photo");
    const copy = section.querySelector(".story-copy");
    const image = photo.querySelector("img");
    // The hero may already be revealing its title before hydration.
    // Only mark the other chapters inert until the initial position is known.
    section.inert = section !== sections[0];
    gsap.set([copy, photo], { autoAlpha: 0 });
    return { section, photo, copy, image, tween: null };
  });
  let current = -1,
    stop = -1;

  // Finish the dissolve even if scrolling stops at a boundary. Never leave
  // two sets of faces or text superimposed while the visitor is reading.
  function show(index, instant) {
    if (current === index) return;
    const direction = index > current ? 1 : -1;
    const prev = frames[current];
    const next = frames[index];
    if (!prev && index !== 0) frames[0].section.inert = true;
    if (prev) {
      prev.section.inert = true;
      prev.tween?.kill();
      prev.tween = gsap
        .timeline()
        .to(
          prev.copy,
          {
            autoAlpha: 0,
            y: direction * -18,
            duration: instant ? 0 : 0.16,
            ease: "power1.in",
          },
          0,
        )
        .to(
          prev.photo,
          { autoAlpha: 0, duration: instant ? 0 : 0.64, ease: "power2.inOut" },
          0,
        );
    }
    current = index;
    next.section.inert = false;
    root.dataset.current = next.section.id;
    next.tween?.kill();
    if (instant) {
      gsap.set([next.copy, next.photo], { autoAlpha: 1 });
      gsap.set(next.copy, { y: 0 });
      return;
    }
    next.tween = gsap
      .timeline()
      .to(next.photo, { autoAlpha: 1, duration: 0.64, ease: "power2.inOut" }, 0)
      .fromTo(
        next.copy,
        { autoAlpha: 0, y: direction * 10 },
        { autoAlpha: 1, y: 0, duration: 0.32, ease: "power2.out" },
        0.16,
      );
  }

  function render(progress, instant = false) {
    const time = progress * travel;
    // A small dead zone keeps trackpad inertia from toggling the same title.
    const index = Math.min(Math.round(time), stops.length - 1);
    if (stop < 0 || instant || Math.abs(time - stop) > 0.53) {
      stop = index;
      const scene = stops[index];
      if (scene === historySection)
        wheel.display(index - historySection, instant || scene !== current);
      show(scene, instant);
    }
    for (
      let i = Math.max(0, current - 1);
      i <= Math.min(current + 1, frames.length - 1);
      i++
    ) {
      const frame = frames[i];
      if (i === historySection) continue;
      const t = gsap.utils.clamp(0, 1, (time - stops.indexOf(i) + 1) / 2);
      const zoom = i % 2 ? t : 1 - t;
      const amount = frame.section.id === "topic-04" ? 0.03 : 0.115;
      frame.image.style.transform = "scale(" + (1 + amount * zoom) + ")";
    }
  }
  const distance = () => root.offsetHeight - stage.offsetHeight;
  const position = (index) =>
    root.getBoundingClientRect().top + scrollY + (distance() * index) / travel;
  const trigger = ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: () => "+=" + distance(),
    onUpdate: (self) => render(self.progress),
    onRefresh: (self) => render(self.progress, true),
  });
  render(trigger.progress, true);
  return {
    position(el) {
      const index = stops.indexOf(sections.indexOf(el));
      if (index >= 0) return position(index);
    },
    destroy() {
      trigger.kill();
      wheel.destroy();
      delete root.dataset.story;
      delete root.dataset.current;
      root.style.removeProperty("--travel");
      for (const { section, copy, photo, image, tween } of frames) {
        section.inert = false;
        tween?.kill();
        // During a route change these elements are about to be detached.
        // Clear inline overrides without reading computed transforms.
        for (const node of [copy, photo, image]) {
          node.style.removeProperty("opacity");
          node.style.removeProperty("visibility");
          node.style.removeProperty("transform");
        }
      }
    },
  };
}
