import { Reveal } from "@/components/ui/reveal";

const PROOF_POINTS = [
  {
    metric: "92%",
    context: "reduction in in-market CPM",
    client: "Audi Canada",
    project: "SQ5 launch",
  },
  {
    metric: "172",
    context: "units sold in under 4 months",
    client: "Highstreet",
    project: "Lakeview Terrace",
  },
  {
    metric: "40%",
    context: "reduction in qualified CAC",
    client: "HeroX",
    project: "Platform growth system",
  },
  {
    metric: "12×",
    context: "ROAS on acquisition campaigns",
    client: "PowerDot",
    project: "Now Therabody",
  },
];

export function Proof() {
  return (
    <section aria-label="Proof" className="theme-dark py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            RESULTS
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-[36px] md:text-[48px] font-semibold leading-[1.06] tracking-tight text-text-primary max-w-[600px]">
            Numbers from real engagements.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-5 text-[17px] leading-[1.6] text-text-secondary max-w-[480px]">
            We don&apos;t approximate metrics. These outcomes are directly
            attributed and independently verifiable.
          </p>
        </Reveal>

        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROOF_POINTS.map((p, i) => (
            <Reveal key={p.client} delay={120 + i * 60}>
              <div className="rounded-2xl border border-edge bg-surface p-6 md:p-7 h-full flex flex-col">
                <p className="text-[40px] md:text-[48px] font-bold tracking-tight leading-none text-text-primary">
                  {p.metric}
                </p>
                <p className="mt-3 text-[14px] leading-[1.55] text-text-secondary flex-1">
                  {p.context}
                </p>
                <div className="mt-6 pt-4 border-t border-edge">
                  <p className="text-[14px] font-medium text-text-primary">
                    {p.client}
                  </p>
                  <p className="text-[12px] text-text-tertiary mt-0.5">
                    {p.project}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
