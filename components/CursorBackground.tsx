"use client";

import { useEffect, useRef } from "react";

export default function CursorBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      glow?.style.setProperty("--cursor-x", `${event.clientX}px`);
      glow?.style.setProperty("--cursor-y", `${event.clientY}px`);
      glow?.style.setProperty("--cursor-opacity", "1");
    }

    function onPointerLeave() {
      glow?.style.setProperty("--cursor-opacity", "0");
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
