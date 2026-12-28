"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Maximize,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from "lucide-react";
import { stops } from "./campuses";
import "./campus.css";

export default function CampusTour() {
  const root = useRef(null),
    map = useRef(null),
    target = useRef(null),
    slider = useRef(null);
  const [status, setStatus] = useState("loading");
  const [online, setOnline] = useState(true);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const site = stops[index];
  const ready = status === "ready";
  const finished = index === stops.length - 1;
  const PlayIcon = playing ? Pause : finished ? RotateCcw : Play;

  useEffect(() => {
    const panel = root.current;
    const story = panel.closest("#uth-experience, #m-experience");
    const chapter = panel.closest("article");
    let disposed = false,
      pending = false,
      visible = false;

    // Sticky chapters share the viewport. Only the current one is on screen.
    const update = () => {
      if (disposed) return;
      const active =
        visible &&
        !document.hidden &&
        (!story?.hasAttribute("data-story") ||
          story.dataset.current === chapter.id);
      if (map.current) {
        map.current.setVisible(active);
        return;
      }
      if (!active || pending) return;
      pending = true;
      import("@/graphics/map/campusMap")
        .then(({ createCampusMap }) => {
          if (disposed) return;
          map.current = createCampusMap(target.current, slider.current, {
            onStop: setIndex,
            onPlay: setPlaying,
            onTiles: setOnline,
          });
          setStatus("ready");
          update();
        })
        .catch((error) => {
          if (!disposed) {
            console.error("Không thể mở bản đồ UTH", error);
            setStatus("error");
          }
        });
    };
    const viewport = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
        update();
      },
      { threshold: [0, 0.2] },
    );
    viewport.observe(panel);
    const changes = new MutationObserver(update);
    if (story)
      changes.observe(story, {
        attributes: true,
        attributeFilter: ["data-story", "data-current"],
      });
    document.addEventListener("visibilitychange", update);
    return () => {
      disposed = true;
      changes.disconnect();
      viewport.disconnect();
      document.removeEventListener("visibilitychange", update);
      map.current?.destroy();
      map.current = null;
    };
  }, []);

  function visit(i) {
    setIndex(i);
    map.current?.select(i);
  }

  return (
    <div
      className="campus-tour"
      ref={root}
      role="group"
      aria-label="Hành trình minh họa qua 6 cơ sở UTH"
    >
      <div className="campus-stage">
        <div className="campus-canvas">
          <div
            className="campus-map"
            ref={target}
            tabIndex={0}
            role="region"
            aria-label="Bản đồ các cơ sở UTH"
          />
          {ready ? (
            <div className="campus-tools">
              <button
                aria-label="Xem toàn tuyến"
                title="Xem toàn tuyến"
                onClick={() => map.current.overview()}
              >
                <Maximize size={17} />
              </button>
              <button aria-label="Phóng to" onClick={() => map.current.zoom(1)}>
                <Plus size={18} />
              </button>
              <button aria-label="Thu nhỏ" onClick={() => map.current.zoom(-1)}>
                <Minus size={18} />
              </button>
            </div>
          ) : (
            <span className="campus-loading" role="status">
              {status === "loading"
                ? "Đang mở bản đồ…"
                : "Không tải được bản đồ. Bạn vẫn có thể chọn cơ sở và mở Google Maps."}
            </span>
          )}
          {!online && (
            <span role="status" className="campus-offline">
              Chưa tải được nền bản đồ
            </span>
          )}
          <div className="campus-credit">
            <span>Tuyến minh họa · </span>©{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
            >
              OpenStreetMap contributors
            </a>{" "}
            ·{" "}
            <a
              href="https://project-osrm.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              OSRM
            </a>
          </div>
        </div>
        <div className="campus-playback">
          <button
            className="campus-play"
            aria-label={
              playing ? "Tạm dừng" : finished ? "Phát lại" : "Phát hành trình"
            }
            disabled={!ready}
            onClick={() => map.current.toggle()}
          >
            <PlayIcon size={18} fill={finished ? "none" : "currentColor"} />
          </button>
          <input
            ref={slider}
            type="range"
            min="0"
            max={(stops.length - 1) * 1000}
            step="1"
            defaultValue="0"
            disabled={!ready}
            aria-label="Vị trí trên hành trình"
            onInput={(e) =>
              map.current.seek(e.currentTarget.valueAsNumber / 1000)
            }
          />
          <label className="campus-speed">
            <select
              aria-label="Tốc độ di chuyển"
              value={speed}
              disabled={!ready}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSpeed(v);
                map.current.setSpeed(v);
              }}
            >
              {[0.5, 1, 1.5, 2].map((v) => (
                <option key={v} value={v}>
                  {v}×
                </option>
              ))}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </label>
        </div>
      </div>
      <div className="campus-directory">
        <ol aria-label="Các điểm dừng">
          {stops.map(({ name }, i) => (
            <li key={name}>
              <button
                disabled={status === "loading"}
                onClick={() => visit(i)}
                aria-current={index === i ? "step" : undefined}
              >
                <span aria-hidden="true" />
                {name}
              </button>
            </li>
          ))}
        </ol>
        <label className="campus-select">
          <select
            aria-label="Chọn cơ sở"
            disabled={status === "loading"}
            value={index}
            onChange={(e) => visit(Number(e.target.value))}
          >
            {stops.map(({ name }, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
          <ChevronDown size={17} aria-hidden="true" />
        </label>
        <div className="campus-address">
          <span>{site.address}</span>
          <a href={site.href} target="_blank" rel="noopener noreferrer">
            Google Maps <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
