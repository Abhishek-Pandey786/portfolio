"use client";

import { Fragment, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Link2,
  AtSign,
  Mail,
  Code2,
} from "lucide-react";
import gsap from "gsap";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { HoverCard } from "@/components/motion/hover-card-effect";
import { siteConfig } from "@/data/portfolio";

const headlineParts = siteConfig.heroStatline.split(" | ");

export function HeroSection() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const glowRef2 = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!glowRef.current || !glowRef2.current) return;
    const t1 = gsap.to(glowRef.current, {
      x: 30,
      y: 20,
      repeat: -1,
      yoyo: true,
      duration: 6,
      ease: "sine.inOut",
    });
    const t2 = gsap.to(glowRef2.current, {
      x: -20,
      y: 15,
      repeat: -1,
      yoyo: true,
      duration: 8,
      ease: "sine.inOut",
    });
    return () => {
      t1.kill();
      t2.kill();
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28 lg:px-16"
    >
      {/* Background glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(79,209,255,0.12),_transparent_55%),radial-gradient(circle_at_80%_20%,_rgba(167,139,250,0.08),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(0,0,0,0.3),_rgba(0,0,0,0.9))]" />
      <div
        ref={glowRef}
        className="glow-pulse absolute right-16 top-20 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl"
      />
      <div
        ref={glowRef2}
        className="glow-pulse absolute left-10 top-40 h-32 w-32 rounded-full bg-violet-400/8 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-16">
        {/* Left — Identity */}
        <Reveal>
          <div className="flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-white/50 min-[380px]:text-xs sm:tracking-[0.4em]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
              Open to software engineering roles
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              <span className="gradient-text">{siteConfig.name}</span>
            </h1>
            <p className="text-lg font-medium leading-normal text-white/75 md:text-2xl">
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
            <p className="max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              {siteConfig.tagline}
            </p>
            <div className="mt-1 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="cta-pulse rounded-full bg-white px-6 text-black hover:bg-white/90"
              >
                <Link href="#projects">
                  View Projects
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/15 px-6 text-white transition-all duration-300 hover:bg-white/10 hover:border-white/30"
              >
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>
            <div className="flex items-center gap-4 text-white/40">
              <a
                className="transition-all duration-300 hover:text-white hover:scale-110"
                href={siteConfig.social.github}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Link2 className="h-5 w-5" />
              </a>
              <a
                className="transition-all duration-300 hover:text-white hover:scale-110"
                href={siteConfig.social.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <AtSign className="h-5 w-5" />
              </a>
              <a
                className="transition-all duration-300 hover:text-white hover:scale-110"
                href={siteConfig.social.leetcode}
                aria-label="LeetCode"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 className="h-5 w-5" />
              </a>
              <a
                className="transition-all duration-300 hover:text-white hover:scale-110"
                href={siteConfig.social.email}
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right — Avatar + Stats */}
        <Reveal delay={0.15} direction="right">
          <div className="flex flex-col items-center gap-6">
            {/* Profile Avatar */}
            <div className="relative flex items-center justify-center rounded-full shadow-[0_0_30px_8px_rgba(79,209,255,0.12),0_0_60px_16px_rgba(167,139,250,0.08)]">
              <div className="rounded-full bg-gradient-to-br from-cyan-400 via-violet-400 to-cyan-400 p-[3px] animate-[avatar-glow_4s_ease-in-out_infinite] bg-[length:300%_300%]">
                <div className="relative h-48 w-48 overflow-hidden rounded-full bg-black/20">
                  <Image
                    src="/profile.jpeg"
                    alt={`${siteConfig.name} profile photo`}
                    fill
                    sizes="192px"
                    priority
                    quality={100}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid w-full grid-cols-2 gap-3">
              {siteConfig.stats.map((stat, i) => (
                <HoverCard
                  key={stat.label}
                  glowColor={i === 0 ? "cyan" : "white"}
                >
                  <div
                    className={`rounded-2xl border p-4 transition-colors md:p-5 ${
                      i === 0
                        ? "border-cyan-400/20 bg-cyan-400/5"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <p className="text-xl font-bold text-white md:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-xs text-white/65">{stat.label}</p>
                  </div>
                </HoverCard>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
