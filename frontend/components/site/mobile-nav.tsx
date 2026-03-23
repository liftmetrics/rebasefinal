"use client";

import gsap from "gsap";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export interface MobileNavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  links: MobileNavLink[];
}

/**
 * Rivor-inspired full-screen mobile menu: GSAP timeline (backdrop + panel + staggered
 * links + close control), pseudo-element hamburger with hover lift, body scroll lock
 * via fixed + scroll position restore. Keeps Rebase tokens and typography.
 */
export function MobileNav({ links }: MobileNavProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const openBtnRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const linksWrapRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const isMenuOpenRef = useRef(false);
  const scrollPositionRef = useRef(0);

  useLayoutEffect(() => {
    gsap.registerEase(
      "rebaseMenu",
      (p: number) => (p === 1 ? 1 : 1 - Math.pow(2, -10 * p))
    );

    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const linksWrap = linksWrapRef.current;
    const closeBtn = closeBtnRef.current;
    const openBtn = openBtnRef.current;

    if (!backdrop || !panel || !linksWrap || !closeBtn || !openBtn) return;

    const linkEls = gsap.utils.toArray<HTMLElement>(
      linksWrap.querySelectorAll("[data-mobile-nav-link]")
    );

    gsap.set(panel, { pointerEvents: "none", autoAlpha: 0 });
    gsap.set(backdrop, {
      pointerEvents: "none",
      autoAlpha: 0,
      y: -24,
      rotate: -0.8,
      scale: 0.98,
    });
    gsap.set(linkEls, { autoAlpha: 0, y: 14, scale: 0.97 });
    gsap.set(closeBtn, { autoAlpha: 0, y: -10, scale: 0.95 });
    gsap.set(openBtn, { autoAlpha: 1, y: 0, scale: 1 });

    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: "rebaseMenu", duration: 0.75 },
      onReverseComplete: () => {
        if (panel) panel.style.pointerEvents = "none";
      },
    });

    tl.to(
      panel,
      {
        autoAlpha: 1,
        pointerEvents: "auto",
        duration: 0.45,
        ease: "power2.out",
      },
      0
    )
      .to(
        backdrop,
        {
          autoAlpha: 1,
          pointerEvents: "auto",
          y: 0,
          rotate: 0,
          scale: 1,
          duration: 0.55,
          ease: "rebaseMenu",
        },
        0.06
      )
      .to(
        linkEls,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.62,
          stagger: { amount: 0.38, ease: "power2.out" },
          ease: "rebaseMenu",
        },
        0.14
      )
      .to(
        closeBtn,
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.48,
          ease: "back.out(1.6)",
        },
        0.22
      )
      .to(
        openBtn,
        {
          autoAlpha: 0,
          y: -10,
          scale: 0.94,
          duration: 0.42,
          ease: "back.out(1.6)",
        },
        0.08
      );

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      tl.timeScale(24);
    }

    timelineRef.current = tl;

    return () => {
      tl.kill();
      timelineRef.current = null;
    };
  }, [links]);

  const openMenu = useCallback(() => {
    if (isMenuOpenRef.current) return;
    const tl = timelineRef.current;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const openBtn = openBtnRef.current;
    if (!tl || !backdrop || !panel || !openBtn) return;

    isMenuOpenRef.current = true;
    setMenuOpen(true);
    scrollPositionRef.current = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollPositionRef.current}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    gsap.set(backdrop, { scale: 0.98 });
    tl.timeScale(1).play(0);
    panel.style.pointerEvents = "auto";
  }, []);

  const closeMenu = useCallback(() => {
    if (!isMenuOpenRef.current) return;
    const tl = timelineRef.current;
    const panel = panelRef.current;
    if (!tl || !panel) return;

    isMenuOpenRef.current = false;
    setMenuOpen(false);

    const scrollY = Number.parseInt(document.body.style.top || "0", 10) * -1;
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.width = "";
    document.body.style.overflow = "";
    window.scrollTo(0, Math.abs(scrollY));

    tl.timeScale(1.15).reverse();
    panel.style.pointerEvents = "none";
  }, []);

  useEffect(() => {
    if (!isMenuOpenRef.current) return;
    queueMicrotask(() => closeMenu());
  }, [pathname, closeMenu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpenRef.current) closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  return (
    <div className="md:hidden flex items-center">
      <button
        ref={openBtnRef}
        type="button"
        className="mobile-nav-trigger"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-nav-panel"
        onClick={openMenu}
      />

      <div
        ref={backdropRef}
        className="mobile-nav-backdrop fixed inset-0 z-[1095]"
        aria-hidden
        onClick={closeMenu}
      />

      <div
        id="mobile-nav-panel"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        data-lenis-prevent
        className="mobile-nav-panel theme-dark fixed inset-0 z-[1100] flex flex-col pointer-events-none"
      >
        <div
          className="flex h-16 shrink-0 items-center justify-between px-6"
          style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
        >
          <Link
            href="/"
            className="mobile-nav-panel__brand flex items-center gap-2.5 rounded text-text-primary"
            onClick={closeMenu}
            aria-label="Rebase — home"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M10 2L18 18H2L10 2Z" fill="currentColor" />
            </svg>
            <span className="text-[15px] font-bold tracking-[0.04em] text-text-primary">
              REBASE
            </span>
          </Link>
          <button
            ref={closeBtnRef}
            type="button"
            className="mobile-nav-close text-text-primary flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-edge bg-surface/50 backdrop-blur-sm transition-colors hover:bg-surface-hover"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav
          className="flex flex-1 flex-col items-center justify-center gap-2 px-6"
          style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}
          aria-label="Mobile navigation"
        >
          <div
            ref={linksWrapRef}
            className="flex w-full max-w-md flex-col items-center gap-1"
          >
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-mobile-nav-link
                  onClick={closeMenu}
                  className={cn(
                    "mobile-nav-link w-full rounded-lg px-4 py-3 text-center text-[clamp(1.5rem,7vw,2rem)] font-semibold tracking-[0.06em] transition-colors duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
                    "hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    isActive ? "mobile-nav-link--active" : "text-text-secondary"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
