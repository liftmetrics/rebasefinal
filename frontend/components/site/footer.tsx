"use client";

import Link from "next/link";

/*
 * Footer is theme-locked dark — identical appearance in both dark and light mode.
 * Uses data-theme="locked-dark" + explicit background so it never inverts.
 */

const FOOTER_COLS = [
  {
    title: "Services",
    links: [
      { label: "Build",    href: "/build" },
      { label: "Growth",   href: "/growth" },
      { label: "Advisory", href: "/advisory" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About",   href: "/about" },
      { label: "Blog",    href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms",          href: "/terms" },
    ],
  },
];

/* Fixed dark palette — same constants as Results/TryForYourself */
const C = {
  bg:        "#0A0A0A",
  border:    "rgba(255,255,255,0.09)",
  primary:   "rgba(255,255,255,0.96)",
  secondary: "rgba(255,255,255,0.60)",
  tertiary:  "rgba(255,255,255,0.36)",
  accent:    "#5B5BD6",
} as const;

export function Footer() {
  return (
    <footer
      role="contentinfo"
      data-theme="locked-dark"
      className="relative z-10"
      style={{
        backgroundColor: C.bg,
        borderTop: `1px solid ${C.border}`,
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded"
              aria-label="Rebase — home"
              style={{ color: C.primary }}
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M10 2L18 18H2L10 2Z" fill="currentColor" />
              </svg>
              <span className="text-[14px] font-bold tracking-[0.04em]" style={{ color: C.primary }}>
                REBASE
              </span>
            </Link>
            <p
              className="mt-4 text-[14px] leading-[1.6] max-w-[240px]"
              style={{ color: C.secondary }}
            >
              Growth infrastructure for AI-era companies.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p
                className="text-[12px] font-semibold tracking-[0.08em] uppercase mb-4"
                style={{ color: C.secondary }}
              >
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="footer-link text-[14px] rounded"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-5">
          <p className="text-[13px]" style={{ color: C.tertiary }}>
            &copy; {new Date().getFullYear()} Rebase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
