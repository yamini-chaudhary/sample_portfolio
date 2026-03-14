"use client";

import { useEffect, useRef } from "react";

export default function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Disable on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let latestX = 0;
    let latestY = 0;
    let needsUpdate = false;

    const onMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;

      if (!needsUpdate) {
        needsUpdate = true;
        rafId = requestAnimationFrame(() => {
          el.style.opacity = "1";
          el.style.setProperty("--cursor-x", `${latestX}px`);
          el.style.setProperty("--cursor-y", `${latestY}px`);
          needsUpdate = false;
        });
      }
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      
    />
  );
}
