import { Fragment } from "react";

import { HeroSpotlight } from "@/components/sections/hero-spotlight";
import { Rule } from "@/components/rule";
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
      className="relative overflow-clip px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24 lg:px-16"
    >
      <HeroSpotlight />
      <div className="relative mx-auto w-full max-w-6xl">
        <p
          data-m="fade"
          className="flex items-center gap-3 text-small text-fg-muted"
        >
          <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-signal" />
          Open to software engineering roles
        </p>

        <h1 id="hero-title" className="mt-10 text-display text-fg">
          {/* Each line rises from behind its own clipped box (descender room kept). */}
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span data-m="mask" data-m-delay="0" className="block">
              {firstName}
            </span>
          </span>{" "}
          <span className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
            <span data-m="mask" data-m-delay="0.08" className="block">
              {otherNames.join(" ")}
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p
              data-m="rise"
              data-m-y="12"
              data-m-delay="0.35"
              className="max-w-4xl text-lead font-medium text-fg"
            >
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

            <p
              data-m="rise"
              data-m-y="12"
              data-m-delay="0.41"
              className="mt-6 max-w-2xl text-body text-fg-muted"
            >
              {siteConfig.tagline}
            </p>

            <div
              data-m="rise"
              data-m-y="12"
              data-m-delay="0.47"
              className="mt-10 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="btn-lift inline-flex min-h-11 items-center bg-signal px-6 text-small font-semibold text-canvas hover:bg-fg"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="btn-lift inline-flex min-h-11 items-center border border-fg-subtle px-6 text-small font-semibold text-fg hover:border-signal hover:text-signal"
              >
                Get In Touch
              </a>
            </div>
          </div>

          <ul className="lg:col-span-3 lg:col-start-10">
            {links.map((link, index) => {
              const delay = 0.53 + index * 0.06;
              return (
                <li
                  key={link.label}
                  data-m="rise"
                  data-m-y="12"
                  data-m-delay={delay}
                  className="relative"
                >
                  {index === 0 ? <Rule delay={delay} /> : null}
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="nudge-host flex min-h-12 items-center justify-between text-small text-fg-muted hover:text-signal"
                  >
                    <span className="link-draw">
                      {link.label}
                      {link.external && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </span>
                    <span aria-hidden="true" className="nudge text-signal">
                      →
                    </span>
                  </a>
                  <Rule edge="bottom" delay={delay} />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
