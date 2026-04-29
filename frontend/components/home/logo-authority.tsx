import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Marquee } from "@/components/ui/marquee";

/** Optional slug → `/case-studies/[slug]` (featured Results clients + Therabody/PowerDot, Kawasaki → Covault). */
const LOGO_CLIENTS: { label: string; slug?: string }[] = [
  { label: "AUDI CANADA", slug: "audi-canada" },
  { label: "OURA", slug: "oura-ring" },
  { label: "HEROX", slug: "herox" },
  { label: "HIGHSTREET", slug: "lakeview-terrace" },
  { label: "RUGBY CANADA", slug: "rugby-canada" },
  { label: "KAWASAKI", slug: "covault-technology" },
  { label: "THERABODY", slug: "powerdot" },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

function LogoName({ label, slug }: { label: string; slug?: string }) {
  const className =
    "text-[15px] md:text-[16px] font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-[480ms]";

  if (slug) {
    return (
      <Link
        href={`/case-studies/${slug}`}
        className={`${className} text-text-secondary hover:text-accent focus-visible:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] rounded-sm`}
        style={{ transitionTimingFunction: EASE }}
      >
        {label}
      </Link>
    );
  }

  return (
    <span className={`${className} text-text-secondary select-none`}>{label}</span>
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
        <div className="py-2">
          <Marquee>
            {LOGO_CLIENTS.map(({ label, slug }) => (
              <LogoName key={label} label={label} slug={slug} />
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
