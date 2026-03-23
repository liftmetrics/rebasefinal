"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useScrollDirection } from "@/lib/motion";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const NAV_LINKS = [
  { label: "BUILD",   href: "/build" },
  { label: "GROWTH",  href: "/growth" },
  { label: "ABOUT",   href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";
const TRANSITION = `transform 300ms ${EASE}`;

function RebaseMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2L18 18H2L10 2Z" fill="currentColor" />
    </svg>
  );
}

export function Nav() {
  const { direction, isPastThreshold } = useScrollDirection();

  // Hide when past 200 px AND actively scrolling down; show on any scroll up
  const isVisible = !(isPastThreshold && direction === "down");

  const translateCls = isVisible ? "translate-y-0" : "-translate-y-full";

  return (
    <>
      {/* ── Frosted blur stack (155 px tall, pointer-events-none) ── */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 z-[21] h-[155px] w-full will-change-transform",
          translateCls
        )}
        style={{ transition: TRANSITION }}
      >
        {/* Layer 0 — base (no blur, prevents content bleed-through) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backdropFilter: "blur(0px)", WebkitBackdropFilter: "blur(0px)" }}
        />
        {/* Layer 1 */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 16.67%, rgba(255,255,255,1) 33.33%, rgba(255,255,255,0) 50%)",
            WebkitMaskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 16.67%, rgba(255,255,255,1) 33.33%, rgba(255,255,255,0) 50%)",
            backdropFilter: "blur(0px)",
            WebkitBackdropFilter: "blur(0px)",
          }}
        />
        {/* Layer 2 */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            maskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 16.67%, rgba(255,255,255,1) 33.33%, rgba(255,255,255,1) 50%, rgba(255,255,255,0) 66.67%)",
            WebkitMaskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 16.67%, rgba(255,255,255,1) 33.33%, rgba(255,255,255,1) 50%, rgba(255,255,255,0) 66.67%)",
            backdropFilter: "blur(2px)",
            WebkitBackdropFilter: "blur(2px)",
          }}
        />
        {/* Layer 3 */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            maskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 33.33%, rgba(255,255,255,1) 50%, rgba(255,255,255,1) 66.67%, rgba(255,255,255,0) 83.33%)",
            WebkitMaskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 33.33%, rgba(255,255,255,1) 50%, rgba(255,255,255,1) 66.67%, rgba(255,255,255,0) 83.33%)",
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          }}
        />
        {/* Layer 4 */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            maskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 50%, rgba(255,255,255,1) 66.67%, rgba(255,255,255,1) 83.33%, rgba(255,255,255,0) 100%)",
            WebkitMaskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 50%, rgba(255,255,255,1) 66.67%, rgba(255,255,255,1) 83.33%, rgba(255,255,255,0) 100%)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        />
        {/* Layer 5 — strongest blur at the very top */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            maskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 66.67%, rgba(255,255,255,1) 83.33%, rgba(255,255,255,1) 100%, rgba(255,255,255,0) 116.67%)",
            WebkitMaskImage:
              "linear-gradient(0deg, rgba(255,255,255,0) 66.67%, rgba(255,255,255,1) 83.33%, rgba(255,255,255,1) 100%, rgba(255,255,255,0) 116.67%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        />
      </div>

      {/* ── Navigation bar ── */}
      <header
        role="banner"
        className={cn(
          "theme-dark fixed top-0 left-0 right-0 z-[1000] will-change-transform",
          translateCls
        )}
        style={{ transition: TRANSITION }}
      >
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-6 lg:px-8"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded text-text-primary"
            aria-label="Rebase — home"
          >
            <RebaseMark />
            <span className="text-[15px] font-bold tracking-[0.04em] text-text-primary">
              REBASE
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] font-medium tracking-[0.06em] text-text-secondary hover:text-text-primary rounded px-1 py-0.5"
                style={{ transition: `color 520ms ${EASE}` }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right slot */}
          <div className="hidden md:flex items-center gap-2 w-[110px] justify-end">
            <ThemeToggle />
          </div>

          {/* Mobile: theme toggle + Rivor-style hamburger + full-screen menu (see MobileNav) */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <MobileNav links={NAV_LINKS} />
          </div>
        </nav>
      </header>
    </>
  );
}
