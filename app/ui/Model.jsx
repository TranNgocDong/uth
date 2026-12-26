"use client";
import { useEffect, useRef, useState } from "react";

import { descriptions } from "../hub/modelLabels";
export default function Model({ id }) {
  const [live, ready] = useState(false);
  const canvas = useRef(null),
    instance = useRef(null);
  useEffect(() => {
    let canceled = false;
    import("../hub/scene")
      .then(({ mountScene }) => {
        if (!canceled) instance.current = mountScene(canvas.current, ready, id);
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
          tabIndex={live ? 0 : undefined}
          aria-keyshortcuts={live ? "ArrowLeft ArrowRight Home" : undefined}
          aria-label={"Mô hình 3D · " + descriptions[id]}
        />
      </div>
    </div>
  );
}
