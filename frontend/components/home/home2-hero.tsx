import { Button } from "@/components/ui/button";
import { Home2GsapAtmosphere } from "@/components/home/home2-gsap-atmosphere";
import { Reveal } from "@/components/ui/reveal";

export function Home2Hero() {
  return (
    <section
      aria-label="Home 2 Introduction"
      className="home-hero-section hp-glass theme-dark relative overflow-hidden bg-dark pt-32 pb-20 sm:pt-36 md:pt-52 md:pb-36"
    >
      <Home2GsapAtmosphere particles />
      <div className="home-hero-foreground relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-edge bg-[rgba(255,255,255,0.035)] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-[14px]">
            <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-[13px] font-medium text-text-secondary">
              Growth Systems Operator
            </span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <h1 className="max-w-[900px] text-[clamp(2.75rem,14vw,4.4rem)] font-bold leading-[1.02] tracking-tight text-text-primary md:text-[72px] md:leading-[0.96] lg:text-[82px]">
            Get the AI Advantage <br />
            <span className="font-normal">in Your Business</span>
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-6 max-w-[720px] text-[18px] leading-[1.6] text-text-secondary md:mt-7 md:text-[22px] md:leading-[1.5]">
            Expert strategy, websites, custom apps, and AI growth systems that
            help your business rank in AI search, attract better leads, and
            scale growth.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-9 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <Button variant="primary" size="lg" href="/contact" className="w-full sm:w-auto">
              Book a demo
            </Button>
            <Button variant="secondary" size="lg" href="/build" className="w-full sm:w-auto">
              See Our Work
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
