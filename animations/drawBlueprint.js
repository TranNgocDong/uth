// Explicit keyframes let the browser advance the traces without JS writing to
// every path on each frame. Measure the static geometry in one read pass.
export function drawBlueprint(svg, delay = 0) {
  const paths = [...svg.querySelectorAll(".blueprint-center path")];
  const lengths = paths.map((path) => Math.ceil(path.getTotalLength()));
  const effects = [];
  function play(node, keyframes, start, duration) {
    effects.push(
      node.animate(keyframes, {
        duration,
        delay: delay + start,
        fill: "backwards",
        easing: "cubic-bezier(.32,0,.28,1)",
      }),
    );
  }
  function trace(node, length, start, duration) {
    play(
      node,
      {
        strokeDasharray: [String(length), String(length)],
        strokeDashoffset: [length, 0],
      },
      start,
      duration,
    );
  }
  play(svg.querySelector(".blueprint-grid"), { opacity: [0, 0.12] }, 0, 620);
  svg
    .querySelectorAll("circle")
    .forEach((ring, i) => trace(ring, 1530, 30 + i * 90, 1090));
  play(svg.querySelector(".blueprint-guides"), { opacity: [0, 0.68] }, 80, 790);
  play(
    svg.querySelector(".blueprint-lines"),
    { fillOpacity: [0, 1] },
    210,
    490,
  );
  // Both wings inherit the same normalized dash from their common parent.
  trace(svg.querySelector(".blueprint-wings"), 1, 425, 810);
  paths.forEach((path, i) =>
    trace(path, lengths[i], 55 + 420 * (1 - i / paths.length), 685),
  );
  play(svg.querySelector("text"), { opacity: [0, 1] }, 900, 320);
  return () => effects.forEach((effect) => effect.cancel());
}
