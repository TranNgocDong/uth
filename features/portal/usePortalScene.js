import { useEffect, useLayoutEffect, useRef, useState } from "react";

export function usePortalScene({ root, drawing, preview, hover, direction }) {
  const canvas = useRef(null);
  const scene = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true,
      mountFrame;
    import("@/graphics/scene/scene")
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
    return () => {
      live = false;
      cancelAnimationFrame(mountFrame);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [root]);

  useLayoutEffect(() => {
    if (ready) scene.current?.holdFront(drawing);
  }, [drawing, ready]);

  useEffect(() => {
    if (ready && !drawing)
      scene.current?.preview(preview, !hover && direction > 0);
  }, [ready, preview, direction, hover, drawing]);

  return { canvas, ready };
}
