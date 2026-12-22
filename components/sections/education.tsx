import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

export function EducationSection() {
  return (
    <SectionShell id="education" labelledBy="education-title">
      <SectionHeading
        number="06"
        eyebrow="Education"
        title={siteConfig.education.title}
        id="education-title"
      />

      <div className="relative mt-12">
        <ul data-m-stagger>
          {siteConfig.education.items.map((item) => (
            <li
              key={item.institution}
              data-m="rise"
              className="relative grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-16"
            >
              <Rule />
              <p className="font-mono text-label text-fg-subtle lg:col-span-4">
                {item.period}
              </p>
              <div className="min-w-0 lg:col-span-8">
                <h3 className="text-h3 font-semibold text-fg">
                  {item.institution}
                </h3>
                <p className="mt-1 text-body text-signal">{item.cgpa}</p>
                <p className="mt-4 max-w-2xl text-body text-fg-muted">
                  {item.description}
                </p>
                {item.coursework.length > 0 ? (
                  <p className="mt-4 max-w-2xl text-body text-fg-muted">
                    <span className="font-mono text-label uppercase text-fg-subtle">
                      Relevant coursework
                    </span>
                    <br />
                    {item.coursework.join(" · ")}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
        <Rule edge="bottom" />
      </div>
    </SectionShell>
  );
}
