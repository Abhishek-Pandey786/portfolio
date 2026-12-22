import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

export function EducationSection() {
  return (
    <SectionShell id="education" variant="editorial" labelledBy="education-title">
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
            key={item.title}
            data-m="rise"
            className="relative py-6 text-lead text-fg"
          >
            <Rule />
            {item.title}, {item.description}
          </li>
        ))}
      </ul>
      <Rule edge="bottom" />
      </div>
    </SectionShell>
  );
}
