"use client";

import { useMemo, useState } from "react";
import { useInView } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Metric = {
  label: string;
  value: string;
  bar?: number;
  barColor?: string;
  valueColor: string;
};

const BEFORE: Metric[] = [
  {
    label: "Performance",
    value: "38",
    bar: 38,
    barColor: "#ef4444",
    valueColor: "#ef4444",
  },
  {
    label: "SEO",
    value: "52",
    bar: 52,
    barColor: "#f59e0b",
    valueColor: "#f59e0b",
  },
  { label: "LCP", value: "4.2s", valueColor: "#ef4444" },
  { label: "Average load time", value: "3.8s", valueColor: "#ef4444" },
];

const AFTER: Metric[] = [
  {
    label: "Performance",
    value: "97",
    bar: 97,
    barColor: "#22c55e",
    valueColor: "#22c55e",
  },
  {
    label: "SEO",
    value: "98",
    bar: 98,
    barColor: "#22c55e",
    valueColor: "#22c55e",
  },
  { label: "LCP", value: "0.8s", valueColor: "#22c55e" },
  { label: "Average load time", value: "0.6s", valueColor: "#22c55e" },
];

const BAR_EASE = "cubic-bezier(0.25, 0.1, 0.25, 1)";

function MetricRows({
  metrics,
  animate,
  delayBase,
}: {
  metrics: Metric[];
  animate: boolean;
  delayBase: number;
}) {
  let barIndex = 0;

  return (
    <div className="p-6 space-y-4">
      {metrics.map((m, i) => {
        const rowDelay = delayBase + 280 + i * 55;
        const isBar = m.bar != null && m.barColor;

        if (isBar) {
          const bi = barIndex++;
          const barDelay = delayBase + 380 + bi * 75;
          return (
            <div key={m.label}>
              <div
                className="flex items-center justify-between transition-[opacity,transform] duration-500"
                style={{
                  opacity: animate ? 1 : 0,
                  transform: animate ? "translateY(0)" : "translateY(6px)",
                  transitionDelay: animate ? `${rowDelay}ms` : "0ms",
                  transitionTimingFunction: BAR_EASE,
                }}
              >
                <span className="text-[13px] text-text-tertiary">{m.label}</span>
                <span
                  className="text-[13px] font-mono tabular-nums"
                  style={{ color: m.valueColor }}
                >
                  {m.value}
                </span>
              </div>
              <div
                className="mt-2 h-1.5 rounded-full overflow-hidden bg-[color-mix(in_srgb,var(--text-primary)_11%,transparent)]"
                aria-hidden
              >
                <div
                  className="h-full rounded-full will-change-[width]"
                  style={{
                    width: animate ? `${m.bar}%` : "0%",
                    backgroundColor: m.barColor,
                    transition: `width 950ms ${BAR_EASE}`,
                    transitionDelay: animate ? `${barDelay}ms` : "0ms",
                  }}
                />
              </div>
            </div>
          );
        }

        return (
          <div
            key={m.label}
            className="flex items-center justify-between pt-2 transition-[opacity,transform] duration-500"
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? "translateY(0)" : "translateY(6px)",
              transitionDelay: animate ? `${rowDelay}ms` : "0ms",
              transitionTimingFunction: BAR_EASE,
            }}
          >
            <span className="text-[13px] text-text-tertiary">{m.label}</span>
            <span
              className="text-[13px] font-mono tabular-nums"
              style={{ color: m.valueColor }}
            >
              {m.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ColumnShell({
  children,
  className,
  animate,
  delayBase,
}: {
  children: React.ReactNode;
  className?: string;
  animate: boolean;
  delayBase: number;
}) {
  return (
    <div
      className={cn(
        "transition-[opacity,transform] duration-[720ms]",
        className
      )}
      style={{
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(20px)",
        transitionDelay: animate ? `${delayBase}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {children}
    </div>
  );
}

export function BuildShowcase() {
  const inViewOptions = useMemo<IntersectionObserverInit>(
    () => ({ rootMargin: "0px 0px -12% 0px" }),
    []
  );
  const { ref, isInView } = useInView(inViewOptions);
  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const animate = reduceMotion || isInView;

  return (
    <section aria-label="Build showcase" className="theme-dark py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div
          ref={ref}
          className="relative rounded-2xl overflow-hidden border border-edge-resolved bg-surface-resolved"
        >
          <div className="grid md:grid-cols-2">
            <ColumnShell
              className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-edge-resolved"
              animate={animate}
              delayBase={reduceMotion ? 0 : 0}
            >
              <span className="inline-block text-[11px] font-medium tracking-[0.08em] uppercase text-text-tertiary rounded-full border border-edge-resolved px-3 py-1 mb-8">
                BEFORE
              </span>
              <div className="rounded-xl overflow-hidden bg-[var(--color-surface-raised)]">
                <MetricRows
                  metrics={BEFORE}
                  animate={animate}
                  delayBase={reduceMotion ? 0 : 0}
                />
              </div>
            </ColumnShell>

            <ColumnShell
              className="p-8 md:p-12"
              animate={animate}
              delayBase={reduceMotion ? 0 : 90}
            >
              <span className="inline-block text-[11px] font-medium tracking-[0.08em] uppercase text-accent rounded-full border border-accent/30 px-3 py-1 mb-8">
                AFTER REBASE
              </span>
              <div className="rounded-xl overflow-hidden bg-[var(--color-surface-raised)]">
                <MetricRows
                  metrics={AFTER}
                  animate={animate}
                  delayBase={reduceMotion ? 0 : 90}
                />
              </div>
            </ColumnShell>
          </div>
        </div>
      </div>
    </section>
  );
}
