import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const FEATURES = [
  "AI-assisted market and website review",
  "Senior strategy recommendation with a clear roadmap",
  "Demo direction grounded in performance and scalability",
  "Side-by-side view against the current experience",
];

function PerformanceComparison() {
  return (
    <div
      className="rounded-2xl border border-edge bg-surface p-5 md:p-6"
      aria-label="Performance and AI readiness comparison"
      role="img"
    >
      <div className="grid grid-cols-2 gap-3">

        {/* Current Build */}
        <div className="rounded-xl bg-surface-raised border border-edge p-4">
          <p className="text-[12px] font-mono font-medium tracking-[0.08em] uppercase text-text-secondary mb-4">
            Current Build
          </p>
          <div className="space-y-3.5">
            <MetricBar label="Performance"         value={38} color="#ef4444" />
            <MetricBar label="SEO"                 value={52} color="#f59e0b" />
            <MetricBar label="Accessibility"       value={61} color="#f59e0b" />
            <MetricBar label="Best Practices"      value={44} color="#ef4444" />
            <MetricBar label="AI Search (AEO/GEO)" value={25} color="#ef4444" />
          </div>
        </div>

        {/* Rebase Build */}
        <div className="rounded-xl bg-surface-raised border border-edge p-4">
          <p className="text-[12px] font-mono font-medium tracking-[0.08em] uppercase text-text-secondary mb-4">
            Rebase Build
          </p>
          <div className="space-y-3.5">
            <MetricBar label="Performance"    value={97} color="#22c55e" />
            <MetricBar label="SEO"            value={92} color="#22c55e" />
            <MetricBar label="Accessibility"  value={98} color="#22c55e" />
            <MetricBar label="Best Practices" value={100} color="#22c55e" />
            <MetricBar label="AI Discovery"   value={90} color="#22c55e" />
          </div>
        </div>
      </div>

      <p className="text-[12px] text-text-tertiary text-center mt-4">
        Lighthouse + AEO readiness — representative of typical improvements
      </p>
    </div>
  );
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[12px] text-text-secondary leading-tight">{label}</span>
        <span className="text-[12px] font-semibold tabular-nums ml-2 shrink-0" style={{ color }}>
          {value}
        </span>
      </div>
      <div
        className="h-1.5 rounded-full"
        style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label}: ${value} out of 100`}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${value}%`,
            backgroundColor: color,
            transition: "width 700ms cubic-bezier(0.25, 0.1, 0.25, 1)",
          }}
        />
      </div>
    </div>
  );
}

export function TryForYourself() {
  return (
    <section
      aria-label="Try for yourself"
      data-theme="locked-dark"
      className="border-t border-edge py-24 md:py-32"
      style={{ backgroundColor: "#0F0F0F", borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <Reveal>
              <h2 className="text-[38px] md:text-[56px] font-semibold leading-[1.06] tracking-tight text-text-primary">
                Try it for yourself.
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <p className="mt-5 text-[18px] md:text-[20px] leading-[1.55] text-text-secondary">
                10-minute discovery. Then we&apos;ll build the right comparison.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-4 text-[16px] leading-[1.6] text-text-secondary max-w-[480px]">
                We review your current site, surface the highest-impact gaps,
                and show what a stronger foundation could look like.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-8">
                <Button variant="primary" size="lg" href="#demo">
                  Build Demo Site
                </Button>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <ul className="mt-8 space-y-3">
                {FEATURES.map((feature) => (
                  <li key={feature} className="flex gap-3 items-start">
                    <span
                      className="shrink-0 rounded-full bg-accent"
                      style={{ width: 6, height: 6, marginTop: 7, display: "block" }}
                      aria-hidden="true"
                    />
                    <span className="text-[15px] leading-[1.55] text-text-secondary">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <PerformanceComparison />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
