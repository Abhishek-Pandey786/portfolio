"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

import { useActiveSection } from "@/components/use-active-section";

const MENU_ID = "site-menu";

export type NavItem = { label: string; href: string };

export function SiteHeader({
  name,
  navigation,
}: {
  name: string;
  navigation: readonly NavItem[];
}) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const active = useActiveSection(navigation.map((item) => item.href.slice(1)));
  const calm = useReducedMotion();
  const { scrollY } = useScroll();

  // Hide on scroll down, return on scroll up. Never hidden while the menu is
  // open, near the top, or while keyboard focus is inside the header.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 8);
    if (open || latest < 80) {
      setHidden(false);
    } else if (latest > previous + 2) {
      if (!headerRef.current?.contains(document.activeElement)) setHidden(true);
    } else if (latest < previous - 2) {
      setHidden(false);
    }
  });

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
    <motion.header
      ref={headerRef}
      animate={{ y: hidden && !calm ? "-100%" : "0%" }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={() => setHidden(false)}
      className={
        "sticky top-0 z-40 border-b border-line " +
        (scrolled ? "bg-canvas/85 backdrop-blur-md" : "bg-canvas")
      }
    >
      <div className="px-6 py-2 md:px-10 lg:px-16">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <Link
            href="#hero"
            className="inline-flex min-h-11 items-center text-body font-semibold text-fg"
          >
            {name}
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active === item.href.slice(1) ? "true" : undefined}
                    className="relative inline-flex min-h-11 items-center px-3 text-small text-fg-muted hover:text-fg aria-[current=true]:text-fg"
                  >
                    {item.label}
                    {active === item.href.slice(1) ? (
                      <motion.span
                        layoutId="nav-underline"
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-2 h-px bg-signal"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    ) : null}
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
            className="btn-lift inline-flex min-h-11 min-w-11 items-center justify-center border border-fg-subtle px-4 text-small font-medium text-fg hover:border-signal hover:text-signal lg:hidden"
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
          {navigation.map((item) => (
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
    </motion.header>
  );
}
