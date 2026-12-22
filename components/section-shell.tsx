import type { ReactNode } from "react";

import { Rule } from "@/components/rule";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Id of the heading that names this section (adds aria-labelledby). */
  labelledBy?: string;
};

/** A page section: a ruled top edge that draws in, generous spacing, one content column. */
export function SectionShell({
  id,
  className,
  children,
  labelledBy,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative scroll-mt-20 px-6 py-24 md:px-10 md:py-32 lg:px-16",
        className
      )}
    >
      <Rule />
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
