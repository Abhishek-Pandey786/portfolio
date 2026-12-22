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

      <ul className="mt-12 border-b border-line">
        {siteConfig.education.items.map((item) => (
          <li
            key={item.title}
            className="border-t border-line py-6 text-lead text-fg"
          >
            {item.title}, {item.description}
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
