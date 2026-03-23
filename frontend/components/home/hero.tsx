import { Button } from "@/components/ui/button";
import { HomeHeroAtmosphere } from "@/components/home/home-hero-atmosphere";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="home-hero-section theme-dark relative overflow-hidden bg-dark pt-40 pb-24 md:pt-52 md:pb-36"
    >
      <HomeHeroAtmosphere />
      <div className="home-hero-foreground relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">

        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-1.5 mb-8">
            <span className="block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[13px] font-medium text-text-secondary">
              Growth Systems Operator
            </span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <h1 className="text-[44px] md:text-[72px] lg:text-[82px] font-bold leading-[1.04] md:leading-[0.96] tracking-tight text-text-primary max-w-[860px]">
            AI-native performance that scales revenue.
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-7 text-[19px] md:text-[22px] leading-[1.5] text-text-secondary max-w-[560px]">
            Win AI search. Own more mindshare. Build a faster, stronger
            foundation for growth.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" href="#contact">
              Book Call
            </Button>
            <Button variant="secondary" size="lg" href="#demo">
              Build Demo Site
            </Button>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-20 text-[15px] leading-[1.6] text-text-tertiary max-w-[480px] border-l border-edge pl-4">
            Websites, systems, and growth infrastructure built for how modern
            buyers find and choose.
          </p>
        </Reveal>

      </div>
    </section>
  );
}
