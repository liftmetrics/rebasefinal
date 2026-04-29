import { Reveal } from "@/components/ui/reveal";
import { MethodAtmosphere } from "./method-atmosphere";
import { MethodGrid } from "./method-grid";

const STEPS = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Diagnose the foundation",
    body: "We audit what exists — your site, your systems, your data — and surface where the highest leverage actually sits.",
    duration: "1–2 weeks",
  },
  {
    number: "02",
    label: "BUILD",
    title: "Ship faster infrastructure",
    body: "Performance-first websites, supporting systems, and AI-ready architecture — built to rank, convert, and scale.",
    duration: "4–8 weeks",
  },
  {
    number: "03",
    label: "GROW",
    title: "Compound the advantage",
    body: "Discoverability, conversion, and measurement systems that improve every month — reducing ad dependency over time.",
    duration: "Ongoing",
  },
];

export function Method() {
  return (
    <section
      aria-label="The Rebase method"
      data-theme="locked-dark"
      className="method-glass relative overflow-hidden py-24 md:py-32"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      {/* Evolving warm-to-cool atmospheric background */}
      <MethodAtmosphere />

      {/* Canvas grid with Gaussian magnetic cursor attraction */}
      <MethodGrid />

      <div className="relative z-[15] mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[640px] mb-16 md:mb-20">
          <Reveal>
            <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
              THE REBASE METHOD
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary">
              Three phases. One compounding system.
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.label} delay={i * 80}>
              <div className="rounded-2xl border border-edge bg-[#111111] p-7 md:p-8 h-full flex flex-col">
                {/* Top row: number + duration pill */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[13px] text-accent">
                    {step.number}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.06em] text-text-tertiary rounded-full border border-edge px-3 py-1">
                    {step.duration}
                  </span>
                </div>

                {/* Label */}
                <p className="font-mono text-[12px] tracking-[0.08em] uppercase text-text-tertiary mb-3">
                  {step.label}
                </p>

                {/* Title */}
                <h3 className="text-[22px] md:text-[26px] font-semibold tracking-tight text-text-primary leading-tight mb-4">
                  {step.title}
                </h3>

                {/* Body */}
                <p className="text-[15px] leading-[1.6] text-text-secondary flex-1">
                  {step.body}
                </p>

                {/* Subtle divider line at the bottom */}
                <div
                  className="mt-8 h-px w-full"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
