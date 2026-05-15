"use client";

import { Reveal } from "@/components/ui/reveal";

const PROCESS_BLOCKS = [
  {
    number: "01",
    title: "Strategy",
    description:
      "We map the highest-impact opportunities across SEO, AI visibility, and conversion.",
    icon: "search",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Performance-first websites and systems, shipped fast and structured to rank.",
    icon: "workflow",
  },
  {
    number: "03",
    title: "Growth",
    description:
      "Compounding systems for discovery, conversion, and measurable performance over time.",
    icon: "chart",
  },
  {
    number: "04",
    title: "Advisory",
    description:
      "Senior expertise embedded in your team for AI strategy and growth operations.",
    icon: "compass",
  },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

function ProcessIcon({ icon }: { icon: string }) {
  const size = 22;
  const icons: Record<string, React.ReactNode> = {
    search: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    workflow: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M17.5 14v7M14 17.5h7" />
      </svg>
    ),
    chart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 16l4-6 4 3 5-7" />
      </svg>
    ),
    compass: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88" fill="currentColor" fillOpacity="0.2" />
      </svg>
    ),
  };
  return <>{icons[icon]}</>;
}

export function ProcessGrid() {
  return (
    <section
      aria-label="Our process"
      data-theme="locked-dark"
      className="py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="mb-14 max-w-[680px] md:mb-18">
          <Reveal>
            <p className="mb-5 font-mono text-[13px] uppercase tracking-[0.08em] text-text-tertiary">
              HOW WE WORK
            </p>
          </Reveal>
          <Reveal delay={40}>
            <h2 className="text-[36px] font-semibold leading-[1.06] tracking-tight text-text-primary md:text-[52px]">
              A stronger foundation for growth.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="mt-5 max-w-[560px] text-[17px] leading-[1.65] text-text-secondary md:text-[18px]">
              A layered operating system for visibility, performance, and conversion,
              designed to compound without adding noise.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_BLOCKS.map((block, i) => (
            <Reveal key={block.title} delay={80 + i * 60}>
              <div
                className="process-glass-card group relative flex h-full min-h-[236px] flex-col overflow-hidden rounded-2xl p-7"
                style={{
                  transition: `transform 360ms ${EASE}, box-shadow 360ms ${EASE}, border-color 360ms ${EASE}`,
                }}
              >
                {/* Top highlight edge — signature glass effect */}
                <div
                  className="absolute inset-x-0 top-0 h-px pointer-events-none"
                  style={{
                    background: "linear-gradient(to right, transparent 10%, rgba(255,255,255,0.12) 50%, transparent 90%)",
                  }}
                />

                {/* Ghost number watermark */}
                <span
                  className="absolute right-5 top-4 font-mono text-[48px] font-bold leading-none select-none pointer-events-none"
                  style={{ color: "rgba(255,255,255,0.04)" }}
                  aria-hidden="true"
                >
                  {block.number}
                </span>

                {/* Icon */}
                <div className="mb-8">
                  <div
                    className="process-icon-shell flex h-11 w-11 items-center justify-center rounded-xl text-accent"
                    style={{
                      background: "linear-gradient(145deg, rgba(91,91,214,0.20) 0%, rgba(91,91,214,0.08) 100%)",
                      border: "1px solid rgba(91,91,214,0.24)",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 0 12px rgba(91,91,214,0.12)",
                    }}
                  >
                    <ProcessIcon icon={block.icon} />
                  </div>
                </div>

                <h3 className="text-[20px] font-semibold tracking-tight text-text-primary leading-tight mb-3">
                  {block.title}
                </h3>
                <p className="text-[14px] leading-[1.65] text-text-secondary flex-1">
                  {block.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 inset-x-0 h-px pointer-events-none"
                  style={{
                    background: "linear-gradient(to right, transparent 15%, rgba(91,91,214,0.22) 50%, transparent 85%)",
                  }}
                />

                {/* Hover accent glow overlay */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(91,91,214,0.09) 0%, transparent 70%)",
                    transition: `opacity 360ms ${EASE}`,
                  }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
