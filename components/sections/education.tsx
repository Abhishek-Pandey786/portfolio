"use client";

import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { HoverCard } from "@/components/motion/hover-card-effect";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

export function EducationSection() {
  return (
    <SectionShell id="education" className="section-alt">
      <Reveal>
        <SectionHeading
          eyebrow="Education"
          title={siteConfig.education.title}
          description={siteConfig.education.description}
        />
      </Reveal>
      <div className="mt-8 max-w-2xl">
        {siteConfig.education.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <HoverCard glowColor="cyan">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/15">
                <span className="inline-block rounded-full border border-cyan-400/20 px-3 py-1 text-xs text-accent-cyan">
                  {item.type}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {item.description}
                </p>
              </div>
            </HoverCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
