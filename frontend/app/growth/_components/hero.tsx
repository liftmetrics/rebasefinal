import { Button } from "@/components/ui/button";
import { HeroAccentHaze } from "@/components/ui/hero-accent-haze";
import { Reveal } from "@/components/ui/reveal";

export function GrowthHero() {
  return (
    <section
      aria-label="Growth — Introduction"
      className="theme-dark relative overflow-hidden pt-40 pb-24 md:pt-52 md:pb-36"
    >
      <HeroAccentHaze />
      <div className="relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-1.5 mb-8">
            <span className="block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[13px] font-medium text-text-secondary">
              Growth
            </span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <h1 className="text-[44px] md:text-[72px] lg:text-[82px] font-bold leading-[1.04] md:leading-[0.96] tracking-tight text-text-primary max-w-[860px]">
            Systems that compound revenue over time.
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-7 text-[19px] md:text-[22px] leading-[1.5] text-text-secondary max-w-[580px]">
            Discovery, conversion, and performance systems that improve
            every month — not just the month you launch.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" href="/contact">
              Start Growing
            </Button>
            <Button variant="secondary" size="lg" href="#pillars">
              See How It Works
            </Button>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-20 text-[15px] leading-[1.6] text-text-tertiary max-w-[480px] border-l border-edge pl-4">
            Reduce ad dependency. Improve organic discovery. Build a growth
            engine that gets stronger every quarter.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
