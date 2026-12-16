import type { ReactNode } from "react";

import { ArchitectureDiagram } from "@/components/sections/architecture-diagram";
import type { CaseStudy } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Full class names so Tailwind can see them.
const MARKER_CLASS: Record<CaseStudy["marker"], string> = {
  campussync: "bg-marker-campussync",
  cuma: "bg-marker-cuma",
};

type Props = {
  study: CaseStudy;
  /** Screenshot gallery, when the project has real screenshots. Nothing renders otherwise. */
  gallery?: ReactNode;
};

export function CaseStudyView({ study, gallery }: Props) {
  const titleId = `${study.slug}-title`;
  const facts = [...study.specs, { label: "Stack", value: study.stack.join(", ") }];
  const reflection =
    study.reflection?.status === "confirmed" ? study.reflection.value : null;

  return (
    <article aria-labelledby={titleId}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
        <header className="min-w-0 lg:col-span-4">
          <p className="flex items-center gap-3 font-mono text-label uppercase text-fg-subtle">
            <span
              aria-hidden="true"
              className={cn("h-2 w-2 shrink-0", MARKER_CLASS[study.marker])}
            />
            {study.category}
          </p>
          <h3 id={titleId} className="mt-3 text-h2 font-semibold text-fg">
            {study.title}
          </h3>
          <a
            href={study.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center text-small text-fg underline decoration-line underline-offset-4 hover:text-signal hover:decoration-signal"
          >
            View on GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </header>
        <p className="min-w-0 text-lead text-fg lg:col-span-8">
          {study.description}
        </p>
      </div>

      {gallery ? <div className="mt-6">{gallery}</div> : null}

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4">
          <h4 className="font-mono text-label uppercase text-fg-subtle">
            Key facts
          </h4>
          <dl className="mt-4 border-b border-line">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-line py-3">
                <dt className="font-mono text-label uppercase text-fg-subtle">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-small text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <h4 className="font-mono text-label uppercase text-fg-subtle">
            What I built
          </h4>
          <ul className="mt-4 border-b border-line">
            {study.highlights.map((item) => (
              <li
                key={item}
                className="border-t border-line py-4 text-body text-fg-muted"
              >
                {item}
              </li>
            ))}
          </ul>

          <ArchitectureDiagram architecture={study.architecture} name={study.title} />

          {reflection ? (
            <div className="mt-12">
              <h4 className="font-mono text-label uppercase text-fg-subtle">
                What I&apos;d do differently
              </h4>
              <p className="mt-4 max-w-2xl text-body text-fg-muted">
                {reflection.body}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
