"use client";

import Link from "next/link";

const FOOTER_COLS = [
  {
    title: "Services",
    links: [
      { label: "Build",  href: "/build" },
      { label: "Growth", href: "/growth" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About",              href: "/about" },
      { label: "Results",            href: "/case-studies" },
      { label: "AI Growth Insights", href: "/blog" },
      { label: "Contact",            href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms",   href: "/terms" },
    ],
  },
];

const C = {
  bg:        "#0A0A0A",
  border:    "rgba(255,255,255,0.08)",
  primary:   "rgba(255,255,255,0.92)",
  secondary: "rgba(255,255,255,0.52)",
  tertiary:  "rgba(255,255,255,0.30)",
} as const;

export function Footer() {
  return (
    <footer
      role="contentinfo"
      data-theme="locked-dark"
      className="footer-glass relative z-10 overflow-hidden"
      style={{ backgroundColor: C.bg }}
    >
      {/* ── Giant wordmark — positioned behind all content ── */}
      <div className="footer-wordmark" aria-hidden="true">
        Rebase
      </div>

      {/* ── Footer content — sits on top of the wordmark ── */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8 pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8">

          {/* Brand + tagline */}
          <div className="col-span-2 md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded"
              aria-label="Rebase — home"
              style={{ color: C.primary }}
            >
              <span className="text-[14px] font-bold tracking-[0.04em]" style={{ color: C.primary }}>
                REBASE
              </span>
            </Link>
            <p
              className="mt-5 text-[15px] leading-[1.65] max-w-[280px]"
              style={{ color: C.secondary }}
            >
              Growth infrastructure for
              <br />AI-era companies.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className="md:col-span-2"
            >
              <p
                className="text-[12px] font-medium tracking-[0.08em] uppercase mb-5"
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

      {/* ── Bottom bar ── */}
      <div className="relative z-10" style={{ borderTop: `1px solid ${C.border}` }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-5 flex items-center justify-between">
          <p className="text-[13px]" style={{ color: C.tertiary }}>
            &copy; {new Date().getFullYear()} Rebase
          </p>
          <a
            href="mailto:hello@rebase.co"
            className="footer-link text-[13px]"
          >
            hello@rebase.co
          </a>
        </div>
      </div>
    </footer>
  );
}
