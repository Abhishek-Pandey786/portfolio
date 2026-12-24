import type { ReactNode } from "react";

import { ArchitectureDiagram } from "@/components/sections/architecture-diagram";
import { Rule } from "@/components/rule";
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
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Title and meta stay in view (desktop) while the facts scroll beside them. */}
        <header className="min-w-0 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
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
          <div className="mt-4 flex flex-wrap items-center gap-x-6">
            <a
              href={study.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw inline-flex min-h-11 items-center text-small text-fg underline decoration-line underline-offset-4 hover:text-signal"
            >
              View on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex min-h-11 items-center text-small text-fg underline decoration-line underline-offset-4 hover:text-signal"
              >
                Live demo
                <span className="sr-only"> of {study.title} (opens in a new tab)</span>
              </a>
            ) : null}
          </div>
          {study.liveUrl && study.liveNote ? (
            <p className="text-label text-fg-subtle">{study.liveNote}</p>
          ) : null}
        </header>

        <div className="min-w-0 lg:col-span-8">
          <p data-m="rise" className="text-lead text-fg">
            {study.description}
          </p>

          <h4 className="mt-12 font-mono text-label uppercase text-fg-subtle">
            Key facts
          </h4>
          <div className="relative mt-4">
            <dl data-m-stagger className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  data-m="rise"
                  data-m-y="12"
                  className="relative min-w-0 py-3"
                >
                  <Rule />
                  <dt className="font-mono text-label uppercase text-fg-subtle">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-small text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Rule edge="bottom" />
          </div>

          <h4 className="mt-12 font-mono text-label uppercase text-fg-subtle">
            What I built
          </h4>
          <div className="relative mt-4">
            <ul data-m-stagger>
              {study.highlights.map((item) => (
                <li
                  key={item}
                  data-m="rise"
                  className="relative py-4 text-body text-fg-muted"
                >
                  <Rule />
                  {item}
                </li>
              ))}
            </ul>
            <Rule edge="bottom" />
          </div>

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

      {/* Screenshots use the full content width, in their own row. */}
      {gallery ? <div className="mt-12">{gallery}</div> : null}
    </article>
  );
}
