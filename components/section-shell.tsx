import type { ReactNode } from "react";

import { Rule } from "@/components/rule";
import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  className?: string;
  children: ReactNode;
  divider?: boolean;
  /**
   * "default" keeps the original look (animated gradient divider).
   * "editorial" is the typography-led variant: a flat 1px rule and more air.
   */
  variant?: "default" | "editorial";
  /** Id of the heading that names this section (adds aria-labelledby). */
  labelledBy?: string;
};

export function SectionShell({
  id,
  className,
  children,
  divider = true,
  variant = "default",
  labelledBy,
}: SectionShellProps) {
  if (variant === "editorial") {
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

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative scroll-mt-24 px-6 py-16 md:px-10 md:py-20 lg:px-16",
        className
      )}
    >
      {divider && (
        <div className="section-divider absolute left-[10%] right-[10%] top-0" />
      )}
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
