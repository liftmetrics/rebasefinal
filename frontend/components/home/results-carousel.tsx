"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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
    image: "/images/case-studies-portfolio/audi-canada-feature.png",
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
    image: "/images/case-studies-portfolio/lakeview-terrace-feature.png",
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
    image: "/images/case-studies-portfolio/herox-feature.png",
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
    image: "/images/case-studies-portfolio/oura-ring-feature.png",
    bullets: [
      "Maintained 5X global ROAS during rebrand",
      "Modular creative system enabled seamless global rollout",
      "Elevated brand strength supported major retail expansion",
    ],
  },
  {
    id: "rugby-canada",
    tab: "RUGBY CANADA",
    client: "Rugby Canada",
    project: "Evolve App & Spirit of Rugby",
    stat: "35",
    statLabel: "training modules in-app",
    image: "/images/case-studies-portfolio/rugby-canada-feature.png",
    bullets: [
      "Developed 35 training modules in-app for the Evolve Fitness App launch on a tight athlete-season timeline",
      "Dual-stream production: form-first app tutorials plus cinematic brand footage, including the national Spirit of Rugby film",
      "Made National Team–level training accessible and instructional for mainstream fitness users",
    ],
  },
  {
    id: "therabody",
    tab: "THERABODY",
    client: "Therabody",
    project: "PowerDot → Therabody",
    stat: "12X",
    statLabel: "ROAS on influencer-led system",
    image: "/images/case-studies-portfolio/powerdot-feature.png",
    bullets: [
      "12X ROAS from a structured creative and community system—not one-off campaigns",
      "UGC and niche depth (CrossFit, UFC) built trust before broad scale",
      "Performance and positioning supported Therabody’s acquisition of PowerDot",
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
const RESULT_INTERVAL_MS = 10_000;

export function ResultsCarousel() {
  const [active, setActive] = useState(0);
  const result = RESULTS[active];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % RESULTS.length);
    }, RESULT_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [active]);

  return (
    <section
      aria-label="Our results"
      data-theme="locked-dark"
      style={{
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
            RESULTS
          </p>
          <h2
            className="text-[38px] md:text-[56px] font-semibold leading-[1.06] tracking-tight"
            style={{ color: C.primary }}
          >
            Proven outcomes.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-14 grid md:grid-cols-2 gap-8 md:gap-12">

            {/* ── Stat card ── */}
            <div
              className={`group/results-card results-card-media relative isolate flex min-h-[380px] overflow-hidden rounded-[1.75rem] p-10 md:min-h-[440px] md:p-16${result.id === "oura" ? " results-card-media--oura" : ""}`}
              style={{
                backgroundColor: C.card,
                border: `1px solid ${C.border}`,
                transition: `transform 520ms ${EASE}, border-color 520ms ${EASE}, box-shadow 520ms ${EASE}`,
              }}
            >
              <Image
                key={`${result.image}-base`}
                src={result.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="results-card-image-base pointer-events-none absolute inset-0 z-0 scale-105 object-cover blur-[2px] grayscale saturate-[0.85]"
              />
              <Image
                key={`${result.image}-color`}
                src={result.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="results-card-image-reveal pointer-events-none absolute inset-0 z-0 scale-105 object-cover blur-[0.8px] saturate-[1.12] group-hover/results-card:scale-[1.075]"
              />
              <div
                className="pointer-events-none absolute inset-0 z-[1]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,10,0.62) 0%, rgba(10,10,10,0.74) 42%, rgba(10,10,10,0.9) 100%), radial-gradient(ellipse 72% 58% at 50% 18%, rgba(255,255,255,0.08), transparent 70%), radial-gradient(ellipse 70% 70% at 86% 12%, rgba(91,91,214,0.12), transparent 62%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 z-[2] rounded-[1.75rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),inset_0_-1px_0_rgba(0,0,0,0.32)]" />

              <div className="relative z-10 flex w-full flex-col items-center justify-center">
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
                  fontSize: "clamp(84px, 11vw, 116px)",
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
          <div className="mt-10 pt-5" style={{ borderTop: `1px solid ${C.border}` }}>
            <div
              className="h-px overflow-hidden rounded-full"
              aria-hidden="true"
              style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            >
              <div key={result.id} className="results-timer-bar h-full origin-left" />
            </div>

            <div
              className="mt-4 flex flex-wrap gap-1.5"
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
          </div>
        </Reveal>

      </div>
    </section>
  );
}
