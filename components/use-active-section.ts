"use client";

import { useEffect, useState } from "react";

/**
 * Id of the numbered section that crosses a thin band 35-45% down the
 * viewport, or null (hero, footer). Shared by the header and the index.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = ids.find((id) => visible.has(id));
        setActive(current ?? null);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
    // ids come from the server page and never change during a visit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
}
