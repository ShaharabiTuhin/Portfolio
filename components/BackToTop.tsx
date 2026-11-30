"use client";

import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      })}
      className="glass grid size-12 place-items-center rounded-full transition hover:-translate-y-1"
      aria-label="Back to top"
      title="Back to top"
    >
      <FiArrowUp aria-hidden="true" className="size-5" />
    </button>
  );
}
