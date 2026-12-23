import { CaseStudyView } from "@/components/sections/case-study";
import { ProjectScreenshotGallery } from "@/components/sections/project-screenshot-gallery";
import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { sectionIndex, siteConfig } from "@/data/portfolio";

const campusSyncScreenshots = [
  {
    src: "/projects/campusync/01-landing.webp",
    label: "Landing page",
    alt: "CampusSync landing page with the headline \"Every request, clearly tracked\", sign-in and create-account buttons, and counts of 6 request types, 6 workflow stages and 2 roles.",
    width: 1906,
    height: 915,
  },
  {
    src: "/projects/campusync/02-dashboard.png",
    label: "Admin dashboard",
    alt: "CampusSync administrator dashboard with total, pending and completed request counts, a prediction model panel marked as a prototype trained on synthetic data, and a request types breakdown.",
    width: 1919,
    height: 917,
  },
  {
    src: "/projects/campusync/03-requests.png",
    label: "All requests",
    alt: "CampusSync administrator requests list with search, type and status filters and a table of two requests.",
    width: 1916,
    height: 917,
  },
  {
    src: "/projects/campusync/04-analytics.png",
    label: "Analytics",
    alt: "CampusSync analytics page with bar charts of requests by type, by status and by priority.",
    width: 1919,
    height: 913,
  },
  {
    src: "/projects/campusync/05-delay-prediction.png",
    label: "Delay prediction (prototype)",
    alt: "CampusSync delay prediction form with request type, day of week, priority, submission hour, handler workload and stage durations; the page states that the model is trained on synthetic data.",
    width: 1900,
    height: 913,
  },
  {
    src: "/projects/campusync/06-prediction-result.png",
    label: "Prediction result (prototype)",
    alt: "CampusSync prediction results with delay probability, status, confidence, a written explanation, contributing factors and a recommendation.",
    width: 1216,
    height: 551,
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
