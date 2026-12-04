"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

type ProjectScreenshot = {
  src: string;
  label: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectScreenshotGalleryProps = {
  projectName: string;
  accent: "cyan" | "violet";
  screenshots: ProjectScreenshot[];
};

export function ProjectScreenshotGallery({
  projectName,
  accent,
  screenshots,
}: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScreenshot = screenshots[activeIndex];
  const accentClasses =
    accent === "cyan"
      ? "border-cyan-400/25 text-accent-cyan"
      : "border-violet-400/25 text-accent-violet";

  const move = (direction: -1 | 1) => {
    setActiveIndex(
      (current) =>
        (current + direction + screenshots.length) % screenshots.length,
    );
  };

  return (
    <section
      aria-label={`${projectName} application screenshots`}
      className="mt-6 min-w-0 max-w-full"
    >
      <figure className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black/30">
        <Image
          src={activeScreenshot.src}
          alt={activeScreenshot.alt}
          width={activeScreenshot.width}
          height={activeScreenshot.height}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
          priority={activeIndex === 0}
          className="block h-auto w-full"
        />
        <figcaption
          aria-live="polite"
          aria-atomic="true"
          className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-sm"
        >
          <span className="min-w-0 text-white/70">{activeScreenshot.label}</span>
          <span className="shrink-0 text-xs text-white/45">
            {activeIndex + 1} / {screenshots.length}
          </span>
        </figcaption>
        {activeScreenshot.label.toLowerCase().includes("dashboard") && (
          <p className="border-t border-white/10 px-4 py-2 text-xs text-white/50">
            Dashboard figures shown are sample application data.
          </p>
        )}
      </figure>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-white/55">Select a screen to preview</p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label={`Previous ${projectName} screenshot`}
            onClick={() => move(-1)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-white/[0.03] transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${accentClasses}`}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Next ${projectName} screenshot`}
            onClick={() => move(1)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border bg-white/[0.03] transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${accentClasses}`}
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        role="group"
        aria-label={`${projectName} screenshot selection`}
        className="mt-3 flex min-w-0 max-w-full gap-2 overflow-x-auto pb-2"
      >
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.src}
            type="button"
            aria-label={`Show ${screenshot.label}`}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className={`w-28 shrink-0 overflow-hidden rounded-lg border bg-black/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:w-36 ${
              activeIndex === index
                ? accentClasses
                : "border-white/10 text-white/60 hover:border-white/25"
            }`}
          >
            <span className="relative block aspect-video">
              <Image
                src={screenshot.src}
                alt=""
                fill
                sizes="144px"
                className="object-contain"
              />
            </span>
            <span className="block truncate px-2 py-1.5 text-left text-[11px]">
              {screenshot.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
