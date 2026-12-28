import Map from "ol/Map.js";
import View from "ol/View.js";
import Overlay from "ol/Overlay.js";
import Feature from "ol/Feature.js";
import { defaults as interactions } from "ol/interaction/defaults.js";
import DragPan from "ol/interaction/DragPan.js";
import { mouseOnly, primaryAction } from "ol/events/condition.js";
import Point from "ol/geom/Point.js";
import LineString from "ol/geom/LineString.js";
import TileLayer from "ol/layer/Tile.js";
import VectorLayer from "ol/layer/Vector.js";
import OSM from "ol/source/OSM.js";
import VectorSource from "ol/source/Vector.js";
import { fromLonLat } from "ol/proj.js";
import { Circle, Fill, Stroke, Style, Text } from "ol/style.js";
import { stops } from "@/features/campuses/campuses";
import roads from "./campusRoute.json";
import "ol/ol.css";

const teal = "#007b79";
const ink = "#103d44";
const fill = (color) => new Fill({ color });
const stroke = (color, width) =>
  new Stroke({ color, width, lineCap: "round", lineJoin: "round" });
// Keep the active path on top where consecutive legs share a road.
const roadStyle = (color, width, zIndex = 0) => [
  new Style({ stroke: stroke("#ffffffee", width + 3), zIndex }),
  new Style({ stroke: stroke(color, width), zIndex: zIndex + 1 }),
];
const routeStyle = roadStyle("#639d9d", 3);
const activeStyle = roadStyle(teal, 5, 2);

function pinStyle(name, offsetX = 0, offsetY = -24) {
  return new Style({
    image: new Circle({
      radius: 6,
      fill: fill(ink),
      stroke: stroke("white", 2.5),
      declutterMode: "none",
    }),
    text:
      name &&
      new Text({
        text: name,
        offsetX,
        offsetY,
        font: '600 12px "Be Vietnam Pro", sans-serif',
        fill: fill(ink),
        padding: [4, 7, 4, 7],
        backgroundFill: fill("#fffffffa"),
        backgroundStroke: stroke("#a2c9c5", 1),
      }),
  });
}

