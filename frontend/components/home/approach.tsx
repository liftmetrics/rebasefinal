import { Reveal } from "@/components/ui/reveal";

export function Approach() {
  return (
    <section
      aria-label="Our approach"
      className="theme-dark pt-28 md:pt-36 pb-6 md:pb-8"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[740px]">
          <Reveal>
            <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
              OUR APPROACH
            </p>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="text-[40px] md:text-[60px] font-semibold leading-[1.04] tracking-tight text-text-primary">
              A stronger foundation
              <br className="hidden md:block" /> for growth.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-[18px] md:text-[20px] leading-[1.55] text-text-secondary max-w-[540px]">
              Fast websites, cleaner systems, and search-ready infrastructure
              that helps companies get found and convert better.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
