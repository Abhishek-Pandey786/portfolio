import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

export function ResumeCtaSection() {
  return (
    <SectionShell id="resume" variant="editorial" labelledBy="resume-title">
      <SectionHeading
        number="07"
        eyebrow="Resume"
        title={siteConfig.resume.title}
        id="resume-title"
      />

      <div
        data-m-stagger
        className="relative mt-12 flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between"
      >
        <Rule />
        <Rule edge="bottom" />
        <p data-m="rise" className="max-w-xl text-body text-fg-muted">
          {siteConfig.resume.description}
        </p>
        <a
          href={siteConfig.resume.url}
          download
          data-m="rise"
          className="link-draw inline-flex min-h-11 shrink-0 items-center self-start text-body font-medium text-signal underline underline-offset-4 hover:text-fg md:self-auto"
        >
          Download PDF
        </a>
      </div>
    </SectionShell>
  );
}
