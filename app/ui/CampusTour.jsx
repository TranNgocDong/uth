"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ChevronDown,
  Maximize,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Route,
  X,
} from "lucide-react";
import { stops } from "./campuses";
import "./campus.css";

export default function CampusTour() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="campus-open"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        Xem hành trình 6 cơ sở <Route size={18} aria-hidden="true" />
      </button>
      {open &&
        createPortal(
          <CampusDialog onClose={() => setOpen(false)} />,
          document.body,
        )}
    </>
  );
}

function CampusDialog({ onClose }) {
  const dialog = useRef(null),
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
    let disposed = false;
    const box = dialog.current;
    box.showModal();
    import("./campusMap")
      .then(({ createCampusMap }) => {
        if (disposed) return;
        map.current = createCampusMap(target.current, slider.current, {
          onStop: setIndex,
          onPlay: setPlaying,
          onTiles: setOnline,
        });
        setStatus("ready");
      })
      .catch((error) => {
        if (!disposed) {
          console.error("Không thể mở bản đồ UTH", error);
          setStatus("error");
        }
      });
    return () => {
      disposed = true;
      map.current?.destroy();
      box.close();
    };
  }, []);

  function visit(i) {
    setIndex(i);
    map.current?.select(i);
  }

  return (
    <dialog
      className="campus-dialog"
      data-lenis-prevent=""
      ref={dialog}
      aria-labelledby="campus-heading"
      onClose={(e) => {
        if (!e.currentTarget.open) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current.close();
      }}
    >
      <div className="campus-shell">
        <div className="campus-header">
          <Route size={23} aria-hidden="true" />
          <h2 id="campus-heading">Hành trình 6 cơ sở UTH</h2>
          <span>Tuyến minh họa</span>
          <button
            type="button"
            aria-label="Đóng bản đồ"
            onClick={() => dialog.current.close()}
          >
            <X size={20} />
          </button>
        </div>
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
                <button
                  aria-label="Phóng to"
                  onClick={() => map.current.zoom(1)}
                >
                  <Plus size={18} />
                </button>
                <button
                  aria-label="Thu nhỏ"
                  onClick={() => map.current.zoom(-1)}
                >
                  <Minus size={18} />
                </button>
              </div>
            ) : (
              <p className="campus-loading" role="status">
                {status === "loading"
                  ? "Đang mở bản đồ…"
                  : "Không tải được bản đồ. Bạn vẫn có thể chọn cơ sở và mở Google Maps."}
              </p>
            )}
            {!online && (
              <span role="status" className="campus-offline">
                Chưa tải được nền bản đồ
              </span>
            )}
            <div className="campus-credit">
              ©{" "}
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
            <p aria-live="polite">{site.address}</p>
            <a href={site.href} target="_blank" rel="noopener noreferrer">
              Mở Google Maps <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
