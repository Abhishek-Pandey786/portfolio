import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Section number such as "04". */
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  /** Id for the h2, so a section can use aria-labelledby. */
  id?: string;
};

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  className,
  id,
}: SectionHeadingProps) {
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
