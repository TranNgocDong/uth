import { gsap } from "gsap";

// Both the route change and the footer draw the same façade, at different speeds.
export function drawBlueprint(svg) {
  const q = gsap.utils.selector(svg);
  const lines = q(".blueprint-lines path");
  const lengths = lines.map((path) => Math.ceil(path.getTotalLength()));
  return gsap
    .timeline({ paused: true })
    .from(q(".blueprint-grid"), { opacity: 0, duration: 0.46 }, 0)
    .fromTo(
      q("circle"),
      { strokeDasharray: "1530 1530", strokeDashoffset: 1530 },
      {
        strokeDashoffset: 0,
        duration: 0.83,
        stagger: 0.06,
        ease: "power2.out",
      },
      0.02,
    )
    .from(q(".blueprint-guides"), { opacity: 0, duration: 0.6 }, 0.05)
    .from(q(".blueprint-lines"), { fillOpacity: 0, duration: 0.37 }, 0.18)
    .fromTo(
      lines,
      {
        strokeDasharray: (i) => `${lengths[i]} ${lengths[i]}`,
        strokeDashoffset: (i) => lengths[i],
      },
      {
        strokeDashoffset: 0,
        duration: 0.49,
        stagger: { amount: 0.43, from: "end" },
        ease: "power2.out",
      },
      0.05,
    )
    .from(q("text"), { opacity: 0, duration: 0.22 }, 0.73);
}
