import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <SectionShell id="experience" variant="editorial" labelledBy="experience-title">
      <SectionHeading
        number="03"
        eyebrow="Experience"
        title={siteConfig.experience.title}
        description={siteConfig.experience.description}
        id="experience-title"
      />

      <div className="relative mt-16">
        {siteConfig.experience.roles.map((role) => (
          <article
            key={role.title}
            data-m-stagger
            className="relative grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-16"
          >
            <Rule />
            <p data-m="rise" className="font-mono text-label text-fg-subtle lg:col-span-4">
              {role.duration}
            </p>
            <div data-m="rise" className="min-w-0 lg:col-span-8">
              <h3 className="text-h3 font-semibold text-fg">{role.title}</h3>
              <p className="mt-1 text-body text-signal">{role.org}</p>
              <p className="mt-4 max-w-2xl text-body text-fg-muted">
                {role.description}
              </p>
              <ul className="mt-6 max-w-2xl space-y-3">
                {role.highlights.map((item) => (
                  <li key={item} className="border-l border-line pl-4 text-body text-fg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <Rule edge="bottom" />
      </div>
    </SectionShell>
  );
}
