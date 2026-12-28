import { useEffect, useRef } from "react";

export function usePortalSwipe(step) {
  const surface = useRef(null);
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
  }, [step, surface]);

  return surface;
}
