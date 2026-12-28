"use client";

import { useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Rotate3D,
  Search,
  RotateCcw,
} from "lucide-react";
import { gsap } from "gsap";
import BlueprintFooter from "./BlueprintFooter";
import { HubTransition } from "@/animations/Curtain";
import { Brand } from "@/components/ui/Brand";

import { descriptions } from "@/graphics/scene/modelLabels";
import { mainLinks, gallery } from "@/components/navigation/portalLinks";
import PortalMenu from "@/components/navigation/PortalMenu";
import { usePortalSwipe } from "./usePortalSwipe";
import { usePortalScene } from "./usePortalScene";

export default function Hub() {
  const root = useRef(null),
    search = useRef(null);
  const { drawing, replay } = useContext(HubTransition);
  const startedWithDrawing = useRef(drawing);
  const [{ index, direction }, setSelection] = useState({
    index: 0,
    direction: 0,
  });
  const [hover, setHover] = useState(null);
  const [label, href, preview] = hover || gallery[index];

  const step = useCallback((delta) => {
    setHover(null);
    setSelection(({ index }) => ({
      index: (index + delta + gallery.length) % gallery.length,
      direction: delta,
    }));
  }, []);

  const surface = usePortalSwipe(step);
  const { canvas, ready } = usePortalScene({
    root,
    drawing,
    preview,
    hover,
    direction,
  });

  function previewLink(link) {
    const [title, url, id] = link;
    return (
      <a
        key={id}
        className={id === "certificate" ? "gate-extra" : undefined}
        href={url}
        data-portal-page=""
        onPointerMove={(e) => {
          if (e.pointerType === "mouse" && hover !== link) setHover(link);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setHover(null);
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) setHover(link);
        }}
        onBlur={() => setHover(null)}
      >
        {title}
        <ArrowUpRight size={19} />
      </a>
    );
  }

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (startedWithDrawing.current) return;
      const q = gsap.utils.selector(root.current);
      gsap.from(q(".gate-heading span"), {
        yPercent: 30,
        opacity: 0,
        duration: 0.72,
        ease: "power4.out",
        stagger: 0.08,
        clearProps: "transform,opacity",
      });
      gsap.from(q(".gate-sections a"), {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.04,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    });
    function shortcuts(e) {
      if (
        !root.current?.inert &&
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !document.querySelector("dialog[open]") &&
        !e.target.matches("input,textarea,select,[contenteditable]")
      ) {
        e.preventDefault();
        search.current?.click();
      }
    }
    document.addEventListener("keydown", shortcuts);
    return () => {
      media.revert();
      document.removeEventListener("keydown", shortcuts);
    };
  }, []);

  function playAgain() {
    setHover(null);
    setSelection({ index: 0, direction: 0 });
    if (location.hash === "#lien-he") {
      history.replaceState(null, "", location.pathname + location.search);
    }
    document.getElementById("top")?.focus({ preventScroll: true });
    replay();
  }
  return (
    <>
      <main
        inert={drawing}
        id="uth-hub"
        aria-label="Cổng thông tin UTH"
        className="gate"
        ref={root}
        data-live={ready}
        data-scene={preview}
      >
        <header className="gate-top">
          <a href="/" data-back-experience="" aria-label="Trang chủ UTH">
            <Brand />
          </a>
          <a className="gate-back" href="/" data-back-experience="">
            <ArrowLeft size={15} />
            Trang chủ
          </a>
          <button
            type="button"
            className="gate-replay"
            aria-label="Xem lại chuyển cảnh"
            onClick={playAgain}
          >
            <RotateCcw size={16} /> <span>Xem lại</span>
          </button>
        </header>
        <PortalMenu />
        <div className="gate-intro">
          <h1 className="gate-heading">
            <span>Cổng</span>{" "}
            <span>
              thông tin
              <i />
            </span>
          </h1>
          <button
            ref={search}
            className="gate-search"
            data-open-search=""
            aria-label="Tìm kiếm thông tin UTH"
            aria-keyshortcuts="/"
          >
            <Search size={19} aria-hidden="true" />
            Tìm kiếm<kbd>/</kbd>
          </button>
          <nav className="gate-quick" aria-label="Truy cập nhanh">
            {gallery.slice(mainLinks.length).map(previewLink)}
          </nav>
        </div>
        <div className="gate-stage">
          <div className="gate-model" ref={surface}>
            <img
              className="gate-poster"
              src={"/models/" + (ready ? "admission" : preview) + ".webp"}
              draggable={false}
              aria-hidden="true"
              alt=""
              fetchPriority="high"
            />
            <canvas
              ref={canvas}
              role="img"
              tabIndex={ready ? 0 : undefined}
              aria-keyshortcuts={
                ready ? "ArrowLeft ArrowRight Home" : undefined
              }
              aria-label={
                (ready ? "Mô hình 3D · " : "") + descriptions[preview]
              }
            />
          </div>
          {ready && (
            <span className="gate-hint">
              <Rotate3D size={19} />
              Kéo để xoay
            </span>
          )}
          <div
            className="gate-gallery"
            role="group"
            aria-label="Xem mô hình theo chuyên mục"
          >
            <span className="gate-gesture">Vuốt ngang để đổi mô hình</span>
            <button
              type="button"
              aria-label="Mô hình trước"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={20} />
            </button>
            <a
              href={href}
              aria-live="polite"
              aria-atomic="true"
              data-portal-page=""
            >
              {label}
              <ArrowUpRight size={16} />
            </a>
            <button
              type="button"
              aria-label="Mô hình tiếp theo"
              onClick={() => step(1)}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <nav aria-label="Chuyên mục" className="gate-sections">
          {mainLinks.map(previewLink)}
        </nav>
        <a href="#lien-he" className="gate-contact">
          Liên hệ <ArrowDown size={16} />
        </a>
      </main>
      <BlueprintFooter onReplay={playAgain} />
    </>
  );
}
