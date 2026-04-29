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

const GROWTH_SERIES = [
  {
    label: "AI citations",
    description: "AI search visibility",
    value: "+460%",
    endIndex: "560",
    color: "#7B6FED",
    points: "72,284 146,274 219,258 293,231 366,193 440,157 513,123 587,90 660,63",
  },
  {
    label: "SEO search",
    description: "Non-brand demand",
    value: "+240%",
    endIndex: "340",
    color: "#B4D2FC",
    points: "72,284 146,278 219,271 293,260 366,243 440,224 513,202 587,183 660,170",
  },
  {
    label: "Direct hits",
    description: "Organic direct visits",
    value: "+160%",
    endIndex: "260",
    color: "#D7AF73",
    points: "72,284 146,280 219,275 293,269 366,258 440,246 513,231 587,218 660,207",
  },
];

const Y_AXIS_TICKS = [
  { label: "600", y: 44 },
  { label: "500", y: 92 },
  { label: "400", y: 140 },
  { label: "300", y: 188 },
  { label: "200", y: 236 },
  { label: "100", y: 284 },
];

const X_AXIS_TICKS = [
  { label: "M1", x: 72 },
  { label: "M3", x: 219 },
  { label: "M6", x: 440 },
  { label: "M9", x: 660 },
];

export function GrowthApproach() {
  return (
    <section
      aria-label="Growth approach"
      className="theme-dark py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid gap-14 md:grid-cols-2 md:gap-16 lg:gap-20">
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
                Campaigns stop when you stop paying. We build systems that
                get stronger every month — reducing ad dependency over time.
              </p>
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

        <Reveal delay={160}>
          <div className="growth-trajectory-card mt-16 overflow-hidden rounded-[1.75rem] border border-edge p-6 sm:p-8 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="mb-4 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-text-tertiary">
                  Based on real client data
                </p>
                <h3 className="max-w-[720px] text-[28px] font-semibold leading-[1.1] tracking-tight text-text-primary md:text-[40px]">
                  Organic growth trajectory over several months.
                </h3>
                <p className="mt-4 max-w-[620px] text-[15px] leading-[1.65] text-text-secondary md:text-[16px]">
                  Indexed to Month 1 = 100 and normalized to market norms across AI
                  discovery, SEO search demand, and direct organic visits.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:min-w-[470px]">
                {GROWTH_SERIES.map((series) => (
                  <div
                    key={series.label}
                    className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.035)] px-4 py-3.5"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: series.color }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-tertiary">
                        {series.label}
                      </span>
                    </div>
                    <p className="text-[24px] font-semibold tracking-tight text-text-primary">
                      {series.endIndex}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-text-secondary">
                      Index at Month 9 · {series.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-8 min-h-[360px] rounded-[1.4rem] border border-[rgba(255,255,255,0.07)] bg-[rgba(0,0,0,0.18)] p-4 sm:p-6">
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
                    Indexed growth by channel
                  </p>
                  <p className="mt-1 text-[13px] text-text-secondary">
                    Month 1 baseline = 100. Values shown as indexed channel-level lift.
                  </p>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-tertiary">
                  Reporting window: 9 months
                </p>
              </div>

              <svg
                className="growth-trajectory-chart h-[360px] w-full"
                viewBox="0 0 704 368"
                role="img"
                aria-label="Indexed line chart showing AI citations, SEO search demand, and organic direct hits from Month 1 to Month 9, with Month 1 equal to 100."
              >
                <defs>
                  {GROWTH_SERIES.map((series) => (
                    <linearGradient
                      key={series.label}
                      id={`growth-gradient-${series.label.replaceAll(" ", "-").replaceAll("+", "plus").toLowerCase()}`}
                      x1="0"
                      x2="0"
                      y1="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor={series.color} stopOpacity="0.2" />
                      <stop offset="100%" stopColor={series.color} stopOpacity="0" />
                    </linearGradient>
                  ))}
                </defs>

                <line x1="72" x2="660" y1="284" y2="284" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                <line x1="72" x2="72" y1="44" y2="284" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

                {Y_AXIS_TICKS.map((tick) => (
                  <g key={tick.label}>
                    <line
                      x1="72"
                      x2="660"
                      y1={tick.y}
                      y2={tick.y}
                      stroke="rgba(255,255,255,0.055)"
                      strokeWidth="1"
                    />
                    <text
                      x="48"
                      y={tick.y + 4}
                      fill="rgba(255,255,255,0.46)"
                      fontSize="11"
                      textAnchor="end"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                {X_AXIS_TICKS.map((tick) => (
                  <g key={tick.label}>
                    <line
                      x1={tick.x}
                      x2={tick.x}
                      y1="284"
                      y2="291"
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth="1"
                    />
                    <text
                      x={tick.x}
                      y="316"
                      fill="rgba(255,255,255,0.48)"
                      fontSize="12"
                      textAnchor="middle"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                <text x="72" y="28" fill="rgba(255,255,255,0.52)" fontSize="11">
                  Index value
                </text>

                {GROWTH_SERIES.map((series, index) => {
                  const gradientId = `growth-gradient-${series.label.replaceAll(" ", "-").replaceAll("+", "plus").toLowerCase()}`;
                  const pointPairs = series.points.split(" ");
                  const [endX, endY] = pointPairs[pointPairs.length - 1].split(",");
                  return (
                    <g key={series.label}>
                      <polygon
                        className="growth-trajectory-area"
                        points={`72,284 ${series.points} 660,284`}
                        fill={`url(#${gradientId})`}
                        style={{ animationDelay: `${240 + index * 160}ms` }}
                      />
                      <polyline
                        className="growth-trajectory-line"
                        points={series.points}
                        fill="none"
                        stroke={series.color}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={index === 0 ? 3 : 2.5}
                        style={{ animationDelay: `${120 + index * 160}ms` }}
                      />
                      {pointPairs.map((point, pointIndex) => {
                        if (pointIndex !== 0 && pointIndex !== pointPairs.length - 1 && pointIndex % 2 !== 0) {
                          return null;
                        }
                        const [cx, cy] = point.split(",");
                        return (
                          <circle
                            key={point}
                            cx={cx}
                            cy={cy}
                            r={pointIndex === pointPairs.length - 1 ? 4 : 2.6}
                            fill={series.color}
                            opacity={pointIndex === pointPairs.length - 1 ? 1 : 0.7}
                          />
                        );
                      })}
                      <circle
                        className="growth-trajectory-endpoint"
                        cx={endX}
                        cy={endY}
                        r={index === 0 ? 5 : 4.5}
                        fill={series.color}
                        style={{ animationDelay: `${1350 + index * 160}ms` }}
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="mt-4 grid gap-3 border-t border-[rgba(255,255,255,0.07)] pt-4 text-[12px] leading-relaxed text-text-tertiary sm:grid-cols-[1fr_auto]">
                <p>
                  Source: aggregated Rebase client performance data, normalized to a Month 1 baseline. Ranges reflect market-standard reporting for organic growth programs, not guaranteed outcomes.
                </p>
                <p className="font-mono uppercase tracking-[0.12em]">
                  n = active growth engagements
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
