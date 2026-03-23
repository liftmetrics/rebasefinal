"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";

const FAQS = [
  {
    q: "How quickly will we see results?",
    a: "Quick wins (technical fixes, conversion improvements) show impact in the first 4–6 weeks. Compounding organic growth typically becomes measurable by month 3 and accelerates from there.",
  },
  {
    q: "Do we need a new website first?",
    a: "Not necessarily. We can run growth programs on your existing site. But if the technical foundation is holding back performance, we'll recommend a Build engagement first — and the growth work will compound faster on a stronger base.",
  },
  {
    q: "What's the minimum engagement length?",
    a: "We recommend a 6-month commitment. Growth systems need time to compound. One-month experiments rarely produce sustainable results.",
  },
  {
    q: "How is this different from an agency retainer?",
    a: "We build systems, not dependencies. Every sprint delivers infrastructure you own — optimized pages, measurement frameworks, content engines. If we stop working together, the systems keep working for you.",
  },
  {
    q: "Can you work alongside our internal team?",
    a: "Absolutely. Most clients have internal marketing teams. We embed alongside them — providing senior strategy, execution support, and specialized expertise they don't have in-house.",
  },
];

const EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

export function GrowthFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-label="Frequently asked questions" className="theme-dark py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-[13px] tracking-[0.08em] uppercase text-text-tertiary mb-5">
                FAQ
              </p>
            </Reveal>
            <Reveal delay={60}>
              <h2 className="text-[36px] md:text-[44px] font-semibold leading-[1.08] tracking-tight text-text-primary">
                Common questions about Growth.
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div className="divide-y divide-edge">
              {FAQS.map((faq, i) => (
                <Reveal key={i} delay={i * 50}>
                  <div className="py-6 md:py-7">
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={open === i}
                    >
                      <span
                        className="text-[17px] md:text-[19px] font-medium leading-[1.4] text-text-primary"
                        style={{ transition: `color 300ms ${EASE}` }}
                      >
                        {faq.q}
                      </span>
                      <span
                        className="shrink-0 mt-1 w-6 h-6 flex items-center justify-center rounded-full border border-edge text-text-tertiary"
                        style={{
                          transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                          transition: `transform 300ms ${EASE}, border-color 300ms ${EASE}`,
                          borderColor:
                            open === i
                              ? "rgba(91,91,214,0.4)"
                              : "var(--color-edge)",
                        }}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        >
                          <path d="M6 1v10M1 6h10" />
                        </svg>
                      </span>
                    </button>
                    <div
                      className="overflow-hidden"
                      style={{
                        maxHeight: open === i ? "300px" : "0",
                        opacity: open === i ? 1 : 0,
                        transition: `max-height 400ms ${EASE}, opacity 300ms ${EASE}`,
                      }}
                    >
                      <p className="pt-4 text-[15px] md:text-[16px] leading-[1.65] text-text-secondary max-w-[600px]">
                        {faq.a}
                      </p>
                    </div>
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
