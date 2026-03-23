"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";

/*
 * Results section is intentionally theme-locked.
 * It renders identically in both dark and light global themes:
 * fixed black background, white text hierarchy.
 * Do not add theme-dependent classes here.
 */

const RESULTS = [
  {
    id: "audi",
    tab: "AUDI",
    client: "Audi Canada",
    project: "SQ5 Launch",
    stat: "92%",
    statLabel: "reduction in CPM",
    bullets: [
      "92% reduction in in-market CPM",
      "Content-led launch system increased efficiency without relying on search bidding wars",
      "Built a library of assets that continued working after launch",
    ],
  },
  {
    id: "highstreet",
    tab: "HIGHSTREET",
    client: "Highstreet",
    project: "Lakeview Terrace",
    stat: "172",
    statLabel: "units sold in 4 months",
    bullets: [
      "172 units sold in under 4 months",
      "Brand, website, and launch system built in under 30 days",
      "Helped validate the market and accelerate sell-through",
    ],
  },
  {
    id: "herox",
    tab: "HEROX",
    client: "HeroX",
    project: "Platform Growth System",
    stat: "40%",
    statLabel: "lower qualified CAC",
    bullets: [
      "Qualified CAC reduced by 40%",
      "UX, onboarding, and messaging simplified for higher-quality participation",
      "Improved partner confidence without adding operational drag",
    ],
  },
  {
    id: "oura",
    tab: "OURA",
    client: "Oura",
    project: "Global Rebrand Support",
    stat: "5X",
    statLabel: "global ROAS maintained",
    bullets: [
      "Maintained 5X global ROAS during rebrand",
      "Modular creative system enabled seamless global rollout",
      "Elevated brand strength supported major retail expansion",
    ],
  },
];

/* Fixed palette — never changes with global theme */
const C = {
  bg:        "#0A0A0A",
  card:      "#141414",
  border:    "rgba(255,255,255,0.09)",
  primary:   "rgba(255,255,255,0.96)",
  secondary: "rgba(255,255,255,0.68)",
  tertiary:  "rgba(255,255,255,0.40)",
  accent:    "#5B5BD6",
  stat:      "#FFFFFF",
} as const;

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function ResultsCarousel() {
  const [active, setActive] = useState(0);
  const result = RESULTS[active];

  return (
    <section
      aria-label="Our results"
      data-theme="locked-dark"
      style={{
        backgroundColor: C.bg,
        borderTop:    `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        paddingTop:    "6rem",
        paddingBottom: "6rem",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">

        {/* Header */}
        <Reveal>
          <p
            className="font-mono text-[13px] tracking-[0.10em] uppercase mb-4"
            style={{ color: C.tertiary }}
          >
            OUR RESULTS
          </p>
          <h2
            className="text-[38px] md:text-[56px] font-semibold leading-[1.06] tracking-tight"
            style={{ color: C.primary }}
          >
            Our Results
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-14 grid md:grid-cols-2 gap-8 md:gap-12">

            {/* ── Stat card ── */}
            <div
              className="rounded-2xl flex flex-col items-center justify-center p-10 md:p-14 min-h-[320px]"
              style={{
                backgroundColor: C.card,
                border: `1px solid ${C.border}`,
                transition: `all 500ms ${EASE}`,
              }}
            >
              <p
                className="font-mono text-[12px] tracking-[0.14em] uppercase mb-6"
                style={{ color: C.tertiary }}
              >
                {result.client}
              </p>

              <p
                className="font-bold leading-none tracking-tight"
                style={{
                  color: C.stat,
                  fontSize: "clamp(72px, 10vw, 96px)",
                  transition: `all 400ms ${EASE}`,
                }}
              >
                {result.stat}
              </p>

              <p
                className="mt-4 text-[16px] text-center"
                style={{ color: C.secondary }}
              >
                {result.statLabel}
              </p>

              <p
                className="mt-5 font-mono text-[12px] tracking-[0.08em]"
                style={{ color: C.tertiary }}
              >
                {result.project}
              </p>
            </div>

            {/* ── Content panel ── */}
            <div
              className="flex flex-col justify-center"
              role="tabpanel"
              id={`panel-${result.id}`}
              aria-labelledby={`tab-${result.id}`}
            >
              <p
                className="font-mono text-[12px] tracking-[0.12em] uppercase mb-2"
                style={{ color: C.tertiary }}
              >
                {result.client}
              </p>

              <p
                className="text-[28px] md:text-[32px] font-semibold tracking-tight mb-8"
                style={{
                  color: C.primary,
                  transition: `all 400ms ${EASE}`,
                }}
              >
                {result.project}
              </p>

              <ul className="space-y-5">
                {result.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span
                      className="shrink-0 rounded-full"
                      style={{
                        width: 6,
                        height: 6,
                        marginTop: 9,
                        display: "block",
                        backgroundColor: C.accent,
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-[16px] md:text-[17px] leading-[1.6]"
                      style={{ color: C.secondary }}
                    >
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* ── Tab bar ── */}
        <Reveal delay={140}>
          <div
            className="mt-10 flex flex-wrap gap-1.5 pt-5"
            style={{ borderTop: `1px solid ${C.border}` }}
            role="tablist"
            aria-label="Case studies"
          >
            {RESULTS.map((r, i) => (
              <button
                key={r.id}
                id={`tab-${r.id}`}
                role="tab"
                aria-selected={active === i}
                aria-controls={`panel-${r.id}`}
                onClick={() => setActive(i)}
                className="text-[13px] font-medium tracking-[0.06em] px-5 py-2.5 rounded-full cursor-pointer"
                style={{
                  backgroundColor: active === i ? "#FFFFFF"                   : "transparent",
                  color:            active === i ? "#0A0A0A"                   : C.tertiary,
                  transition: `all 350ms ${EASE}`,
                }}
                onMouseEnter={(e) => {
                  if (active !== i) {
                    (e.currentTarget as HTMLButtonElement).style.color = C.secondary;
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.07)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== i) {
                    (e.currentTarget as HTMLButtonElement).style.color = C.tertiary;
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                  }
                }}
              >
                {r.tab}
              </button>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
