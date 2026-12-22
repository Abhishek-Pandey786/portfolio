import { SectionIndex } from "@/components/section-index";
import { SiteHeader } from "@/components/site-header";
import {
  AboutSection,
  AdditionalProjectsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  FooterSection,
  HeroSection,
  ProjectsSection,
  ResumeCtaSection,
  SkillsSection,
} from "@/components/sections";
import { sectionIndex, siteConfig } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-fg">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-signal focus:px-4 focus:py-3 focus:text-small focus:font-medium focus:text-canvas"
      >
        Skip to content
      </a>
      <SiteHeader name={siteConfig.name} navigation={siteConfig.navigation} />
      <main id="content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <AdditionalProjectsSection />
        <EducationSection />
        <ResumeCtaSection />
        <ContactSection />
      </main>
      {/* After main in the DOM so keyboard users reach the content first; fixed in place by CSS. */}
      <SectionIndex items={sectionIndex} />
      <FooterSection />
    </div>
  );
}
