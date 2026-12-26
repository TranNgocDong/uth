"use client";

import {
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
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
import { HubTransition } from "./Curtain";
import { Brand } from "./Brand";

import { descriptions } from "../hub/modelLabels";
import { mainLinks, gallery } from "./portalLinks";
import PortalMenu from "./PortalMenu";
export default function Hub() {
  const root = useRef(null),
    search = useRef(null),
    scene = useRef(null);
  const canvas = useRef(null);
  const { drawing, replay } = useContext(HubTransition);
  const startedWithDrawing = useRef(drawing);
  const [ready, setReady] = useState(false);
  const surface = useRef(null);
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

  useEffect(() => {
    const node = surface.current;
    let start;
    function begin(e) {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }
    function cancel() {
      start = null;
    }
    function move(e) {
      if (!start || e.touches.length !== 1) return cancel();
      const dx = Math.abs(e.touches[0].clientX - start.clientX);
      const dy = Math.abs(e.touches[0].clientY - start.clientY);
      if (dy > dx && dy > 8) return cancel();
      // Prevent horizontal fling inertia from swallowing the next tap in Chrome.
      if (dx > 8 && dx > dy * 1.4 && e.cancelable) e.preventDefault();
    }
    function end(e) {
      if (!start) return;
      const finger = e.changedTouches[0];
      const dx = finger.clientX - start.clientX;
      const dy = finger.clientY - start.clientY;
      cancel();
      if (Math.abs(dx) >= 32 && Math.abs(dx) > 1.4 * Math.abs(dy))
        step(dx < 0 ? 1 : -1);
    }
    node.addEventListener("touchstart", begin, { passive: true });
    node.addEventListener("touchmove", move, { passive: false });
    node.addEventListener("touchend", end);
    node.addEventListener("touchcancel", cancel);
    return () => {
      node.removeEventListener("touchstart", begin);
      node.removeEventListener("touchmove", move);
      node.removeEventListener("touchend", end);
      node.removeEventListener("touchcancel", cancel);
    };
  }, [step]);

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
    let live = true,
      mountFrame;
    import("../hub/scene")
      .then(({ mountScene }) => {
        if (!live) return;
        // Commit the route before allocating the WebGL context. A cached
        // dynamic import would otherwise do both jobs in one large task.
        mountFrame = requestAnimationFrame(() => {
          if (!live) return;
          try {
            scene.current = mountScene(
              canvas.current,
              setReady,
              null,
              root.current.inert,
            );
          } catch {
            setReady(false);
          }
        });
      })
      .catch(() => {
        if (live) setReady(false);
      });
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
      live = false;
      cancelAnimationFrame(mountFrame);
      media.revert();
      document.removeEventListener("keydown", shortcuts);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    if (ready) scene.current?.holdFront(drawing);
  }, [drawing, ready]);

  useEffect(() => {
    if (ready && !drawing)
      scene.current?.preview(preview, !hover && direction > 0);
  }, [ready, preview, direction, hover, drawing]);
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
