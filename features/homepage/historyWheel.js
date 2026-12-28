import { gsap } from "gsap";

// Distances are in stops on a circular rail. Only the three nearest prints
// accept pointer input. The year buttons provide the equivalent keyboard path.
export function createHistoryWheel(root, jump) {
  const prints = [...root.querySelectorAll(".history-print")];
  const buttons = [...root.querySelectorAll(".history-years button")];
  const events = [...root.querySelectorAll(".history-event")];
  const watermark = root.querySelector(".history-watermark");
  const count = events.length;
  const wrap = gsap.utils.wrap(-count / 2, count / 2);
  const cursor = { value: 0 };
  let dragged = false,
    current = -1,
    movement,
    swipe;
  const controls = new AbortController();
  const listen = (node, type, handle) =>
    node.addEventListener(type, handle, { signal: controls.signal });
  const select = (i) => jump((i + count) % count);
  function place() {
    prints.forEach((print, i) => {
      const offset = wrap(i - cursor.value);
      const d = Math.abs(offset);
      const angle = offset * 0.43;
      const x = Math.sin(angle) / Math.sin(0.43);
      const y = (1 - Math.cos(angle)) / (1 - Math.cos(0.43));
      const scale = 1 - 0.2 * Math.min(d, 1.9);
      print.style.transform =
        "translate(-50%,-50%) translate3d(calc(var(--step-x) * " +
        x +
        "),calc(var(--step-y) * " +
        y +
        "),0) rotate(" +
        (offset * 17 - 1.5) +
        "deg) scale(" +
        scale +
        ")";
      print.style.zIndex = String(100 - Math.round(d * 30));
      print.style.opacity = String(Math.max(0, 1 - Math.max(0, d - 1) * 1.5));
      print.style.setProperty("--shade", String(Math.min(0.58, d * 0.42)));
      print.style.pointerEvents = d > 0.5 && d < 1.5 ? "auto" : "none";
    });
  }
  function display(i, instant) {
    if (current === i && !instant) return;
    swipe = null;
    const before = current;
    current = i;
    const change = wrap(i - cursor.value);
    buttons.forEach((button, k) => {
      button.setAttribute("aria-pressed", String(i === k));
      events[k].hidden = k !== i;
      if (before === -1) prints[k].querySelector("img").loading = "eager";
    });
    watermark.textContent = buttons[i].textContent;
    movement?.kill();
    if (instant || before === -1) {
      cursor.value = i;
      place();
      gsap.set([events[i], watermark], { clearProps: "transform,opacity" });
      return;
    }
    movement = gsap
      .timeline()
      .to(
        cursor,
        {
          value: cursor.value + change,
          duration: 0.82,
          ease: "power3.inOut",
          onUpdate: place,
        },
        0,
      )
      .fromTo(
        events[i],
        { opacity: 0, y: Math.sign(change) * 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.47,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.12,
      )
      .fromTo(
        watermark,
        { opacity: 0 },
        { opacity: 1, duration: 0.55, clearProps: "opacity" },
        0,
      );
  }
  buttons.forEach((button, i) => {
    listen(button, "click", () => select(i));
    listen(prints[i], "click", (e) => {
      if (!dragged || !e.detail) select(i);
    });
    listen(button, "keydown", (e) => {
      const next = {
        ArrowLeft: i - 1,
        ArrowRight: i + 1,
        Home: 0,
        End: count - 1,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      buttons[(next + count) % count].focus({ preventScroll: true });
      select(next);
    });
  });
  const wheel = root.querySelector(".history-wheel");
  function settle() {
    movement?.kill();
    gsap.set([events[current], watermark], { clearProps: "transform,opacity" });
    movement = gsap.to(cursor, {
      value: cursor.value + wrap(current - cursor.value),
      ease: "power3.out",
      duration: 0.46,
      onUpdate: place,
    });
  }
  listen(wheel, "pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    dragged = false;
    swipe = {
      x: e.clientX,
      y: e.clientY,
      origin: cursor.value,
      id: e.pointerId,
    };
    e.target.setPointerCapture(e.pointerId);
  });
  listen(wheel, "pointermove", (e) => {
    if (!swipe || swipe.id !== e.pointerId) return;
    const dx = e.clientX - swipe.x;
    if (
      !dragged &&
      Math.abs(dx) < Math.max(7, Math.abs(e.clientY - swipe.y) * 1.3)
    )
      return;
    if (!dragged) {
      movement?.kill();
      gsap.set([events[current], watermark], {
        clearProps: "transform,opacity",
      });
    }
    dragged = true;
    cursor.value =
      swipe.origin -
      gsap.utils.clamp(-1, 1, dx / Math.min(innerWidth * 0.58, 470));
    place();
  });
  listen(wheel, "pointercancel", () => {
    if (swipe && dragged) settle();
    swipe = null;
  });
  listen(wheel, "pointerup", (e) => {
    if (!swipe || swipe.id !== e.pointerId) return;
    const x = e.clientX - swipe.x,
      y = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(x) > Math.max(44, Math.abs(y) * 1.4))
      select(current - Math.sign(x));
    else if (dragged) settle();
  });
  display(0, true);
  return {
    display,
    count,
    destroy() {
      controls.abort();
      movement?.kill();
      for (const item of [...prints, ...events, watermark]) {
        item.removeAttribute("style");
        item.hidden = false;
      }
    },
  };
}
