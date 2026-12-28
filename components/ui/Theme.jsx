"use client";
import { useState, useEffect } from "react";
import { Icon } from "./Icon";

export function Theme() {
  const [night, set] = useState(false);
  useEffect(() => {
    const el = document.documentElement;
    const sync = () => set(el.classList.contains("dark"));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(el, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return (
    <button
      aria-label="Đổi màu giao diện"
      aria-pressed={night}
      className="circle"
      onClick={() => {
        const on = document.documentElement.classList.toggle("dark");
        try {
          localStorage.setItem("uth-theme", on ? "teal" : "cobalt");
        } catch {}
      }}
    >
      <Icon>{night ? "light_mode" : "dark_mode"}</Icon>
    </button>
  );
}
