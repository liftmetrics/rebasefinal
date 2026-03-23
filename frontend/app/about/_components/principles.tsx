import { Reveal } from "@/components/ui/reveal";

const PRINCIPLES = [
  {
    number: "01",
    title: "Operator, not entertainer",
    body: "Nothing is trendy for its own sake. Every decision is tied to outcomes — performance, revenue, or compounding advantage.",
  },
  {
    number: "02",
    title: "Premium restraint",
    body: "Less color, fewer flourishes, tighter hierarchy. Quality shows through precision and discipline, not volume.",
  },
  {
    number: "03",
    title: "Performance as aesthetic",
    body: "Our sites look fast because they are fast. Speed, structure, and engineering clarity are the design language.",
  },
  {
    number: "04",
    title: "Commercial sharpness",
    body: "Every section, every page, every system we build is connected to a measurable business outcome. No decorative filler.",
  },
];

export function Principles() {
  return (
    <section aria-label="Principles" className="theme-dark py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left column — headline */}
          <div className="md:col-span-5">
            <Reveal>
              <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
                PRINCIPLES
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-[36px] md:text-[48px] font-semibold leading-[1.06] tracking-tight text-text-primary">
                How we think about the work.
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-5 text-[17px] leading-[1.6] text-text-secondary max-w-[400px]">
                These aren&apos;t values on a wall. They&apos;re operational
                filters we use to make every design, engineering, and strategy
                decision.
              </p>
            </Reveal>
          </div>

          {/* Right column — principles grid */}
          <div className="md:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRINCIPLES.map((p, i) => (
                <Reveal key={p.title} delay={80 + i * 60}>
                  <div className="rounded-2xl border border-edge bg-surface p-6 md:p-7 h-full flex flex-col">
                    <span className="font-mono text-[13px] text-accent mb-4">
                      {p.number}
                    </span>
                    <h3 className="text-[18px] md:text-[20px] font-semibold tracking-tight text-text-primary mb-3">
                      {p.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-text-secondary flex-1">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
