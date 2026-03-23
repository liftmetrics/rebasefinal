"use client";

import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  {
    number: "01",
    title: "Website Architecture",
    description:
      "Custom-built sites on Next.js or modern frameworks — structured for performance, SEO, and AI discoverability from day one.",
    details: [
      "Server-side rendering & static generation",
      "Semantic HTML and structured data",
      "Mobile-first responsive builds",
    ],
  },
  {
    number: "02",
    title: "Performance Engineering",
    description:
      "Sub-second load times, optimized Core Web Vitals, and infrastructure tuned for how search engines and AI systems crawl and rank.",
    details: [
      "Core Web Vitals optimization",
      "Image and asset pipeline",
      "Edge caching and CDN strategy",
    ],
  },
  {
    number: "03",
    title: "Systems & Tooling",
    description:
      "CMS integrations, internal dashboards, and supporting applications that streamline operations and reduce manual overhead.",
    details: [
      "Headless CMS integration",
      "API and data layer architecture",
      "Workflow automation tooling",
    ],
  },
  {
    number: "04",
    title: "AI & Search Readiness",
    description:
      "Structured content, schema markup, and answer-optimized architecture so your site surfaces in AI and traditional search results.",
    details: [
      "Schema.org and JSON-LD markup",
      "AEO and GEO optimization",
      "Content structure for AI extraction",
    ],
  },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function BuildCapabilities() {
  return (
    <section
      id="capabilities"
      aria-label="Capabilities"
      className="theme-dark py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Left — heading */}
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
                CAPABILITIES
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-[36px] md:text-[48px] font-semibold leading-[1.06] tracking-tight text-text-primary">
                Everything you need to ship a stronger foundation.
              </h2>
            </Reveal>
          </div>

          {/* Right — 2×2 card grid */}
          <div className="md:col-span-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {CAPABILITIES.map((cap, i) => (
                <Reveal key={cap.title} delay={80 + i * 60}>
                  <div
                    className={cn(
                      "rounded-2xl border border-edge bg-surface p-6 md:p-7 h-full flex flex-col",
                      "hover:border-[rgba(91,91,214,0.28)]",
                      "hover:shadow-[0_8px_40px_rgba(91,91,214,0.06)]"
                    )}
                    style={{
                      transition: `border-color 500ms ${EASE}, box-shadow 500ms ${EASE}`,
                    }}
                  >
                    <span className="font-mono text-[13px] text-accent mb-5">
                      {cap.number}
                    </span>
                    <h3 className="text-[20px] md:text-[22px] font-semibold tracking-tight text-text-primary leading-tight mb-3">
                      {cap.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-text-secondary mb-5 flex-1">
                      {cap.description}
                    </p>
                    <ul className="space-y-2 pt-4 border-t border-edge">
                      {cap.details.map((d) => (
                        <li key={d} className="flex gap-2 items-start">
                          <span
                            className="shrink-0 rounded-full bg-accent mt-[6px]"
                            style={{
                              width: 4,
                              height: 4,
                              display: "block",
                            }}
                            aria-hidden="true"
                          />
                          <span className="text-[13px] leading-[1.5] text-text-tertiary">
                            {d}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
