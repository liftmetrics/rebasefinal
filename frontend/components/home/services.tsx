"use client";

import { Reveal } from "@/components/ui/reveal";

const SERVICES = [
  {
    number: "01",
    title: "Strategy",
    description:
      "Map the highest-impact opportunities across visibility, conversion, and infrastructure.",
    href: "/build",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Performance-first websites and systems designed to rank, convert, and scale.",
    href: "/build",
  },
  {
    number: "03",
    title: "Growth",
    description:
      "Compounding systems for discovery, conversion, and measurable performance.",
    href: "/growth",
  },
];

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 12L12 4M12 4H6M12 4V10"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const APPLE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function Services() {
  return (
    <section aria-label="Our services" className="theme-dark py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">

        <Reveal>
          <p className="services-label-idle font-mono text-[13px] tracking-[0.08em] uppercase mb-14">
            OUR SERVICES
          </p>
        </Reveal>

        <div className="divide-y divide-edge">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 60}>
              <a
                href={service.href}
                className="services-row group grid min-h-[112px] grid-cols-12 items-start gap-4 rounded-2xl px-4 py-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:-mx-4 md:gap-6 md:py-12"
              >
                {/* Step number */}
                <div className="col-span-2 md:col-span-1">
                  <span className="font-mono text-[13px] text-text-tertiary">
                    {service.number}
                  </span>
                </div>

                {/* Title */}
                <div className="col-span-8 md:col-span-4">
                  <h3
                    data-service-title
                    className="text-[28px] md:text-[36px] font-semibold tracking-tight leading-[1.1] text-text-primary"
                  >
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <div className="col-span-12 md:col-span-6">
                  <p className="text-[16px] md:text-[17px] leading-[1.6] text-text-secondary max-w-[480px]">
                    {service.description}
                  </p>
                </div>

                {/* Arrow */}
                <div
                  data-service-arrow
                  className="col-span-2 md:col-span-1 flex justify-end pt-1 text-text-tertiary"
                >
                  <ArrowIcon />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Enterprise Advisory strip */}
        <Reveal delay={240}>
          <div className="mt-12 pt-10 border-t border-edge">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-2">
                  ENTERPRISE
                </p>
                <h3 className="text-[22px] md:text-[26px] font-semibold tracking-tight text-text-primary">
                  Advisory
                </h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-text-secondary max-w-[480px]">
                  Senior expertise embedded in your team for AI strategy and
                  growth operations.
                </p>
              </div>

              {/* Connect CTA — larger, vertically centered in the row */}
              <a
                href="/contact"
                className="inline-flex items-center gap-2.5 font-medium text-text-secondary shrink-0 self-center hover:text-accent"
                style={{
                  fontSize: "17px",
                  transition: `color 360ms ${APPLE}, transform 360ms ${APPLE}`,
                }}
              >
                Connect
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 12L12 4M12 4H6M12 4V10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
