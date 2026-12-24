"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

import { descriptions } from "../hub/modelLabels";
export default function Model({ id }) {
  const [live, ready] = useState(false);
  const canvas = useRef(null),
    meter = useRef(null),
    instance = useRef(null);
  useEffect(() => {
    let canceled = false;
    import("../hub/scene")
      .then(({ mountScene }) => {
        if (!canceled)
          instance.current = mountScene(
            canvas.current,
            meter.current,
            ready,
            id,
          );
      })
      .catch(() => {
        if (!canceled) ready(false);
      });
    return () => {
      canceled = true;
      instance.current?.dispose();
      instance.current = null;
    };
  }, [id]);
  const turn = (delta) => instance.current?.steer((delta * Math.PI) / 9);
  return (
    <div
      className="portal-visual portal-object"
      data-live={live}
      data-model={id}
    >
      <div className="portal-stage">
        <img
          src={id === "bridge" ? "/bridge.webp" : "/models/" + id + ".webp"}
          alt=""
          fetchPriority="high"
        />
        <canvas
          ref={canvas}
          role="img"
          aria-label={"Mô hình 3D · " + descriptions[id]}
        />
      </div>
      <div
        className="gate-compass"
        role="group"
        ref={meter}
        hidden={!live}
        aria-label="Xoay mô hình"
      >
        <button aria-label="Xoay sang trái" onClick={() => turn(-1)}>
          <ChevronLeft size={16} />
        </button>
        <button
          className="gate-ruler"
          aria-label="Đặt lại góc nhìn"
          title="Đặt lại góc nhìn"
          onClick={() => turn(0)}
        >
          <span />
          <RotateCcw size={13} />
        </button>
        <button aria-label="Xoay sang phải" onClick={() => turn(1)}>
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
