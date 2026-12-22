import { cn } from "@/lib/utils";

/**
 * A 1px ruled line that draws in from the left when it scrolls into view.
 * The parent must be `relative`. Fully drawn without JS or with reduced motion.
 */
export function Rule({
  edge = "top",
  className,
  delay,
}: {
  edge?: "top" | "bottom";
  className?: string;
  /** Seconds to wait before drawing (used by the hero sequence). */
  delay?: number;
}) {
  return (
    <span
      aria-hidden="true"
      data-m="line"
      data-m-delay={delay}
      className={cn(
        "pointer-events-none absolute inset-x-0 h-px origin-left bg-line",
        edge === "top" ? "top-0" : "bottom-0",
        className
      )}
    />
  );
}
