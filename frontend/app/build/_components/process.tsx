"use client";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    duration: "Week 1",
    description:
      "We audit your current site, review analytics, map technical debt, and identify the highest-impact opportunities across performance, search, and AI readiness.",
  },
  {
    number: "02",
    title: "Architecture",
    duration: "Week 2",
    description:
      "We define the information architecture, content model, page structure, and technical stack — designed for speed, maintainability, and compounding SEO value.",
  },
  {
    number: "03",
    title: "Build",
    duration: "Weeks 3–6",
    description:
      "Development sprints with weekly reviews. Performance-first engineering with real-time Lighthouse and AI discoverability checks at every milestone.",
  },
  {
    number: "04",
    title: "Launch & Optimize",
    duration: "Week 7+",
    description:
      "Staged rollout, 301 redirect mapping, search console verification, and a 30-day performance review to ensure everything compounds as expected.",
  },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function BuildProcess() {
  return (
    <section
      aria-label="Our process"
      data-theme="locked-dark"
      className="border-y border-edge py-24 md:py-32"
      style={{
        backgroundColor: "#0F0F0F",
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
            PROCESS
          </p>
        </Reveal>
        <Reveal delay={60}>
          <h2 className="text-[36px] md:text-[52px] font-semibold leading-[1.06] tracking-tight text-text-primary max-w-[640px]">
            From audit to launch in weeks, not months.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-5 text-[18px] md:text-[20px] leading-[1.55] text-text-secondary max-w-[520px]">
            A structured, transparent process that moves fast without
            cutting corners.
          </p>
        </Reveal>

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={120 + i * 80}>
              <div
                className={cn(
                  "group relative rounded-2xl border border-edge bg-surface p-6 md:p-7 flex flex-col h-full",
                  "hover:-translate-y-1 hover:border-[rgba(91,91,214,0.28)]",
                  "hover:shadow-[0_8px_40px_rgba(91,91,214,0.09)]"
                )}
                style={{
                  transition: `transform 500ms ${EASE}, box-shadow 500ms ${EASE}, border-color 500ms ${EASE}`,
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[13px] text-accent">
                    {step.number}
                  </span>
                  <span className="text-[12px] font-medium tracking-[0.04em] text-text-tertiary rounded-full border border-edge px-3 py-1">
                    {step.duration}
                  </span>
                </div>
                <h3 className="text-[22px] font-semibold tracking-tight text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-text-secondary flex-1">
                  {step.description}
                </p>

                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%, rgba(91,91,214,0.05) 0%, transparent 65%)",
                    transition: `opacity 500ms ${EASE}`,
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
