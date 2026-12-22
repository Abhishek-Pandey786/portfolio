import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig, type SkillItem } from "@/data/portfolio";

/** Items with a verified "used in" marker first, then the rest. Order within each set is kept. */
function orderItems(items: SkillItem[]): SkillItem[] {
  const marked = items.filter((item) => item.usedIn && item.usedIn.length > 0);
  const unmarked = items.filter((item) => !item.usedIn || item.usedIn.length === 0);
  return [...marked, ...unmarked];
}

export function SkillsSection() {
  return (
    <SectionShell id="skills" variant="editorial" labelledBy="skills-title">
      <SectionHeading
        number="02"
        eyebrow="Tech stack"
        title={siteConfig.skills.title}
        description={siteConfig.skills.description}
        id="skills-title"
      />

      <div className="relative mt-16">
        {siteConfig.skills.groups.map((group) => (
          <div
            key={group.title}
            className="relative grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:gap-16"
          >
            <Rule />
            <h3 className="text-h3 font-semibold text-fg lg:col-span-4">
              {group.title}
            </h3>
            <ul data-m-stagger className="min-w-0 space-y-2 lg:col-span-8">
              {orderItems(group.items).map((item) => {
                const marked = item.usedIn && item.usedIn.length > 0;
                return (
                  <li
                    key={item.name}
                    data-m="rise"
                    data-m-y="12"
                    className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5"
                  >
                    <span
                      className={
                        marked ? "text-body text-fg" : "text-body text-fg-muted"
                      }
                    >
                      {item.name}
                    </span>
                    {marked ? (
                      <span className="font-mono text-label text-fg-subtle">
                        Used in: {item.usedIn!.join(", ")}
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <Rule edge="bottom" />
      </div>
    </SectionShell>
  );
}
