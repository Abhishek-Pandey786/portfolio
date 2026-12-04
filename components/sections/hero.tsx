import { Fragment } from "react";

import { siteConfig } from "@/data/portfolio";

const headlineParts = siteConfig.heroStatline.split(" | ");
const [firstName, ...otherNames] = siteConfig.name.split(" ");

const links = [
  { label: "GitHub", href: siteConfig.social.github, external: true },
  { label: "LinkedIn", href: siteConfig.social.linkedin, external: true },
  { label: "LeetCode", href: siteConfig.social.leetcode, external: true },
  { label: "Email", href: siteConfig.social.email, external: false },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="flex items-center gap-3 text-small text-fg-muted">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-signal" />
          Open to software engineering roles
        </p>

        <h1 id="hero-title" className="mt-10 text-display text-fg">
          <span className="block">{firstName}</span>{" "}
          <span className="block">{otherNames.join(" ")}</span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="max-w-4xl text-lead font-medium text-fg">
              {headlineParts.map((part, index) => {
                const words = part.split(" ");
                const lead = words.slice(0, -2).join(" ");
                const tail = words.slice(-2).join(" ");

                return (
                  <Fragment key={part}>
                    <span className="inline-block">
                      {lead && `${lead} `}
                      <span className="whitespace-nowrap">
                        {tail}
                        {index < headlineParts.length - 1 && (
                          <>
                            {" "}
                            <span aria-hidden="true">|</span>
                          </>
                        )}
                      </span>
                    </span>{" "}
                  </Fragment>
                );
              })}
            </p>

            <p className="mt-6 max-w-2xl text-body text-fg-muted">
              {siteConfig.tagline}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center bg-signal px-6 text-small font-semibold text-canvas hover:bg-fg"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center border border-fg-subtle px-6 text-small font-semibold text-fg hover:border-signal hover:text-signal"
              >
                Get In Touch
              </a>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-6 border-t border-line pt-6 lg:col-span-3 lg:col-start-10 lg:flex-col lg:gap-x-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex min-h-11 items-center text-small text-fg-muted underline decoration-line underline-offset-4 hover:text-signal hover:decoration-signal"
                >
                  {link.label}
                  {link.external && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
