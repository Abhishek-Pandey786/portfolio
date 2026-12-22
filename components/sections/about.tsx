import Image from "next/image";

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
          <Image
            src="/profile.jpeg"
            alt={`Portrait of ${siteConfig.name}, smiling outdoors with a hillside landscape behind`}
            width={1024}
            height={1536}
            sizes="(min-width: 1024px) 320px, 70vw"
            className="mt-10 aspect-[4/5] w-full max-w-xs object-cover object-[50%_20%]"
          />
        </div>

        <div className="min-w-0 lg:col-span-7 lg:pt-3">
          <p className="max-w-2xl text-lead text-fg">{about.description}</p>
          <ul className="mt-12 border-b border-line">
            {about.highlights.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-1 gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8"
              >
                <h3 className="text-h3 font-semibold text-fg md:col-span-5">
                  {item.title}
                </h3>
                <p className="text-body text-fg-muted md:col-span-7">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
