import { HomeHeroAtmosphere } from "@/components/home/home-hero-atmosphere";
import { Reveal } from "@/components/ui/reveal";

export function AboutHero() {
  return (
    <section
      aria-label="About Rebase"
      className="home-hero-section theme-dark relative overflow-hidden bg-dark pt-40 pb-20 md:pt-52 md:pb-28"
    >
      <HomeHeroAtmosphere variant="about" />
      <div className="home-hero-foreground relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-1.5 mb-8">
            <span className="block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[13px] font-medium text-text-secondary">
              About
            </span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <h1 className="text-[44px] md:text-[72px] lg:text-[78px] font-bold leading-[1.04] md:leading-[0.96] tracking-tight text-text-primary max-w-[820px]">
            We build what growth depends on.
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-7 text-[19px] md:text-[22px] leading-[1.5] text-text-secondary max-w-[560px]">
            Rebase is a growth systems operator. We design and build the
            digital infrastructure modern companies need to get found, convert,
            and scale.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <blockquote className="mt-20 max-w-[520px] border-l-2 border-accent/40 pl-5">
            <p className="text-[17px] md:text-[19px] leading-[1.55] text-text-secondary italic">
              &ldquo;Infrastructure over tactics. Systems over campaigns. That&apos;s
              the operating principle behind everything we build.&rdquo;
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
