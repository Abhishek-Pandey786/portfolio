"use client";

import { useEffect, useRef } from "react";

/**
 * A faint amber spotlight that follows the cursor inside the hero only.
 * Moves with transform (rAF-throttled), fades in with opacity, and is skipped
 * on touch devices and when the visitor prefers reduced motion.
 */
export function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest("section");
    if (!el || !host) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      x = event.clientX - box.left - 300;
      y = event.clientY - box.top - 300;
      el.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 h-[600px] w-[600px] opacity-0 transition-opacity duration-500 [background:radial-gradient(closest-side,color-mix(in_srgb,var(--color-signal)_10%,transparent),transparent)] motion-reduce:hidden"
    />
  );
}
