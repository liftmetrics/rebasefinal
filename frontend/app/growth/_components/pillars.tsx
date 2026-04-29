import { Reveal } from "@/components/ui/reveal";
import { GrowthSystemOuraCards } from "./growth-system-oura-cards";

export function GrowthPillars() {
  return (
    <section
      id="pillars"
      aria-label="Growth systems"
      data-theme="locked-dark"
      className="py-24 md:py-32"
      style={{
        backgroundColor: "#0A0A0A",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 mb-12 md:mb-16">
        <Reveal>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            GROWTH SYSTEMS
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary max-w-[720px]">
            Four systems. One compounding engine.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-5 text-[17px] md:text-[19px] leading-[1.55] text-text-secondary max-w-[560px]">
            Each system reinforces the next. Click any card to see how it works.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto max-w-[1480px] px-0 xl:px-8">
        <Reveal delay={120}>
          <GrowthSystemOuraCards />
        </Reveal>
      </div>
    </section>
  );
}
