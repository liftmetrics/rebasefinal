"use client";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const PROCESS_BLOCKS = [
  {
    number: "01",
    title: "Strategy",
    description:
      "We learn your business and map the highest-impact opportunities across SEO and AI visibility.",
    icon: "search",
    gradient: "from-[#5B5BD6]/20 via-[#7B6FED]/12 to-transparent",
  },
  {
    number: "02",
    title: "Build",
    description:
      "We define your voice, then build custom AI workflows with human oversight that scale quality.",
    icon: "workflow",
    gradient: "from-[#5B5BD6]/30 via-[#7B6FED]/18 to-transparent",
    featured: true,
  },
  {
    number: "03",
    title: "Growth",
    description:
      "Improve discoverability, conversion, and measurable performance compounding over time.",
    icon: "chart",
    gradient: "from-[#5B5BD6]/20 via-[#7B6FED]/12 to-transparent",
  },
  {
    number: "04",
    title: "Advisory",
    description:
      "Senior expertise embedded in your team for enterprise AI strategy and execution.",
    icon: "compass",
    gradient: "from-[#5B5BD6]/20 via-[#7B6FED]/12 to-transparent",
  },
];

const APPLE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

function ProcessIcon({ icon }: { icon: string }) {
  const size = 20;
  const icons: Record<string, React.ReactNode> = {
    search: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    ),
    workflow: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v6m0 6v6M3 12h6m6 0h6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    chart: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20h18M6 16V8m5 8V4m5 12v-5" />
      </svg>
    ),
    compass: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88" fill="currentColor" fillOpacity="0.15" />
      </svg>
    ),
  };
  return <span className="text-accent">{icons[icon]}</span>;
}

export function ProcessGrid() {
  return (
    <section
      aria-label="Our process"
      className="theme-dark pb-24 md:pb-32 pt-4 md:pt-6"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROCESS_BLOCKS.map((block, i) => (
            <Reveal key={block.title} delay={i * 80}>
              <div
                data-theme="locked-dark"
                className={cn(
                  "group relative rounded-2xl overflow-hidden flex flex-col",
                  "border border-edge bg-surface",
                  "hover:-translate-y-1",
                  "hover:border-[rgba(91,91,214,0.28)]",
                  "hover:shadow-[0_8px_40px_rgba(91,91,214,0.09)]"
                )}
                style={{
                  height: 385,
                  transition: `transform 620ms ${APPLE}, box-shadow 620ms ${APPLE}, border-color 620ms ${APPLE}`,
                }}
              >
                {/* Visual placeholder area */}
                <div className="relative flex-1 min-h-0 overflow-hidden">
                  <div className={cn(
                    "absolute inset-0 bg-gradient-to-b",
                    block.gradient,
                    block.featured ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                  )}
                    style={{ transition: `opacity 620ms ${APPLE}` }}
                  />
                  <div
                    className="absolute top-0 left-0 right-0 h-[1px]"
                    style={{ background: "linear-gradient(to right, transparent, var(--color-edge-strong), transparent)" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{
                        border: "1px solid var(--color-edge-strong)",
                        background: "var(--color-surface-raised)",
                        transition: `transform 550ms ${APPLE}`,
                      }}
                    >
                      <div
                        className="ml-0.5"
                        style={{
                          width: 0,
                          height: 0,
                          borderTop: "5px solid transparent",
                          borderBottom: "5px solid transparent",
                          borderLeft: "8px solid rgba(255,255,255,0.40)",
                        }}
                      />
                    </div>
                  </div>
                  {block.featured && (
                    <div
                      className="absolute bottom-0 left-[10%] right-[10%] h-px"
                      style={{ background: "linear-gradient(to right, transparent, rgba(91,91,214,0.45), transparent)" }}
                    />
                  )}
                </div>

                {/* Card content */}
                <div className="p-5 pb-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <ProcessIcon icon={block.icon} />
                    <h3 className="text-[18px] font-semibold tracking-tight text-text-primary">
                      {block.title}
                    </h3>
                  </div>
                  <p className="text-[14px] leading-[1.6] text-text-secondary">
                    {block.description}
                  </p>
                </div>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(ellipse at 50% 0%, rgba(91,91,214,0.05) 0%, transparent 65%)",
                    transition: `opacity 620ms ${APPLE}`,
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
