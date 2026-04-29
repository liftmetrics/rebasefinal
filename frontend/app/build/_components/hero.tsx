import { Button } from "@/components/ui/button";
import { BuildHeroAtmosphere } from "./build-hero-atmosphere";
import { Reveal } from "@/components/ui/reveal";

export function BuildHero() {
  return (
    <section
      aria-label="Build — Introduction"
      className="home-hero-section theme-dark relative overflow-hidden bg-dark pt-40 pb-24 md:pt-52 md:pb-36"
    >
      <BuildHeroAtmosphere />
      <div className="home-hero-foreground relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-1.5 mb-8">
            <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-[13px] font-medium text-text-secondary">Build</span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <h1 className="max-w-[860px] text-[44px] font-bold leading-[1.04] tracking-tight text-text-primary md:text-[72px] md:leading-[0.96] lg:text-[82px]">
            Websites built to perform.
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-7 max-w-[540px] text-[19px] leading-[1.5] text-text-secondary md:text-[22px]">
            Fast, structured, AI-ready foundations that search engines
            and humans trust.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" href="/contact">
              Start a Project
            </Button>
            <Button variant="secondary" size="lg" href="#capabilities">
              Capabilities
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
