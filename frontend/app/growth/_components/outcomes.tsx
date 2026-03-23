"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";

const OUTCOMES = [
  {
    id: "discovery",
    tab: "DISCOVERY",
    stat: "3.2×",
    statLabel: "avg organic traffic increase",
    description:
      "Clients see a meaningful increase in organic discovery within the first 6 months. More traffic from search engines and AI assistants — without increasing ad spend.",
    bullets: [
      "Rank for higher-intent keywords",
      "Get cited in AI search results",
      "Reduce paid search dependency",
    ],
  },
  {
    id: "conversion",
    tab: "CONVERSION",
    stat: "40%",
    statLabel: "avg conversion rate lift",
    description:
      "Systematic optimization of landing pages, messaging, and user experience. We test, measure, and iterate until the funnel works harder.",
    bullets: [
      "Data-driven UX improvements",
      "Landing page optimization",
      "Messaging and offer testing",
    ],
  },
  {
    id: "efficiency",
    tab: "EFFICIENCY",
    stat: "35%",
    statLabel: "avg CAC reduction",
    description:
      "By building organic growth channels and optimizing conversion, clients consistently reduce their customer acquisition cost over time.",
    bullets: [
      "Shift spend to higher-ROI channels",
      "Build compounding organic assets",
      "Reduce reliance on paid acquisition",
    ],
  },
];

const C = {
  bg: "#0A0A0A",
  card: "#141414",
  border: "rgba(255,255,255,0.09)",
  primary: "rgba(255,255,255,0.96)",
  secondary: "rgba(255,255,255,0.68)",
  tertiary: "rgba(255,255,255,0.40)",
  accent: "#5B5BD6",
  stat: "#FFFFFF",
} as const;

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function GrowthOutcomes() {
  const [active, setActive] = useState(0);
  const outcome = OUTCOMES[active];

  return (
    <section
      aria-label="Expected outcomes"
      data-theme="locked-dark"
      style={{
        backgroundColor: C.bg,
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        paddingTop: "6rem",
        paddingBottom: "6rem",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <p
            className="font-mono text-[13px] tracking-[0.10em] uppercase mb-4"
            style={{ color: C.tertiary }}
          >
            EXPECTED OUTCOMES
          </p>
          <h2
            className="text-[38px] md:text-[56px] font-semibold leading-[1.06] tracking-tight"
            style={{ color: C.primary }}
          >
            Measurable, compounding results.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-14 grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Stat card */}
            <div
              className="rounded-2xl flex flex-col items-center justify-center p-10 md:p-14 min-h-[320px]"
              style={{
                backgroundColor: C.card,
                border: `1px solid ${C.border}`,
              }}
            >
              <p
                className="font-mono text-[12px] tracking-[0.14em] uppercase mb-6"
                style={{ color: C.tertiary }}
              >
                {outcome.tab}
              </p>
              <p
                className="font-bold leading-none tracking-tight"
                style={{
                  color: C.stat,
                  fontSize: "clamp(72px, 10vw, 96px)",
                  transition: `all 400ms ${EASE}`,
                }}
              >
                {outcome.stat}
              </p>
              <p
                className="mt-4 text-[16px] text-center"
                style={{ color: C.secondary }}
              >
                {outcome.statLabel}
              </p>
            </div>

            {/* Content panel */}
            <div className="flex flex-col justify-center">
              <p
                className="text-[18px] md:text-[20px] leading-[1.55] mb-8"
                style={{ color: C.secondary }}
              >
                {outcome.description}
              </p>
              <ul className="space-y-5">
                {outcome.bullets.map((b, i) => (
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
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={140}>
          <div
            className="mt-10 flex flex-wrap gap-1.5 pt-5"
            style={{ borderTop: `1px solid ${C.border}` }}
            role="tablist"
            aria-label="Outcome categories"
          >
            {OUTCOMES.map((o, i) => (
              <button
                key={o.id}
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className="text-[13px] font-medium tracking-[0.06em] px-5 py-2.5 rounded-full cursor-pointer"
                style={{
                  backgroundColor:
                    active === i ? "#FFFFFF" : "transparent",
                  color: active === i ? "#0A0A0A" : C.tertiary,
                  transition: `all 350ms ${EASE}`,
                }}
                onMouseEnter={(e) => {
                  if (active !== i) {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      C.secondary;
                    (
                      e.currentTarget as HTMLButtonElement
                    ).style.backgroundColor = "rgba(255,255,255,0.07)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== i) {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      C.tertiary;
                    (
                      e.currentTarget as HTMLButtonElement
                    ).style.backgroundColor = "transparent";
                  }
                }}
              >
                {o.tab}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
