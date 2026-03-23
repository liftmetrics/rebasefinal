"use client";

import { Reveal } from "@/components/ui/reveal";

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function FounderStory() {
  return (
    <section
      aria-label="Founder"
      className="theme-dark border-y border-edge py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Left — Video / Image block */}
          <div className="md:col-span-5">
            <Reveal>
              <div
                className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-edge"
                style={{ backgroundColor: "#141414" }}
              >
                {/* Placeholder — replace with founder image or VSL embed */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  {/* Play button overlay */}
                  <button
                    className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer"
                    style={{
                      border: "1px solid rgba(255,255,255,0.15)",
                      background: "rgba(255,255,255,0.06)",
                      transition: `all 400ms ${EASE}`,
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = "rgba(91,91,214,0.15)";
                      el.style.borderColor = "rgba(91,91,214,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.background = "rgba(255,255,255,0.06)";
                      el.style.borderColor = "rgba(255,255,255,0.15)";
                    }}
                    aria-label="Play founder video"
                  >
                    <div
                      className="ml-1"
                      style={{
                        width: 0,
                        height: 0,
                        borderTop: "8px solid transparent",
                        borderBottom: "8px solid transparent",
                        borderLeft: "14px solid rgba(255,255,255,0.7)",
                      }}
                    />
                  </button>
                  <span className="text-[13px] font-medium text-text-tertiary tracking-[0.04em]">
                    2-min founder intro
                  </span>
                </div>

                {/* Subtle gradient at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #141414, transparent)",
                  }}
                />
              </div>
            </Reveal>

            {/* Founder name card */}
            <Reveal delay={60}>
              <div className="mt-5 flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full shrink-0 border border-edge"
                  style={{ backgroundColor: "#1A1A1A" }}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-semibold text-text-primary">
                    Graeme Sath
                  </p>
                  <p className="text-[13px] text-text-tertiary">
                    Founder & Operator
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right — Story */}
          <div className="md:col-span-7 md:pt-4">
            <Reveal delay={40}>
              <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-6">
                THE STORY
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="text-[30px] md:text-[40px] font-semibold leading-[1.1] tracking-tight text-text-primary max-w-[540px]">
                Built from a decade of doing the work.
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 space-y-5 max-w-[500px]">
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-text-secondary">
                  Rebase came from a simple observation: the companies growing
                  fastest weren&apos;t running more campaigns. They had better
                  infrastructure — faster sites, cleaner data, and systems that
                  compounded over time.
                </p>
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-text-secondary">
                  Before Rebase, I spent 10+ years building and scaling growth
                  systems across SaaS, health tech, real estate, and automotive —
                  from Audi Canada and Oura to HeroX and Highstreet. Over
                  $1B+ in attributed revenue. The pattern was always the same:
                  the wins that lasted came from infrastructure, not ads.
                </p>
              </div>
            </Reveal>

            {/* Highlight stat strip — editorial device to break up text */}
            <Reveal delay={160}>
              <div className="mt-10 grid grid-cols-3 gap-4">
                <div className="rounded-xl border border-edge bg-surface p-4 md:p-5">
                  <p className="text-[28px] md:text-[32px] font-bold tracking-tight text-text-primary leading-none">
                    10+
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.4] text-text-tertiary">
                    Years building growth systems
                  </p>
                </div>
                <div className="rounded-xl border border-edge bg-surface p-4 md:p-5">
                  <p className="text-[28px] md:text-[32px] font-bold tracking-tight text-text-primary leading-none">
                    $1B+
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.4] text-text-tertiary">
                    Attributed client revenue
                  </p>
                </div>
                <div className="rounded-xl border border-edge bg-surface p-4 md:p-5">
                  <p className="text-[28px] md:text-[32px] font-bold tracking-tight text-text-primary leading-none">
                    7+
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.4] text-text-tertiary">
                    Industries operated in
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-10 text-[16px] md:text-[17px] leading-[1.65] text-text-secondary max-w-[500px]">
                Rebase exists to give ambitious companies the same kind of
                foundation — AI-native, performance-first, built for how
                modern buyers actually find and choose.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
