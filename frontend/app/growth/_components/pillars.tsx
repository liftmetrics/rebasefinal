"use client";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    icon: "search",
    title: "Search & AI Discovery",
    description:
      "Rank in traditional search and get cited by AI assistants. SEO, AEO, and GEO — so you surface where buyers are looking.",
    details: ["Technical SEO", "AI search optimization", "Schema markup"],
  },
  {
    icon: "conversion",
    title: "Conversion Optimization",
    description:
      "Turn more visitors into customers. We analyze funnels, test hypotheses, and improve the moments that matter.",
    details: ["Funnel analysis", "Landing page optimization", "A/B testing"],
  },
  {
    icon: "measurement",
    title: "Measurement & Reporting",
    description:
      "Clear signal from clean data. Measurement systems that show what's working and where to double down.",
    details: ["Analytics architecture", "Attribution modeling", "Dashboards"],
  },
  {
    icon: "efficiency",
    title: "Spend Efficiency",
    description:
      "Reduce wasted ad spend and reallocate budget toward channels with compounding returns.",
    details: ["Channel audits", "Budget reallocation", "CAC reduction"],
  },
  {
    icon: "execution",
    title: "Iterative Execution",
    description:
      "Growth is not a one-time project. Continuous improvement cycles grounded in data, delivered in focused sprints.",
    details: ["Monthly sprints", "Experiment backlogs", "Quarterly reviews"],
  },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

function PillarIcon({ icon }: { icon: string }) {
  const s = 20;
  const icons: Record<string, React.ReactNode> = {
    search: (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    conversion: (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12l9-9 9 9" />
      </svg>
    ),
    measurement: (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20h18M6 16V8m5 8V4m5 12v-5" />
      </svg>
    ),
    efficiency: (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    execution: (
      <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16M4 6h16M4 18h10" /><path d="M20 18l-3-3m0 6l3-3" />
      </svg>
    ),
  };
  return <span className="text-accent">{icons[icon]}</span>;
}

export function GrowthPillars() {
  return (
    <section
      id="pillars"
      aria-label="Growth pillars"
      className="theme-dark border-y border-edge py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            GROWTH PILLARS
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary max-w-[700px]">
            Five systems that work together.
          </h2>
        </Reveal>

        {/* Row 1 — two featured cards */}
        <div className="mt-14 md:mt-18 grid md:grid-cols-2 gap-4">
          {PILLARS.slice(0, 2).map((pillar, i) => (
            <Reveal key={pillar.title} delay={80 + i * 60}>
              <PillarCard pillar={pillar} />
            </Reveal>
          ))}
        </div>

        {/* Row 2 — three cards */}
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          {PILLARS.slice(2).map((pillar, i) => (
            <Reveal key={pillar.title} delay={200 + i * 60}>
              <PillarCard pillar={pillar} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({
  pillar,
}: {
  pillar: (typeof PILLARS)[number];
}) {
  return (
    <div
      className={cn(
        "group rounded-2xl border border-edge p-6 md:p-7 h-full flex flex-col",
        "hover:border-[rgba(91,91,214,0.28)]",
        "hover:shadow-[0_8px_40px_rgba(91,91,214,0.06)]"
      )}
      style={{
        transition: `border-color 500ms ${EASE}, box-shadow 500ms ${EASE}, background-color 400ms ${EASE}`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor =
          "var(--color-surface)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
      }}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="shrink-0 w-10 h-10 rounded-full border border-edge flex items-center justify-center bg-surface-raised">
          <PillarIcon icon={pillar.icon} />
        </div>
        <h3 className="text-[20px] md:text-[22px] font-semibold tracking-tight text-text-primary leading-tight pt-1.5">
          {pillar.title}
        </h3>
      </div>

      <p className="text-[14px] leading-[1.6] text-text-secondary mb-5 flex-1">
        {pillar.description}
      </p>

      <ul className="space-y-2 pt-4 border-t border-edge">
        {pillar.details.map((d) => (
          <li key={d} className="flex gap-2 items-start">
            <span
              className="shrink-0 rounded-full bg-accent mt-[6px]"
              style={{ width: 4, height: 4, display: "block" }}
              aria-hidden="true"
            />
            <span className="text-[13px] leading-[1.5] text-text-tertiary">
              {d}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
