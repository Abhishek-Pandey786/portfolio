"use client";

import { useEffect, useState } from "react";

import { sectionIndex } from "@/data/portfolio";

/**
 * Id of the numbered section that crosses a thin band 35-45% down the
 * viewport, or null (hero, footer). Shared by the header and the index.
 */
export function useActiveSection(): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = sectionIndex.find((s) => visible.has(s.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    for (const s of sectionIndex) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}
