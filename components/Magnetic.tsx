"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

export default function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(event: MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  }

  return (
    <div ref={ref} className={className} onMouseMove={move} onMouseLeave={reset} style={{ transition: "transform 180ms ease" }}>
      {children}
    </div>
  );
}
