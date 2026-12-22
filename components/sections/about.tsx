import Image from "next/image";

import { Rule } from "@/components/rule";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <SectionShell id="about" variant="editorial" labelledBy="about-title">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <SectionHeading
            number="01"
            eyebrow={about.eyebrow}
            title={about.title}
            id="about-title"
          />
          {/* Circular portrait: 2px signal border, plus an outer 1px ring offset 8px that draws in. */}
          <div className="relative mt-10 size-[176px] md:size-[216px] lg:size-[256px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 size-full"
            >
              <circle
                data-m="stroke"
                cx="50"
                cy="50"
                r="49.5"
                pathLength="1"
                transform="rotate(-90 50 50)"
                fill="none"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                className="stroke-signal/50"
              />
            </svg>
            <Image
              src="/profile.jpeg"
              alt={`Portrait of ${siteConfig.name}, smiling outdoors with a hillside landscape behind`}
              width={1024}
              height={1536}
              sizes="(min-width: 1024px) 240px, (min-width: 768px) 200px, 160px"
              data-m="fade"
              className="absolute inset-2 size-[calc(100%-16px)] rounded-full border-2 border-signal object-cover object-[50%_28%]"
            />
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7 lg:pt-3">
          <p data-m="rise" className="max-w-2xl text-lead text-fg">{about.description}</p>
          <div className="relative mt-12">
          <ul data-m-stagger>
            {about.highlights.map((item) => (
              <li
                key={item.title}
                data-m="rise"
                className="relative grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8"
              >
                <Rule />
                <h3 className="text-h3 font-semibold text-fg md:col-span-5">
                  {item.title}
                </h3>
                <p className="text-body text-fg-muted md:col-span-7">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
          <Rule edge="bottom" />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
