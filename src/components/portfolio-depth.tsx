"use client";

import { useEffect, useRef } from "react";

export function PortfolioDepth() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let disposed = false;
    let stop: (() => void) | undefined;
    const surface = canvas.current;
    if (!surface) return;

    void import("@/lib/sculpture-scene").then(({ mountSculpture }) => {
      if (!disposed) stop = mountSculpture(surface);
    }).catch(() => {
      if (!disposed && surface.parentElement) surface.parentElement.dataset.sculpturePhase = "unavailable";
    });

    return () => {
      disposed = true;
      stop?.();
    };
  }, []);

  return (
    <div className="portfolio-depth" aria-hidden="true">
      <canvas ref={canvas} />
      <noscript><div className="sculpture-poster" /></noscript>
    </div>
  );
}
