"use client";

import { ArrowUpRight, Star } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { HoverCard } from "@/components/motion/hover-card-effect";
import { ProjectScreenshotGallery } from "@/components/sections/project-screenshot-gallery";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

const campusSyncScreenshots = [
  {
    src: "/projects/campusync/campusync-screen-02.png",
    label: "Main dashboard",
    alt: "CampusSync dashboard with sample request totals, delay rate, pending and completed counts, model status, and request types.",
    width: 1372,
    height: 669,
  },
  {
    src: "/projects/campusync/campusync-screen-03.png",
    label: "Analytics",
    alt: "CampusSync analytics screen with request totals and charts for requests by type and delay rate by type.",
    width: 1318,
    height: 679,
  },
  {
    src: "/projects/campusync/campusync-screen-04.png",
    label: "ML delay prediction",
    alt: "CampusSync ML delay prediction interface with request details and expected durations for workflow stages.",
    width: 1293,
    height: 684,
  },
  {
    src: "/projects/campusync/campusync-screen-07.png",
    label: "Service requests",
    alt: "CampusSync service requests screen with search, type and status filters, and a requests table.",
    width: 1390,
    height: 677,
  },
  {
    src: "/projects/campusync/campusync-screen-01.png",
    label: "Sign in",
    alt: "CampusSync sign-in screen with email and password fields and sign-in and sign-up controls.",
    width: 1387,
    height: 727,
  },
  // Screen 06 is byte-identical to screen 05 and is represented by this single gallery item.
  {
    src: "/projects/campusync/campusync-screen-05.png",
    label: "Dashboard variation",
    alt: "CampusSync dashboard variation with sample request totals, model status, and request types.",
    width: 1372,
    height: 655,
  },
];

export function ProjectsSection() {
  return (
    <SectionShell id="projects">
      <Reveal>
        <SectionHeading
          eyebrow="Featured projects"
          title={siteConfig.projects.title}
          description={siteConfig.projects.description}
          gradient
        />
      </Reveal>

      <div className="mt-10 space-y-6">
        {siteConfig.projects.featured.map((project, index) => {
          const accent = index === 0 ? "cyan" : "violet";

          return (
            <Reveal key={project.title} delay={0.08 + index * 0.08}>
              <HoverCard glowColor={accent}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-gradient-to-br via-transparent p-0 ${
                    accent === "cyan"
                      ? "border-cyan-400/20 from-cyan-400/[0.06] to-violet-400/[0.04]"
                      : "border-violet-400/20 from-violet-400/[0.06] to-cyan-400/[0.04]"
                  }`}
                >
                <div className="p-6 md:p-8">
                  <div
                    className={`flex items-center gap-2 text-xs ${
                      accent === "cyan" ? "text-accent-cyan" : "text-accent-violet"
                    }`}
                  >
                    <Star className="h-3.5 w-3.5" />
                    <span className="uppercase tracking-[0.3em]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-white md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
                    {project.description}
                  </p>
                  {project.title === "CampusSync" && (
                    <ProjectScreenshotGallery
                      projectName="CampusSync"
                      accent="cyan"
                      screenshots={campusSyncScreenshots}
                    />
                  )}
                  <ul className="mt-6 flex flex-col gap-3">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                            accent === "cyan" ? "bg-accent-cyan" : "bg-accent-violet"
                          }`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className={`skill-tag rounded-md border px-2.5 py-1 text-xs ${
                          accent === "cyan"
                            ? "border-cyan-400/15 bg-cyan-400/[0.06] text-cyan-300/90"
                            : "border-violet-400/15 bg-violet-400/[0.06] text-violet-300/90"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                    <a
                      className="group/link ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:rotate-0 -rotate-12" />
                    </a>
                  </div>
                </div>
                </div>
              </HoverCard>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function AdditionalProjectsSection() {
  return (
    <SectionShell id="additional-projects">
      <Reveal>
        <SectionHeading eyebrow="Other work" title="Additional projects" />
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {siteConfig.projects.additional.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.06}>
            <HoverCard glowColor="white">
              <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/15">
                <p className="text-xs uppercase tracking-[0.16em] text-white/55">
                  {project.category}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 grow text-sm leading-relaxed text-white/65">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="skill-tag rounded-md border border-white/8 bg-white/[0.04] px-2.5 py-1 text-xs text-white/65"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  className="group/link mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/65 transition-colors hover:text-white"
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/link:rotate-0 -rotate-12" />
                </a>
              </div>
            </HoverCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
