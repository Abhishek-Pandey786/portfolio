import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  gradient?: boolean;
  /**
   * When set (for example "04"), renders the numbered, typography-led heading
   * and ignores `gradient`. Without it the original heading is unchanged.
   */
  number?: string;
  /** Id for the h2, so a section can use aria-labelledby. */
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  gradient = false,
  number,
  id,
}: SectionHeadingProps) {
  if (number) {
    return (
      <div className={cn("max-w-3xl", className)}>
        <p className="overflow-hidden font-mono text-label uppercase text-fg-subtle">
          <span data-m="mask" className="block">
            <span className="text-signal">{number}</span>{" "}
            <span aria-hidden="true">/</span> {eyebrow}
          </span>
        </p>
        <h2 id={id} className="mt-4 text-h2 font-semibold text-fg">
          {/* Mask reveal: the text rises from behind a clipped line box. */}
          <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <span data-m="mask" className="block">
              {title}
            </span>
          </span>
        </h2>
        {description ? (
          <p
            data-m="rise"
            data-m-y="12"
            className="mt-5 max-w-2xl text-body text-fg-muted"
          >
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="text-xs uppercase tracking-[0.28em] text-white/55">
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-3 text-3xl font-semibold leading-tight tracking-tight md:mt-4 md:text-4xl",
          gradient ? "gradient-text" : "text-white"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
