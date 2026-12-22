import { SectionHeading } from "@/components/section-heading";
import { SectionShell } from "@/components/section-shell";
import { siteConfig } from "@/data/portfolio";

const links = [
  { label: "GitHub", href: siteConfig.social.github, external: true },
  { label: "LinkedIn", href: siteConfig.social.linkedin, external: true },
  { label: "LeetCode", href: siteConfig.social.leetcode, external: true },
  { label: "Email", href: siteConfig.social.email, external: false },
];

export function ContactSection() {
  return (
    <SectionShell id="contact" variant="editorial" labelledBy="contact-title">
      <SectionHeading
        number="08"
        eyebrow="Contact"
        title={siteConfig.contact.title}
        description={siteConfig.contact.description}
        id="contact-title"
      />

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-8">
          <p className="text-body text-fg-muted">
            {siteConfig.contact.availability}
          </p>
          <a
            href={siteConfig.social.email}
            className="mt-4 inline-block break-all text-h2 font-semibold text-fg underline decoration-signal underline-offset-8 hover:text-signal"
          >
            {siteConfig.social.emailLabel}
          </a>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <ul className="border-b border-line">
            {links.map((link) => (
              <li key={link.label} className="border-t border-line">
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex min-h-12 items-center text-body text-fg hover:text-signal"
                >
                  {link.label}
                  {link.external ? (
                    <span className="sr-only"> (opens in a new tab)</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-label text-fg-subtle">
            {siteConfig.location}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
