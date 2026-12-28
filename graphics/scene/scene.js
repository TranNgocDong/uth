import * as T from "three";
import { makeUtility } from "./utilityModels";
import { makeBridge } from "./bridge";
import { makeModel } from "./models";
import { gallery } from "@/components/navigation/portalLinks";
import { gsap } from "gsap";

const palette = {
  ink: "#111f23",
  teal: "#036765",
  muted: "#719091",
  red: "#e62c3c",
  paper: "#f0f1ed",
};
const tau = Math.PI * 2;
const homeAngle = 0.71;

// Only the portal downloads WebGL. Keep the poster visible until a real frame is ready.
export function mountScene(canvas, onReady, single, holdAtStart = false) {
  const context = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setClearColor(0x000000, 0);
  const world = new T.Scene(),
    ortho = new T.OrthographicCamera(),
    perspective = new T.PerspectiveCamera();
  const sun = new T.DirectionalLight("#ffffff", 2.25);
  sun.position.set(-5, 10, 4);
  world.add(new T.HemisphereLight("#ffffff", "#c6dadb", 1.65), sun);
  const models = new Map();
  const wipe = { progress: 1, fromRight: false };
  let current = single || gallery[0][2],
    last = null,
    elapsed = 0,
    start = 0,
    frame,
    tween;
  let w,
    h,
    angle = homeAngle,
    goal = angle,
    pitch = 0.305,
    tilt = pitch,
    drag = null;
  let held = holdAtStart,
    manual = false,
    active = true;

  function get(id) {
    if (!models.has(id)) {
      const group =
        id === "bridge"
          ? makeBridge(T, palette)
          : ["directory", "services", "notices", "certificate"].includes(id)
            ? makeUtility(T, id, palette)
            : makeModel(T, id, palette, invalidate);
      models.set(id, group);
      world.add(group);
    }
    return models.get(id);
  }
  function render(id) {
    const group = get(id);
    for (const other of models.values()) other.visible = group === other;
    if (id === "bridge") {
      group.rotation.y = angle;
      group.userData.travel(elapsed);
      // Fit the full span at every angle, including the end-on views.
      const span = Math.max(
        17.15,
        Math.abs(Math.cos(angle)) * 18.56 +
          Math.abs(Math.sin(angle)) * 2.25 +
          0.62,
      );
      const rise =
        8.27 * Math.cos(pitch) +
        13.8 * Math.abs(Math.sin(angle)) * Math.sin(pitch);
      const height = Math.max(10.15, rise + 1.15, (span * h) / w);
      const width = (height * w) / h;
      ortho.left = -width / 2;
      ortho.right = width / 2;
      // Center the deck and pier footings while the camera tilts.
      const lift =
        0.38 * Math.cos(pitch) -
        2.45 * Math.abs(Math.sin(angle)) * Math.sin(pitch);
      ortho.top = height / 2 + lift;
      ortho.bottom = -height / 2 + lift;
      ortho.position.set(0, 20 * Math.sin(pitch), 20 * Math.cos(pitch));
      ortho.lookAt(0, 0, 0);
      ortho.updateProjectionMatrix();
      renderer.render(world, ortho);
    } else {
      group.rotation.y = angle - homeAngle;
      group.rotation.x = pitch - 0.305;
      const fitted = id === "admission" || id === "news";
      const area =
        single || w < 520
          ? Math.max(fitted ? 8.4 : 8.2, ((fitted ? 14.6 : 13.6) * h) / w)
          : Math.max(9.5, (16.45 * h) / w);
      perspective.aspect = w / h;
      perspective.fov = (2 * Math.atan(area / 30.5) * 180) / Math.PI;
      perspective.position.set(0, 2.8, 15);
      perspective.lookAt(0, 0, 0);
      perspective.updateProjectionMatrix();
      renderer.render(world, perspective);
    }
  }

  function paint() {
    if (!w || !h || !active) return;
    if (last && wipe.progress < 1) {
      const edge = Math.round(w * wipe.progress);
      renderer.setScissorTest(true);
      renderer.setScissor(wipe.fromRight ? 0 : edge, 0, w - edge, h);
      render(last);
      renderer.setScissor(wipe.fromRight ? w - edge : 0, 0, edge, h);
      render(current);
      renderer.setScissorTest(false);
    } else render(current);
  }
  function tick(t) {
    frame = 0;
    if (!active || held || document.hidden || paused || offscreen) return;
    const dt = Math.min(0.066, (t - start) / 1000);
    start = t;
    if (!reduced.matches) {
      elapsed += dt;
      if (!manual)
        goal =
          homeAngle +
          (single
            ? Math.sin(elapsed * 0.34) * 0.21
            : Math.sin(elapsed * 0.38) * 0.24);
    }
    if (current === "news" || current === "certificate")
      goal = T.MathUtils.clamp(goal, homeAngle - 0.9, homeAngle + 0.9);
    const k = reduced.matches ? 1 : 1 - Math.exp(-dt * 13);
    angle += (goal - angle) * k;
    pitch += (tilt - pitch) * k;
    paint();
    if (
      !reduced.matches &&
      (wipe.progress < 1 ||
        current === "bridge" ||
        !manual ||
        Math.abs(goal - angle) > 0.0001 ||
        Math.abs(tilt - pitch) > 0.0001)
    )
      frame = requestAnimationFrame(tick);
  }
  function invalidate() {
    if (!frame && active && !held && !paused && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  function size(force = false) {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!active || !width || !height) return;
    const ratio = Math.min(
      devicePixelRatio,
      width < 650 ? 1.8 : 1.5,
      Math.sqrt(1650000 / (width * height)),
    );
    // ResizeObserver fires once after observing, even if the initial size
    // was already painted. Avoid reallocating the buffer and drawing twice.
    if (
      !force &&
      width === w &&
      height === h &&
      ratio === renderer.getPixelRatio()
    )
      return;
    w = width;
    h = height;
    renderer.setDrawingBufferSize(w, h, ratio);
    paint();
  }
  function preview(next, fromRight = false) {
    if (disposed || held || current === next) return;
    tween?.kill();
    last = wipe.progress > 0.5 ? current : last;
    current = next;
    wipe.fromRight = fromRight;
    angle = goal = homeAngle;
    tilt = pitch = 0.305;
    manual = false;
    get(next);
    wipe.progress = reduced.matches || last === current ? 1 : 0;
    if (wipe.progress === 0) {
      tween = gsap.to(wipe, {
        progress: 1,
        duration: 0.62,
        ease: "power2.inOut",
        onComplete: () => {
          last = null;
        },
      });
    }
    invalidate();
  }
  // Keep the front elevation aligned with the drawing during the entrance.
  function holdFront(hold) {
    if (disposed || single || held === hold) return;
    held = hold;
    if (!held) {
      invalidate();
      return;
    }
    tween?.kill();
    last = drag = null;
    wipe.progress = 1;
    current = gallery[0][2];
    angle = goal = homeAngle;
    pitch = tilt = 0.305;
    manual = false;
    elapsed = 0;
    paint();
  }
  function steer(amount) {
    manual = true;
    if (amount === 0) {
      angle = homeAngle + ((angle - homeAngle) % tau);
      if (angle - homeAngle > Math.PI) angle -= tau;
      if (homeAngle - angle > Math.PI) angle += tau;
      goal = homeAngle;
      tilt = 0.305;
    } else goal += amount;
    invalidate();
  }
  function keydown(e) {
    if (held || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const step = Math.PI / (single ? 9 : 8);
    if (e.key === "ArrowLeft") steer(-step);
    else if (e.key === "ArrowRight") steer(step);
    else if (e.key === "Home") steer(0);
    else return;
    e.preventDefault();
  }
  function grab(e) {
    // The hub uses touch swipes to browse. A detail page always rotates its own model.
    if (
      held ||
      !e.isPrimary ||
      e.button !== 0 ||
      (!single && e.pointerType === "touch")
    )
      return;
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, angle, pitch };
    manual = true;
    goal = angle;
    tilt = pitch;
  }
  function turn(e) {
    if (!drag || !canvas.hasPointerCapture(e.pointerId)) return;
    goal = drag.angle + ((e.clientX - drag.x) * tau) / w;
    tilt = T.MathUtils.clamp(
      drag.pitch + ((e.clientY - drag.y) * 1.12) / h,
      0.06,
      0.75,
    );
    invalidate();
  }
  function release() {
    drag = null;
  }
  function lost(e) {
    e.preventDefault();
    active = false;
    onReady(false);
  }
  function restored() {
    active = true;
    size(true);
    invalidate();
    onReady(true);
  }
  const events = [
    [canvas, "keydown", keydown],
    [canvas, "pointerdown", grab],
    [canvas, "pointermove", turn],
    [canvas, "lostpointercapture", release],
    [canvas, "webglcontextlost", lost],
    [canvas, "webglcontextrestored", restored],
    [reduced, "change", invalidate],
    [document, "visibilitychange", invalidate],
  ];
  // The modal covers the model. Stop rendering until the dialog closes.
  let paused = !!document.querySelector("dialog[open]"),
    offscreen = false;
  const visibility = new IntersectionObserver(([entry]) => {
    offscreen = !entry.isIntersecting;
    if (!offscreen) invalidate();
  });
  const modalObserver = new MutationObserver(() => {
    paused = !!document.querySelector("dialog[open]");
    if (!paused) invalidate();
  });
  const observer = new ResizeObserver(() => size());

  function startRendering() {
    if (!active) return;
    observer.observe(canvas);
    size();
    invalidate();
    onReady(true);
  }

  // Context loss is recoverable. Disposal is final, including after a failed
  // asynchronous first frame when React already holds the controller.
  let disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    active = false;
    events.forEach(([node, event, fn]) => node.removeEventListener(event, fn));
    observer.disconnect();
    visibility.disconnect();
    modalObserver.disconnect();
    cancelAnimationFrame(frame);
    tween?.kill();
    const resources = new Set();
    world.traverse((o) => {
      if (o.isInstancedMesh) resources.add(o);
      if (o.geometry) resources.add(o.geometry);
      if (o.material) resources.add(o.material);
      if (o.material?.map) resources.add(o.material.map);
    });
    resources.forEach((r) => r.dispose());
    renderer.dispose();
  }

  function startupFailed() {
    if (disposed) return;
    dispose();
    onReady(false);
  }

  try {
    events.forEach(([node, event, fn]) => node.addEventListener(event, fn));
    visibility.observe(canvas);
    document.querySelectorAll("dialog").forEach((node) =>
      modalObserver.observe(node, {
        attributes: true,
        attributeFilter: ["open"],
      }),
    );
    // The aligned poster covers shader compilation during the entrance.
    if (holdAtStart) {
      get(current);
      renderer
        .compileAsync(world, perspective)
        .then(startRendering, startRendering)
        .catch(startupFailed);
    } else {
      startRendering();
    }
  } catch {
    startupFailed();
    return;
  }

  return { preview, holdFront, dispose };
}
