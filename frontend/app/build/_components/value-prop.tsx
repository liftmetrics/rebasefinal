import { Reveal } from "@/components/ui/reveal";

const METRICS = [
  { value: "97+", label: "Lighthouse performance score" },
  { value: "<1s", label: "Time to interactive" },
  { value: "100", label: "Best practices score" },
  { value: "90+", label: "AI discoverability index" },
];

export function BuildValueProp() {
  return (
    <section
      aria-label="Why Build with Rebase"
      className="theme-dark border-y border-edge py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-start">
          <div>
            <Reveal>
              <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
                WHY IT MATTERS
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary">
                Speed is a signal. Structure is a strategy.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-[18px] md:text-[20px] leading-[1.55] text-text-secondary max-w-[520px]">
                Search engines and AI assistants prioritize fast, well-structured
                sites. Visitors convert more on experiences that feel instant and
                intentional. We build for both.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {METRICS.map((m, i) => (
              <Reveal key={m.label} delay={80 + i * 60}>
                <div className="rounded-2xl border border-edge bg-surface p-6 md:p-7">
                  <p className="text-[40px] md:text-[48px] font-bold tracking-tight leading-none text-text-primary">
                    {m.value}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.5] text-text-secondary">
                    {m.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
