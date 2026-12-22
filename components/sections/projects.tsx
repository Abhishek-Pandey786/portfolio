import { CaseStudyView } from "@/components/sections/case-study";
import { ProjectScreenshotGallery } from "@/components/sections/project-screenshot-gallery";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { sectionIndex, siteConfig } from "@/data/portfolio";

const campusSyncScreenshots = [
  {
    src: "/projects/campusync/campusync-screen-02.png",
    label: "Main dashboard",
    alt: "CampusSync dashboard with sample request totals, delay rate, pending and completed counts, model status, and request types.",
    width: 1361,
    height: 659,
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
    height: 676,
  },
];

const numberFor = (id: string) => {
  const number = sectionIndex.find((section) => section.id === id)?.number;
  if (!number) throw new Error(`No section number for "${id}"`);
  return number;
};

export function ProjectsSection() {
  return (
    <SectionShell
      id="projects"
      labelledBy="projects-title"
    >
      <SectionHeading
        number={numberFor("projects")}
        eyebrow="Featured projects"
        title={siteConfig.projects.title}
        description={siteConfig.projects.description}
        id="projects-title"
      />

      <div className="mt-16 space-y-24 md:space-y-32">
        {siteConfig.projects.featured.map((study) => (
          <CaseStudyView
            key={study.slug}
            study={study}
            gallery={
              study.slug === "campussync" ? (
                <ProjectScreenshotGallery
                  projectName="CampusSync"
                  accent="cyan"
                  screenshots={campusSyncScreenshots}
                />
              ) : undefined
            }
          />
        ))}
      </div>
    </SectionShell>
  );
}

// Descriptions and stacks of the additional projects are kept in the data but
// are not rendered: they are unverified. Do not add claims without verification.
export function AdditionalProjectsSection() {
  return (
    <SectionShell
      id="additional-projects"
      labelledBy="additional-projects-title"
    >
      <SectionHeading
        number={numberFor("additional-projects")}
        eyebrow="Other work"
        title="Additional projects"
        id="additional-projects-title"
      />

      <table className="mt-10 w-full max-w-3xl border-collapse text-left">
        <caption className="sr-only">
          Additional projects, each with a link to its repository
        </caption>
        <thead>
          <tr className="border-b border-line">
            <th
              scope="col"
              className="py-3 pr-6 font-mono text-label font-normal uppercase text-fg-subtle"
            >
              Project
            </th>
            <th
              scope="col"
              className="py-3 font-mono text-label font-normal uppercase text-fg-subtle"
            >
              Repository
            </th>
          </tr>
        </thead>
        <tbody data-m-stagger>
          {siteConfig.projects.additional.map((project) => (
            <tr key={project.title} data-m="fade" className="border-b border-line">
              <th
                scope="row"
                className="py-2 pr-6 text-body font-medium text-fg"
              >
                {project.title}
              </th>
              <td className="py-2">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw inline-flex min-h-11 items-center text-small text-fg underline decoration-line underline-offset-4 hover:text-signal"
                >
                  GitHub
                  <span className="sr-only">
                    {" "}
                    repository for {project.title} (opens in a new tab)
                  </span>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionShell>
  );
}
