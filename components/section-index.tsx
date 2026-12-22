"use client";

import { useEffect, useState } from "react";

import { sectionIndex } from "@/data/portfolio";

/**
 * Desktop-only (>= 1024px) index of the numbered sections. The active link
 * follows the section crossing the upper-middle of the viewport. No animation.
 */
export function SectionIndex() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // First section in page order that sits in the observed band.
        const current = sectionIndex.find((s) => visible.has(s.id));
        setActive(current ? current.id : null);
      },
      // A thin band 35-45% down the viewport decides the active section.
      { rootMargin: "-35% 0px -55% 0px" }
    );
    for (const s of sectionIndex) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <ul className="border-r border-line">
        {sectionIndex.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "true" : undefined}
                className={
                  "flex h-9 w-11 items-center justify-end border-r pr-3 font-mono text-label " +
                  (isActive
                    ? "-mr-px border-signal text-signal"
                    : "border-transparent text-fg-subtle hover:text-fg")
                }
              >
                {s.number}
                <span className="sr-only"> {s.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
