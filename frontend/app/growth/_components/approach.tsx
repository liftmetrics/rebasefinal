import { Reveal } from "@/components/ui/reveal";

const PHASES = [
  {
    label: "Month 1",
    title: "Foundation",
    items: [
      "Technical audit and analytics setup",
      "Baseline measurement across all channels",
      "Quick-win identification and execution",
    ],
  },
  {
    label: "Months 2–3",
    title: "Acceleration",
    items: [
      "SEO and AI discoverability sprints",
      "Conversion optimization experiments",
      "Paid spend rebalancing",
    ],
  },
  {
    label: "Months 4–6",
    title: "Compounding",
    items: [
      "Organic traffic growth compounds",
      "CAC reduction measurable",
      "Quarterly strategy recalibration",
    ],
  },
];

export function GrowthApproach() {
  return (
    <section
      aria-label="Growth approach"
      className="theme-dark py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-start">
          <div>
            <Reveal>
              <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
                APPROACH
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary">
                Growth is a system, not a campaign.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-[17px] md:text-[19px] leading-[1.55] text-text-secondary max-w-[480px]">
                Campaigns stop working when you stop paying. We build growth
                systems that get stronger every month — reducing your
                dependency on ad spend over time.
              </p>
            </Reveal>

            {/* Visual accent — growth curve placeholder */}
            <Reveal delay={160}>
              <div
                className="mt-10 rounded-xl overflow-hidden border border-edge"
                style={{ backgroundColor: "#111111" }}
              >
                <div className="p-6 pb-8">
                  <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-text-tertiary mb-6">
                    ORGANIC GROWTH TRAJECTORY
                  </p>
                  {/* Simple bar chart visualization */}
                  <div className="flex items-end gap-2 h-[120px]">
                    {[18, 24, 32, 38, 52, 68, 82, 90, 96].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col justify-end">
                        <div
                          className="rounded-t"
                          style={{
                            height: `${h}%`,
                            backgroundColor:
                              i < 3
                                ? "rgba(255,255,255,0.08)"
                                : i < 6
                                  ? "rgba(91,91,214,0.3)"
                                  : "rgba(91,91,214,0.6)",
                            transition: "height 600ms ease",
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-3">
                    <span className="text-[10px] text-text-tertiary">
                      Month 1
                    </span>
                    <span className="text-[10px] text-text-tertiary">
                      Month 9
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            {PHASES.map((phase, i) => (
              <Reveal key={phase.title} delay={80 + i * 80}>
                <div className="rounded-2xl border border-edge bg-surface p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[12px] font-medium tracking-[0.06em] text-accent rounded-full border border-edge px-3 py-1">
                      {phase.label}
                    </span>
                    <h3 className="text-[20px] font-semibold tracking-tight text-text-primary">
                      {phase.title}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex gap-2.5 items-start">
                        <span
                          className="shrink-0 rounded-full bg-accent mt-[7px]"
                          style={{ width: 5, height: 5, display: "block" }}
                          aria-hidden="true"
                        />
                        <span className="text-[14px] leading-[1.55] text-text-secondary">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
