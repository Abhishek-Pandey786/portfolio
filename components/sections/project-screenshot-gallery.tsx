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
      ? "border-marker-campussync/40 text-marker-campussync"
      : "border-marker-cuma/40 text-marker-cuma";

  // One fixed frame for every image (the average ratio), so the height never
  // changes when the active image does. Images are contained inside it.
  const frameRatio =
    screenshots.reduce((sum, s) => sum + s.width / s.height, 0) /
    screenshots.length;

  const move = (direction: -1 | 1) => {
    setActiveIndex(
      (current) =>
        (current + direction + screenshots.length) % screenshots.length,
    );
  };

  const arrowClasses = `inline-flex h-11 w-11 items-center justify-center rounded-lg border bg-surface hover:bg-line ${accentClasses}`;

  return (
    <section
      aria-label={`${projectName} application screenshots`}
      className="min-w-0 max-w-full"
    >
      <figure className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface">
        {/* All images are stacked; only the active one is visible, so a change is an opacity crossfade. */}
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: frameRatio }}
        >
          {screenshots.map((screenshot, index) => {
            const isActive = index === activeIndex;
            return (
              <Image
                key={screenshot.src}
                src={screenshot.src}
                alt={isActive ? screenshot.alt : ""}
                aria-hidden={isActive ? undefined : true}
                fill
                sizes="(max-width: 1200px) 100vw, 1152px"
                className={`object-contain transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            );
          })}
        </div>
        <figcaption
          aria-live="polite"
          aria-atomic="true"
          className="border-t border-line px-4 py-3 text-small"
        >
          <span className="flex items-center justify-between gap-3">
            <span className="min-w-0 text-fg-muted">{activeScreenshot.label}</span>
            <span className="shrink-0 text-label text-fg-subtle">
              {activeIndex + 1} / {screenshots.length}
            </span>
          </span>
          {activeScreenshot.label.toLowerCase().includes("dashboard") && (
            <span className="mt-2 block text-label text-fg-subtle">
              Dashboard figures shown are sample application data.
            </span>
          )}
        </figcaption>
      </figure>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-label text-fg-subtle">Select a screen to preview</p>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={activeScreenshot.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center px-2 text-small text-fg underline decoration-line underline-offset-4 hover:text-signal"
          >
            Open full size
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            aria-label={`Previous ${projectName} screenshot`}
            onClick={() => move(-1)}
            className={arrowClasses}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Next ${projectName} screenshot`}
            onClick={() => move(1)}
            className={arrowClasses}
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
            className={`w-28 shrink-0 overflow-hidden rounded-lg border bg-surface sm:w-36 ${
              activeIndex === index
                ? accentClasses
                : "border-line text-fg-muted hover:border-fg-subtle"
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
            <span className="block truncate px-2 py-1.5 text-left text-label">
              {screenshot.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
