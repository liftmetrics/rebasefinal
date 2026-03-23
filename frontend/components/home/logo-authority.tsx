import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/ui/marquee";

const COMPANIES = [
  "AUDI CANADA",
  "OURA",
  "HEROX",
  "HIGHSTREET",
  "RUGBY CANADA",
  "KAWASAKI",
  "THERABODY",
];

function LogoText({ name }: { name: string }) {
  return (
    <span className="text-[15px] md:text-[16px] font-medium tracking-[0.12em] text-text-secondary select-none whitespace-nowrap">
      {name}
    </span>
  );
}

export function LogoAuthority() {
  return (
    <section
      aria-label="Companies we have worked with"
      className="theme-dark border-y border-edge py-14 md:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8 mb-8">
        <Reveal>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary">
            COMPANIES WE&apos;VE WORKED WITH
          </p>
        </Reveal>
        <Reveal delay={60}>
          <p className="mt-3 text-[17px] leading-[1.5] text-text-secondary">
            Trusted by teams that compete at scale.
          </p>
        </Reveal>
      </div>

      <Reveal delay={120}>
        <div aria-hidden="true">
          <Marquee className="py-2">
            {COMPANIES.map((name) => (
              <LogoText key={name} name={name} />
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
