"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqBlockProps {
  items: FaqItem[];
  className?: string;
}

export function FaqBlock({ items, className }: FaqBlockProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!items?.length) return null;

  return (
    <section className={cn("mt-12 border-t border-edge pt-10", className)}>
      <h2 className="mb-6 text-2xl font-medium tracking-tight text-text-primary md:text-3xl">
        Frequently asked questions
      </h2>
      <dl className="divide-y divide-edge">
        {items.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="py-5">
              <dt>
                <button
                  type="button"
                  className="flex w-full items-start justify-between text-left"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="text-[17px] font-medium leading-snug text-text-primary pr-4">
                    {item.question}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-text-tertiary transition-transform duration-300",
                      isOpen && "rotate-45"
                    )}
                    aria-hidden
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M7 1v12M1 7h12" />
                    </svg>
                  </span>
                </button>
              </dt>
              <dd
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 text-[15px] leading-relaxed text-text-secondary pr-10">
                    {item.answer}
                  </p>
                </div>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
