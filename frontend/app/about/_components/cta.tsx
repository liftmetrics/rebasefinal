import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function AboutCTA() {
  return (
    <section
      aria-label="Get started"
      data-theme="locked-dark"
      className="py-24 md:py-32"
      style={{
        backgroundColor: "#0A0A0A",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        backgroundPosition: "center center",
      }}
    >
      <div className="mx-auto max-w-[720px] px-6 lg:px-8 text-center">
        <Reveal>
          <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary">
            Ready to build a stronger foundation?
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="mt-5 text-[17px] md:text-[19px] leading-[1.55] text-text-secondary max-w-[480px] mx-auto">
            Start with a quick demo. We&apos;ll show you what
            a better system looks like.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button variant="primary" size="lg" href="/contact">
              Book a demo
            </Button>
            <Button variant="secondary" size="lg" href="/build">
              See What We Build
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
