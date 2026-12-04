"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { siteConfig } from "@/data/portfolio";

const MENU_ID = "site-menu";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Reset when the viewport becomes wide enough for the inline navigation.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="px-6 py-2 md:px-10 lg:px-16">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link
            href="#hero"
            className="inline-flex min-h-11 items-center text-body font-semibold text-fg"
          >
            {siteConfig.name}
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center px-3 text-small text-fg-muted underline-offset-8 decoration-signal hover:text-fg hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-fg-subtle px-4 text-small font-medium text-fg hover:border-signal hover:text-signal lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id={MENU_ID}
        aria-label="Primary"
        hidden={!open}
        className="border-t border-line bg-surface px-6 md:px-10 lg:hidden"
      >
        <ul className="mx-auto w-full max-w-6xl py-2">
          {siteConfig.navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center text-body text-fg hover:text-signal"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
