"use client";

import { motion, useScroll, useSpring } from "framer-motion";

import { useActiveSection } from "@/components/use-active-section";

/**
 * Desktop-only (>= 1024px) index of the numbered sections. The active marker
 * slides between links and a thin amber line fills with page scroll.
 * With reduced motion the marker simply jumps and the fill is not drawn.
 */
export type SectionIndexItem = { id: string; number: string; label: string };

export function SectionIndex({ items }: { items: readonly SectionIndexItem[] }) {
  const active = useActiveSection(items.map((item) => item.id));
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <nav
      aria-label="Sections"
      className="fixed right-2 top-1/2 z-30 hidden -translate-y-1/2 lg:block"
    >
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 top-0 w-px bg-line"
        />
        {/* Always rendered (same markup on server and client); hidden by CSS under reduced motion. */}
        <motion.span
          aria-hidden="true"
          style={{ scaleY: fill }}
          className="absolute bottom-0 right-0 top-0 w-px origin-top bg-signal motion-reduce:hidden"
        />
        <ul className="relative">
          {items.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id} className="relative">
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={
                    "flex h-9 w-11 items-center justify-end pr-3 font-mono text-label " +
                    (isActive ? "text-signal" : "text-fg-subtle hover:text-fg")
                  }
                >
                  {s.number}
                  <span className="sr-only"> {s.label}</span>
                </a>
                {isActive ? (
                  <motion.span
                    layoutId="index-marker"
                    aria-hidden="true"
                    className="absolute inset-y-1 right-0 w-0.5 bg-signal"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