// Map work stays outside React. One unit of progress is one leg of the
// tour, so the short trip across the river remains visible at any speed.
export function createCampusMap(target, slider, { onStop, onPlay, onTiles }) {
  const points = stops.map((s) => fromLonLat(s.point));
  const legs = roads.map(
    (path, i) =>
      new Feature(
        new LineString([
          points[i],
          ...path.map((p) => fromLonLat(p)),
          points[i + 1],
        ]),
      ),
  );
  const route = new VectorSource({ features: legs });
  const dotOnly = pinStyle();
  const labels = stops.map((s) => pinStyle(s.name));
  // Keep the two sites on opposite banks legible in the regional view.
  const overviewLabels = [...labels];
  overviewLabels[1] = pinStyle(stops[1].name, -47, 0);
  overviewLabels[2] = pinStyle(stops[2].name, 47, 2);
  overviewLabels[3] = pinStyle(stops[3].name, 0, 24);
  const pins = points.map(
    (coordinate, index) =>
      new Feature({ geometry: new Point(coordinate), index }),
  );
  const stopsSource = new VectorSource({ features: pins });
  const markers = new VectorLayer({
    source: stopsSource,
    declutter: true,
  });
  const tiles = new OSM({ transition: 160 });
  const view = new View({
    center: points[0],
    zoom: 11,
    minZoom: 8,
    maxZoom: 18,
    enableRotation: false,
  });
  const dot = document.createElement("span");
  dot.className = "campus-dot";
  const marker = new Overlay({
    element: dot,
    positioning: "center-center",
    stopEvent: false,
  });
  const layers = [
    new TileLayer({ source: tiles, className: "campus-basemap" }),
    new VectorLayer({ source: route, style: routeStyle }),
    markers,
  ];
  const map = new Map({
    target,
    view,
    controls: [],
    interactions: interactions({
      altShiftDragRotate: false,
      pinchRotate: false,
      mouseWheelZoom: false,
      dragPan: false,
      shiftDragZoom: false,
    }).extend([
      new DragPan({ condition: (e) => mouseOnly(e) && primaryAction(e) }),
    ]),
    layers,
    overlays: [marker],
  });
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const last = legs.length;
  let frame,
    playing = false,
    progress = 0,
    speed = 1,
    active = -1,
    previous = 0;
  let camera = "leg";
  const duration = () => (motion.matches ? 0 : 550);
  function fit(animate = true) {
    // OpenLayers also reports a size change when the map is disposed.
    const size = map.getSize();
    if (camera === "free" || !size?.every((n) => n > 0)) return;
    pins.forEach((pin, i) => {
      const style =
        camera === "all"
          ? overviewLabels[i]
          : camera === "leg" && i !== active && i !== active + 1
            ? dotOnly
            : labels[i];
      if (pin.getStyle() !== style) pin.setStyle(style);
    });
    const [w, h] = size;
    const pad = Math.min(58, Math.round(Math.min(w, h) * 0.17));
    const geometry =
      camera === "all"
        ? route.getExtent()
        : camera === "point"
          ? points[active].concat(points[active])
          : legs[Math.min(last - 1, active)].getGeometry();
    view.cancelAnimations();
    view.fit(geometry, {
      padding: [
        Math.max(pad, 42),
        Math.max(pad, 68),
        Math.max(pad, 30),
        Math.max(pad, 58),
      ],
      maxZoom: camera === "point" ? 15 : 14,
      duration: animate ? duration() : 0,
    });
  }
  function draw(value, forceFit = false, animate = true) {
    progress = Math.max(0, Math.min(value, last));
    const index = Math.floor(progress);
    if (active !== index) {
      legs[active]?.setStyle(undefined);
      active = index;
      legs[active]?.setStyle(activeStyle);
      onStop(active);
      forceFit = true;
    }
    if (forceFit) fit(animate);
    const label = stops[index].name;
    slider.value = String(Math.round(progress * 1000));
    const position =
      progress === index ? label : label + " đến " + stops[index + 1].name;
    if (slider.getAttribute("aria-valuetext") !== position)
      slider.setAttribute("aria-valuetext", position);
    marker.setPosition(
      index === last
        ? points[last]
        : legs[index].getGeometry().getCoordinateAt(progress - index),
    );
  }
  function pause() {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(frame);
    onPlay(false);
  }
  function advance(now) {
    const delta = Math.max(0, Math.min(100, now - previous));
    previous = now;
    draw(progress + (delta * speed) / 9000);
    if (progress >= last) pause();
    else frame = requestAnimationFrame(advance);
  }
  function play() {
    if (playing) return;
    const fitLeg = camera !== "leg";
    camera = "leg";
    draw(progress === last ? 0 : progress, fitLeg);
    playing = true;
    onPlay(true);
    previous = performance.now();
    frame = requestAnimationFrame(advance);
  }
  function select(index) {
    pause();
    camera = "point";
    draw(index, true);
  }
  function explore() {
    pause();
    if (camera !== "free") pins.forEach((pin, i) => pin.setStyle(labels[i]));
    camera = "free";
  }
  const pinAt = (pixel) =>
    map.forEachFeatureAtPixel(pixel, (f) => f, {
      layerFilter: (l) => l === markers,
      hitTolerance: 8,
    });
  map.on("singleclick", (e) => {
    const pin = pinAt(e.pixel);
    if (pin) select(pin.get("index"));
  });
  map.on("pointermove", (e) => {
    if (!e.dragging) target.style.cursor = pinAt(e.pixel) ? "pointer" : "grab";
  });
  map.on("pointerdrag", (e) => {
    if (e.originalEvent.pointerType === "mouse" || e.activePointers?.length > 1)
      explore();
  });
  map.on("dblclick", explore);
  map.on("keydown", (e) => {
    if (
      ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "+", "-"].includes(
        e.originalEvent.key,
      )
    )
      explore();
  });
  map.on("change:size", () => fit(false));
  let hasTiles = false;
  tiles.on("tileloaderror", () => {
    if (!hasTiles) onTiles(false);
  });
  tiles.on("tileloadend", () => {
    if (!hasTiles) onTiles(true);
    hasTiles = true;
  });
  let visible = false;
  let resume = !motion.matches;
  function reduceMotion() {
    resume = false;
    if (motion.matches) pause();
  }
  motion.addEventListener("change", reduceMotion);
  draw(0, true, false);
  return {
    setVisible(next) {
      if (visible === next) return;
      visible = next;
      if (!visible) {
        resume = playing;
        pause();
      } else {
        map.updateSize();
        if (resume) play();
      }
    },
    select,
    toggle: () => (playing ? pause() : play()),
    setSpeed: (value) => {
      speed = value;
    },
    seek: (value) => {
      pause();
      const reset = camera !== "leg";
      camera = "leg";
      draw(value, reset, false);
    },
    overview() {
      pause();
      camera = "all";
      fit();
    },
    zoom(delta) {
      explore();
      view.animate({
        zoom: view.getZoom() + delta,
        duration: motion.matches ? 0 : 200,
      });
    },
    destroy() {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", reduceMotion);
      view.cancelAnimations();
      map.dispose();
      // Map releases its target, not the layers or data sources it was given.
      for (const layer of layers) layer.dispose();
      stopsSource.dispose();
      route.dispose();
      tiles.dispose();
    },
  };
}
