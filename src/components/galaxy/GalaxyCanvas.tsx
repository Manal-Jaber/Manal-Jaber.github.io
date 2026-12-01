"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Decorative spiral galaxy. Nothing is drawn on the server: the canvas starts
 * transparent, three.js is fetched after the page has painted, and the canvas
 * fades in once the first frame is ready. If WebGL is missing or the script
 * fails to load, the canvas simply stays transparent over the CSS glow.
 */
export function GalaxyCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;

    const load = async () => {
      try {
        const { createGalaxy } = await import("./createGalaxy");
        if (cancelled) return;
        dispose = createGalaxy(canvas, {
          count: window.innerWidth < 768 ? 6000 : 14000,
          animate: !window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches,
          onReady: () => setReady(true),
        });
      } catch {
        // No WebGL, or the chunk failed to load: keep the CSS fallback.
      }
    };

    // Start only after the page has finished loading and the browser is
    // idle, so the galaxy never competes with the page's own content.
    let idle: number | undefined;
    const whenIdle = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(load, { timeout: 4000 })
        : window.setTimeout(load, 500);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idle !== undefined) {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
        else window.clearTimeout(idle);
      }
      dispose?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-ready={ready}
      className={`pointer-events-none transition-opacity duration-1000 motion-reduce:transition-none ${
        ready ? "opacity-100" : "opacity-0"
      } ${className}`}
    />
  );
}
