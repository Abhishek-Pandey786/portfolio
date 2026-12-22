"use client";

import { useEffect, type ReactNode } from "react";
import { animate, inView, MotionConfig } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEW_MARGIN = "0px 0px -10% 0px";
const STAGGER_STEP = 0.05;
const STAGGER_MAX = 0.4;

type Kind = "rise" | "fade" | "mask" | "line" | "stroke";

/**
 * Plays one reveal. Only transform and opacity are animated. The matching
 * hidden start state lives in globals.css under `.js [data-m=...]`.
 */
function play(el: HTMLElement, kind: Kind, delay: number) {
  const base = { ease: EASE, delay };
  if (kind === "rise") {
    const y = Number(el.dataset.mY ?? 16);
    animate(el, { opacity: [0, 1], y: [y, 0] }, { ...base, duration: 0.6 });
  } else if (kind === "fade") {
    animate(el, { opacity: [0, 1] }, { ...base, duration: 0.6 });
  } else if (kind === "mask") {
    animate(el, { y: ["100%", "0%"] }, { ...base, duration: 0.7 });
  } else if (kind === "stroke") {
    // SVG stroke drawn through stroke-dashoffset: var(--draw) (pathLength is normalised to 1).
    animate(el, { "--draw": [1, 0] }, { ...base, duration: 1 });
  } else {
    animate(el, { scaleX: [0, 1] }, { ...base, duration: 0.8 });
  }
}

function once(el: Element, run: () => void) {
  const stop: () => void = inView(
    el,
    () => {
      run();
      stop();
    },
    { margin: VIEW_MARGIN }
  );
}

/**
 * Wires every `[data-m]` element on the page. Server components only declare
 * data attributes; this is the single client entry point for reveals.
 *  - data-m="rise|fade|mask|line|stroke": the effect
 *  - data-m-stagger on a parent: its direct [data-m] children reveal in
 *    sequence (0.05 s apart, 0.4 s at most) when the parent scrolls into view
 *  - data-m-delay="0.35": explicit delay in seconds (used by the hero)
 *  - data-m-y="12": rise distance in px (default 16)
 */
function MotionEngine() {
  useEffect(() => {
    const root = document.documentElement;
    // The head script sets `js` unless reduced motion is requested.
    if (!root.classList.contains("js")) return;
    root.dataset.motion = "ready";

    const owned = new Set<Element>();

    document.querySelectorAll<HTMLElement>("[data-m-stagger]").forEach((group) => {
      const kids = Array.from(
        group.querySelectorAll<HTMLElement>(":scope > [data-m]")
      );
      kids.forEach((kid) => owned.add(kid));
      once(group, () =>
        kids.forEach((kid, i) =>
          play(kid, kid.dataset.m as Kind, Math.min(i * STAGGER_STEP, STAGGER_MAX))
        )
      );
    });

    document.querySelectorAll<HTMLElement>("[data-m]").forEach((el) => {
      if (owned.has(el)) return;
      const delay = Number(el.dataset.mDelay ?? 0);
      once(el, () => play(el, el.dataset.m as Kind, delay));
    });

  }, []);

  return null;
}

/**
 * Global motion settings. `reducedMotion="user"` makes Framer Motion drop
 * transform and layout animations when the visitor prefers reduced motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <MotionEngine />
      {children}
    </MotionConfig>
  );
}
