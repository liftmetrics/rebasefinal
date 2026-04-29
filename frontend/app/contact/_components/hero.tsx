import { HomeHeroAtmosphere } from "@/components/home/home-hero-atmosphere";
import { Reveal } from "@/components/ui/reveal";

export function ContactHero() {
  return (
    <section
      aria-label="Contact — Introduction"
      className="home-hero-section theme-dark relative overflow-hidden bg-dark pt-40 pb-16 md:pt-52 md:pb-20"
    >
      <HomeHeroAtmosphere variant="contact" />
      <div className="home-hero-foreground relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-1.5 mb-8">
            <span className="block w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[13px] font-medium text-text-secondary">
              Contact
            </span>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <h1 className="text-[44px] md:text-[72px] lg:text-[82px] font-bold leading-[1.04] md:leading-[0.96] tracking-tight text-text-primary max-w-[780px]">
            Let&apos;s build something together.
          </h1>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-7 text-[19px] md:text-[22px] leading-[1.5] text-text-secondary max-w-[540px]">
            Start with a conversation. Tell us about your project and we&apos;ll
            get back to you within one business day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
