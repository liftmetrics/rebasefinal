import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function BuildCTA() {
  return (
    <section
      aria-label="Get started with Build"
      data-theme="locked-dark"
      className="border-t border-edge py-24 md:py-32"
      style={{
        backgroundColor: "#0A0A0A",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <Reveal>
            <h2 className="text-[38px] font-semibold leading-[1.06] tracking-tight text-text-primary md:text-[56px]">
              Ready to ship something solid?
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-[1.55] text-text-secondary md:text-[20px]">
              Tell us what you&apos;re building — we&apos;ll map scope, stack, and a
              path to launch that matches your growth goals.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" size="lg" href="/contact">
                Book a demo
              </Button>
              <Button variant="secondary" size="lg" href="/growth">
                Explore growth
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
