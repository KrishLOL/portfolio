"use client";

import { useEffect } from "react";

/**
 * Writes the pointer position into CSS variables: --mx/--my on the element with
 * [data-pointer-area], and --cx/--cy on whichever .glow-card is under the pointer.
 * One listener for the whole page, throttled to animation frames.
 */
export function PointerGlow() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let ev: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!ev) return;
      const area = document.querySelector<HTMLElement>("[data-pointer-area]");
      if (area) {
        const r = area.getBoundingClientRect();
        area.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        area.style.setProperty("--my", `${ev.clientY - r.top}px`);
      }
      const card = (ev.target as Element | null)?.closest?.<HTMLElement>(".glow-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${ev.clientX - r.left}px`);
        card.style.setProperty("--cy", `${ev.clientY - r.top}px`);
      }
    };
    const onMove = (e: PointerEvent) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
