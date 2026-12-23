"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

type ProjectScreenshot = {
  src: string;
  label: string;
  /** Shorter text for the thumbnail when the caption is long. */
  shortLabel?: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectScreenshotGalleryProps = {
  projectName: string;
  accent: "cyan" | "violet";
  screenshots: ProjectScreenshot[];
};

function CaptionContent({
  label,
  position,
  count,
}: {
  label: string;
  position: number;
  count: number;
}) {
  return (
    <>
      <span className="flex items-center justify-between gap-3">
        <span className="min-w-0 text-fg-muted">{label}</span>
        <span className="shrink-0 text-label text-fg-subtle">
          {position} / {count}
        </span>
      </span>
      {label.toLowerCase().includes("dashboard") && (
        <span className="mt-2 block text-label text-fg-subtle">
          Dashboard figures shown are sample application data.
        </span>
      )}
    </>
  );
}

export function ProjectScreenshotGallery({
  projectName,
  accent,
  screenshots,
}: ProjectScreenshotGalleryProps) {
  const count = screenshots.length;
  const [activeIndex, setActiveIndex] = useState(0);
  // The image on screen. It follows `activeIndex` once that image has loaded,
  // so a slow image never leaves an empty frame.
  const [shownIndex, setShownIndex] = useState(0);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stripRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const activeScreenshot = screenshots[activeIndex];
  const accentClasses =
    accent === "cyan"
      ? "border-marker-campussync/40 text-marker-campussync"
      : "border-marker-cuma/40 text-marker-cuma";

  // One fixed frame for every image (the average ratio), so the height never
  // changes when the active image does. Images are contained inside it.
  const frameRatio =
    screenshots.reduce((sum, s) => sum + s.width / s.height, 0) / count;

  // Only the active image, its two neighbours and the one still on screen are
  // mounted; the rest are not requested until they become neighbours.
  const mounted = new Set<number>([
    activeIndex,
    shownIndex,
    (activeIndex + 1) % count,
    (activeIndex - 1 + count) % count,
  ]);

  const markLoaded = useCallback((index: number) => {
    setLoaded((current) =>
      current.has(index) ? current : new Set(current).add(index),
    );
  }, []);

  // Derived state: switch to the active image as soon as it has loaded.
  if (loaded.has(activeIndex) && shownIndex !== activeIndex) {
    setShownIndex(activeIndex);
  }

  // Keep the active thumbnail visible by scrolling the strip itself (never the
  // page), and not on first render.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const strip = stripRef.current;
    const thumb = thumbRefs.current[activeIndex];
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < strip.scrollLeft || right > strip.scrollLeft + strip.clientWidth) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      strip.scrollTo({
        left: Math.max(0, left - (strip.clientWidth - thumb.offsetWidth) / 2),
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }, [activeIndex]);

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + count) % count);
  };

  const arrowClasses = `inline-flex h-11 w-11 items-center justify-center rounded-lg border bg-surface hover:bg-line ${accentClasses}`;

  return (
    <section
      aria-label={`${projectName} application screenshots`}
      className="min-w-0 max-w-full"
    >
      <figure className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface">
        {/* Mounted images are stacked; only the shown one is visible, so a change is an opacity crossfade. */}
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: frameRatio }}
        >
          {screenshots.map((screenshot, index) => {
            if (!mounted.has(index)) return null;
            const isShown = index === shownIndex;
            return (
              <Image
                key={screenshot.src}
                src={screenshot.src}
                alt={isShown ? screenshot.alt : ""}
                aria-hidden={isShown ? undefined : true}
                fill
                sizes="(max-width: 1200px) 100vw, 1152px"
                onLoad={() => markLoaded(index)}
                className={`object-contain transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  isShown ? "opacity-100" : "opacity-0"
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
          {/* Every caption is laid out in one grid cell and only the active one is visible, so the caption height never changes when the image does. */}
          <div className="grid">
            <div className="col-start-1 row-start-1">
              <CaptionContent
                label={activeScreenshot.label}
                position={activeIndex + 1}
                count={count}
              />
            </div>
            {screenshots.map((screenshot, index) => (
              <div
                key={screenshot.src}
                aria-hidden="true"
                className="invisible col-start-1 row-start-1"
              >
                <CaptionContent
                  label={screenshot.label}
                  position={index + 1}
                  count={count}
                />
              </div>
            ))}
          </div>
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

      {/* Scrolls sideways when the thumbnails do not fit; every thumbnail is a focusable button. */}
      <div
        ref={stripRef}
        role="group"
        aria-label={`${projectName} screenshot selection`}
        className="relative mt-3 flex min-w-0 max-w-full gap-2 overflow-x-auto pb-2"
      >
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot.src}
            ref={(el) => {
              thumbRefs.current[index] = el;
            }}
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
            <span className="line-clamp-2 block px-2 py-1.5 text-left text-label">
              {screenshot.shortLabel ?? screenshot.label}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
