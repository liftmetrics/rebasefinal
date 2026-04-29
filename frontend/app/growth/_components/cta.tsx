import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function GrowthCTA() {
  return (
    <section
      aria-label="Get started with Growth"
      data-theme="locked-dark"
      className="border-t border-edge py-24 md:py-32"
      style={{
        backgroundColor: "#0A0A0A",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[720px] mx-auto text-center">
          <Reveal>
            <h2 className="text-[38px] md:text-[56px] font-semibold leading-[1.06] tracking-tight text-text-primary">
              Ready to grow differently?
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-6 text-[18px] md:text-[20px] leading-[1.55] text-text-secondary mx-auto max-w-[520px]">
              Let&apos;s map the highest-impact growth opportunities for your
              business and build the system to capture them.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" size="lg" href="/contact">
                Book a demo
              </Button>
              <Button variant="secondary" size="lg" href="/build">
                Explore Build
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
