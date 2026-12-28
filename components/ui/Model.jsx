"use client";
import { useEffect, useRef, useState } from "react";

import { Move3d } from "lucide-react";
import { descriptions } from "@/graphics/scene/modelLabels";
export default function Model({ id }) {
  const [live, ready] = useState(false);
  const canvas = useRef(null),
    instance = useRef(null),
    selection = useRef(id);
  useEffect(() => {
    selection.current = id;
    instance.current?.preview(id);
  }, [id]);
  useEffect(() => {
    let canceled = false;
    import("@/graphics/scene/scene")
      .then(({ mountScene }) => {
        if (!canceled)
          instance.current = mountScene(
            canvas.current,
            ready,
            selection.current,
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
  }, []);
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
      {live && (
        <span className="rotate-hint" aria-hidden="true">
          <Move3d size={16} /> Kéo để xoay
        </span>
      )}
    </div>
  );
}
