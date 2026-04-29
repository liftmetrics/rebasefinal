"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MobileNav } from "./mobile-nav";

const NAV_LINKS = [
  { label: "BUILD",         href: "/build" },
  { label: "GROWTH",        href: "/growth" },
  { label: "ABOUT",         href: "/about" },
  { label: "CONTACT",       href: "/contact" },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function Nav() {
  const headerRef = useRef<HTMLElement>(null);
  const [glassDense, setGlassDense] = useState(false);

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      const h = headerRef.current;
      if (!h) return;
      setGlassDense(!h.contains(e.target as Node));
    };
    document.addEventListener("pointermove", onPointer, { passive: true });
    return () => document.removeEventListener("pointermove", onPointer);
  }, []);


  return (
    <>
      {/* ── Frosted blur stack — only visible while scrolling ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 z-[21] h-[195px] w-full"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backdropFilter: "blur(0px)", WebkitBackdropFilter: "blur(0px)" }}
        />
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

      {/* ── Navigation bar — smoked glass chrome ── */}
      <header
        ref={headerRef}
        role="banner"
        className="theme-dark fixed top-0 left-0 right-0 z-[1000]"
      >
        <div
          className={`nav-chrome__glass absolute inset-0${glassDense ? " nav-chrome__glass--dense" : ""}`}
          style={{
            backdropFilter: "blur(18px) saturate(1.3)",
            WebkitBackdropFilter: "blur(18px) saturate(1.3)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-glass-edge) 20%, var(--color-glass-edge) 80%, transparent)",
          }}
        />
        <nav
          aria-label="Main navigation"
          className="relative mx-auto flex h-[94px] max-w-[1200px] items-center justify-between px-6 lg:px-8"
        >
          <Link
            href="/"
            className="flex select-none cursor-pointer items-center rounded text-text-primary hover:text-accent"
            aria-label="Rebase — home"
            style={{ transition: `color 520ms ${EASE}` }}
          >
            <span className="text-[15px] font-bold tracking-[0.04em]">
              REBASE
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="select-none cursor-pointer text-[13px] font-medium tracking-[0.06em] text-text-secondary hover:text-accent rounded px-1 py-0.5"
                style={{ transition: `color 420ms ${EASE}` }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <MobileNav links={NAV_LINKS} />
          </div>
        </nav>
      </header>
    </>
  );
}
