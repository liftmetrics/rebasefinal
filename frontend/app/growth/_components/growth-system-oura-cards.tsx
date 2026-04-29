"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";

/** Layout flex — closer to product cards: responsive, not theatrical. */
const T_DUR = "duration-[520ms]";
const T_REVEAL = "duration-[480ms]";
const EASE = "ease-[cubic-bezier(0.25,0.1,0.25,1)]";
const EASE_REVEAL = "ease-[cubic-bezier(0.33,1,0.68,1)]";
const EASE_FROST = "ease-[cubic-bezier(0.4,0,0.2,1)]";

const CARD_HOVER_DUR = "duration-[400ms]";
const CARD_HOVER_EASE = "ease-[cubic-bezier(0.25,0.1,0.25,1)]";

export type GrowthPillarCardData = {
  id: string;
  /** ALL CAPS system label — dominant identity in closed state */
  label: string;
  /** Single clean headline — primary copy in open state */
  headline: string;
  hook: string;
  supportLabel: string;
  supportPoints: readonly { label: string; detail: string }[];
  proofLine: string;
  atmosphere: string;
};

export const GROWTH_PILLAR_CARDS: GrowthPillarCardData[] = [
  {
    id: "assets",
    label: "BUILD ASSETS",
    headline: "Build the foundation for growth",
    hook: "Websites and systems engineered for performance — structured for search, conversion, and long-term scale.",
    supportLabel: "What's included",
    supportPoints: [
      {
        label: "Performance-first build",
        detail: "Sites and systems built for speed, conversion, and reliability.",
      },
      {
        label: "Structured for discovery",
        detail: "Architecture designed for search, answer engines, and scale.",
      },
      {
        label: "Built to last",
        detail: "Clean, maintainable code that grows with your business.",
      },
    ],
    proofLine:
      "Same performance standards across every build — fast, accessible, maintainable.",
    atmosphere:
      "radial-gradient(ellipse 65% 38% at 42% 0%, rgba(228,212,188,0.07) 0%, transparent 44%), radial-gradient(ellipse 90% 65% at 10% 55%, rgba(22,16,58,0.72) 0%, transparent 58%), radial-gradient(ellipse 55% 48% at 92% 88%, rgba(18,38,82,0.28) 0%, transparent 48%), linear-gradient(178deg, #0c0b15 0%, #080710 55%, #050408 100%)",
  },
  {
    id: "content",
    label: "CONTENT ENGINE",
    headline: "Turn strategy into consistent output",
    hook: "Capture your positioning and expertise. Use AI to produce aligned content at scale — without losing your voice.",
    supportLabel: "How it works",
    supportPoints: [
      {
        label: "Expert-led capture",
        detail:
          "Extract your positioning and build structured content frameworks.",
      },
      {
        label: "AI-accelerated output",
        detail: "Scale production without sacrificing quality or consistency.",
      },
      {
        label: "One voice everywhere",
        detail: "Pages, posts, and answers built with the same clarity.",
      },
    ],
    proofLine:
      "Built for search and AI answer engines — structured so you get cited, not paraphrased.",
    atmosphere:
      "radial-gradient(ellipse 58% 42% at 62% 4%, rgba(215,192,158,0.055) 0%, transparent 46%), radial-gradient(ellipse 85% 60% at 8% 38%, rgba(28,18,68,0.68) 0%, transparent 55%), radial-gradient(ellipse 60% 52% at 88% 82%, rgba(14,32,72,0.26) 0%, transparent 50%), linear-gradient(192deg, #0b0a14 0%, #07060f 52%, #040407 100%)",
  },
  {
    id: "ai",
    label: "AI DISCOVERY",
    headline: "Show up where decisions happen",
    hook: "Structure your content for AI search and answer engines. Be the source that gets cited when buyers are looking.",
    supportLabel: "What it does",
    supportPoints: [
      {
        label: "Answer engine optimization",
        detail:
          "Structure content so AI surfaces cite you clearly and accurately.",
      },
      {
        label: "Modern discovery",
        detail: "Visibility across search, ChatGPT, Perplexity, and beyond.",
      },
      {
        label: "Trust through clarity",
        detail: "Make your information easy to find, retrieve, and trust.",
      },
    ],
    proofLine:
      "Brands that own AI discovery in their category compound authority fast.",
    atmosphere:
      "radial-gradient(ellipse 72% 44% at 68% 2%, rgba(220,200,172,0.05) 0%, transparent 42%), radial-gradient(ellipse 95% 60% at 82% 22%, rgba(12,28,70,0.52) 0%, transparent 52%), radial-gradient(ellipse 75% 62% at 8% 88%, rgba(30,14,72,0.38) 0%, transparent 50%), linear-gradient(162deg, #0b0a13 0%, #070610 52%, #050408 100%)",
  },
  {
    id: "paid",
    label: "PAID ADS",
    headline: "Scale what already works",
    hook: "Focus on high-intent audiences. Reduce wasted spend. Use paid to amplify your system — not replace it.",
    supportLabel: "What you get",
    supportPoints: [
      {
        label: "High-intent targeting",
        detail:
          "Spend focused on the segments that actually convert to revenue.",
      },
      {
        label: "Less waste, same outcomes",
        detail:
          "Many clients redirect ~half of former waste into better targets.",
      },
      {
        label: "Revenue-linked reporting",
        detail: "Spend tied to pipeline — not vanity metrics in a dashboard.",
      },
    ],
    proofLine:
      "Paid amplifies what's already working. We don't use it to paper over weak foundations.",
    atmosphere:
      "radial-gradient(ellipse 55% 35% at 50% 0%, rgba(208,186,158,0.045) 0%, transparent 38%), radial-gradient(ellipse 88% 58% at 5% 62%, rgba(20,14,52,0.7) 0%, transparent 56%), radial-gradient(ellipse 62% 54% at 90% 78%, rgba(10,28,60,0.24) 0%, transparent 50%), linear-gradient(180deg, #0b0a13 0%, #07060e 58%, #040407 100%)",
  },
];

/* ─── Icons ──────────────────────────────────────────────────────────── */

function IconSparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
      />
    </svg>
  );
}

function IconDoc({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
      />
    </svg>
  );
}

function IconTarget({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0a8.25 8.25 0 005.25-2.25M12 8.25V12l2.25 2.25"
      />
    </svg>
  );
}

function IconWrench({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
      />
    </svg>
  );
}

function LabelIcon({ id }: { id: string }) {
  const c = "h-3.5 w-3.5 shrink-0 text-white/90 sm:h-4 sm:w-4";
  if (id === "ai") return <IconSparkle className={c} />;
  if (id === "content") return <IconDoc className={c} />;
  if (id === "paid") return <IconTarget className={c} />;
  return <IconWrench className={c} />;
}

/* ─── FrostedPanel ───────────────────────────────────────────────────── */

function FrostedPanel({
  children,
  className,
  variant = "light",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "dark";
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit]",
          variant === "light"
            ? "bg-[rgba(255,250,242,0.055)] backdrop-blur-[18px] [-webkit-backdrop-filter:blur(18px)]"
            : "bg-[rgba(6,5,12,0.38)] backdrop-blur-[14px] [-webkit-backdrop-filter:blur(14px)]"
        )}
      />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

/** Flat circular control — white + blue ring (expand), warm disc + thin X (close). */
function OuraToggleButton({
  expanded,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { expanded: boolean }) {
  const t = "duration-200 ease-out motion-reduce:transition-none";
  return (
    <button
      type="button"
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full motion-reduce:transition-none",
        t,
        expanded
          ? "bg-[#ebe3d9] shadow-[inset_0_0_0_1px_rgba(12,10,8,0.11)]"
          : "bg-white shadow-[0_0_0_2px_rgba(59,124,255,0.88)]",
        "text-[#121212] hover:scale-[1.04] active:scale-[0.98] motion-reduce:hover:scale-100",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]",
        className
      )}
      {...props}
    >
      <span className="relative block h-3.5 w-3.5">
        <span
          className={cn(
            "absolute inset-0 transition-[opacity,transform] motion-reduce:transition-none",
            t,
            expanded ? "scale-90 opacity-0" : "scale-100 opacity-100"
          )}
        >
          <svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.35}
            className="h-full w-full"
            aria-hidden
          >
            <path d="M7 1v12M1 7h12" strokeLinecap="round" />
          </svg>
        </span>
        <span
          className={cn(
            "absolute inset-0 transition-[opacity,transform] motion-reduce:transition-none",
            t,
            expanded ? "scale-100 opacity-100" : "scale-90 opacity-0"
          )}
        >
          <svg
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.35}
            className="h-full w-full"
            aria-hidden
          >
            <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
          </svg>
        </span>
      </span>
    </button>
  );
}

/* ─── Card Shell ─────────────────────────────────────────────────────── */

type CardShellProps = {
  data: GrowthPillarCardData;
  panelId: string;
  expanded: boolean;
  onOpen: () => void;
  onClose: () => void;
};

function GrowthPillarCardShell({
  data,
  panelId,
  expanded,
  onOpen,
  onClose,
}: CardShellProps) {
  const [cardHovered, setCardHovered] = useState(false);
  const cardLifted = expanded || cardHovered;

  return (
    <article
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => setCardHovered(false)}
      className={cn(
        "group/card relative isolate flex h-full min-h-0 min-w-0 w-full flex-col overflow-hidden rounded-2xl border bg-[rgba(255,248,240,0.012)] motion-reduce:transition-none sm:rounded-3xl",
        "transition-[transform,border-color,box-shadow] motion-reduce:transition-none",
        CARD_HOVER_DUR,
        CARD_HOVER_EASE,
        cardLifted
          ? "-translate-y-[2px] border-[rgba(255,248,240,0.11)] shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,252,245,0.04)]"
          : "translate-y-0 border-[rgba(255,248,240,0.06)] shadow-[0_2px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,252,245,0.03)]",
        "motion-reduce:translate-y-0",
        expanded && "xl:min-h-[600px]"
      )}
    >
      {/* Atmosphere */}
      <div
        className={cn(
          "absolute inset-0 z-[8] transition-transform motion-reduce:transition-none",
          T_DUR,
          EASE,
          expanded ? "scale-[1.015] motion-reduce:scale-100" : "scale-100"
        )}
        style={{ background: data.atmosphere }}
        aria-hidden
      />

      {/* Gradient veil */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-[9] transition-opacity motion-reduce:transition-none",
          T_DUR,
          EASE,
          expanded
            ? "bg-gradient-to-br from-black/18 via-black/12 to-black/44"
            : "bg-gradient-to-t from-black/46 via-black/08 to-black/16"
        )}
        aria-hidden
      />

      {/* Closed: dark glass veil — slightly warm tint */}
      {!expanded && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[11] rounded-2xl sm:rounded-3xl"
          style={{
            background: "rgba(8,7,14,0.34)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        />
      )}

      {/* Hover: very subtle lift — no colored bloom */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-[12] rounded-2xl sm:rounded-3xl",
          "transition-opacity motion-reduce:transition-none",
          CARD_HOVER_DUR,
          CARD_HOVER_EASE,
          cardLifted ? "opacity-100" : "opacity-0",
          "motion-reduce:opacity-0"
        )}
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(255,252,245,0.04) 0%, transparent 60%)",
        }}
      />

      {/* Top hairline — muted */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[13] h-px sm:rounded-t-3xl"
        style={{
          background:
            "linear-gradient(to right, transparent 10%, rgba(255,248,235,0.08) 50%, transparent 90%)",
        }}
      />
      {/* Bottom hairline — muted */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[13] h-px sm:rounded-b-3xl"
        style={{
          background:
            "linear-gradient(to right, transparent 12%, rgba(255,248,240,0.06) 50%, transparent 88%)",
        }}
      />

      {/* Closed: full-card click target */}
      {!expanded && (
        <button
          type="button"
          className="absolute inset-0 z-[25] cursor-pointer rounded-2xl border-0 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#5B5BD6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] sm:rounded-3xl"
          aria-expanded={false}
          aria-controls={panelId}
          onClick={onOpen}
        >
          <span className="sr-only">
            Open {data.label}: {data.headline}
          </span>
        </button>
      )}

      {/* ── Main content layer ─────────────────────────────────────── */}
      <div
        className={cn(
          "relative z-30 flex w-full min-h-0 min-w-0 flex-1 flex-col",
          expanded
            ? "min-h-[min(90vw,560px)] sm:min-h-[540px]"
            : "min-h-[min(80vw,400px)] sm:min-h-[460px]",
          "xl:min-h-[540px]",
          !expanded && "pointer-events-none"
        )}
      >
        {/* Label chip — open state only */}
        {expanded && (
          <div
            className="absolute left-4 top-4 z-30 pointer-events-auto sm:left-5 lg:left-7"
            onClick={(e) => e.stopPropagation()}
          >
            <FrostedPanel
              variant="light"
              className="rounded-full border border-[rgba(255,252,245,0.12)] shadow-sm shadow-black/20"
            >
              <div className="flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5">
                <LabelIcon id={data.id} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white sm:text-[0.7rem]">
                  {data.label}
                </span>
              </div>
            </FrostedPanel>
          </div>
        )}

        <div className="pointer-events-auto absolute right-3 top-3 z-50 sm:right-4 sm:top-4 lg:right-5 lg:top-4">
          <OuraToggleButton
            tabIndex={expanded ? undefined : -1}
            expanded={expanded}
            aria-label={expanded ? "Close details" : "Open details"}
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={(e) => {
              e.stopPropagation();
              if (expanded) onClose();
              else onOpen();
            }}
          />
        </div>

        {/* ── Closed: centered ALL CAPS label ────────────────────── */}
        {!expanded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-7 pb-10 pt-[72px] text-center">
            <span
              className="pointer-events-none absolute left-4 top-4 sm:left-5 sm:top-5 font-mono text-[11px] font-medium leading-none tracking-[0.08em] text-white/22 select-none"
              aria-hidden
            >
              0{GROWTH_PILLAR_CARDS.findIndex((c) => c.id === data.id) + 1}
            </span>
            <h3
              className="font-bold uppercase text-white leading-[1.22]"
              style={{
                fontSize: "clamp(1.2rem, 0.95rem + 2.2vw, 1.65rem)",
                letterSpacing: "0.14em",
              }}
            >
              {data.label.split(" ").map((word, i) => (
                <span key={i} className="block">
                  {word}
                </span>
              ))}
            </h3>
            <p className="mt-5 max-w-[86%] text-[12px] tracking-[0.01em] leading-snug text-white/45 line-clamp-1">
              {data.headline}
            </p>
          </div>
        )}

        {/* ── Open: expandable detail panel ──────────────────────── */}
        <div
          className={cn(
            "mt-auto flex min-h-0 w-full min-w-0 flex-1 flex-col justify-end",
            "px-5 pt-[84px] sm:px-7 lg:px-8 xl:px-10 xl:pt-[96px]",
            expanded
              ? "pb-9 sm:pb-11 lg:pb-12 xl:pb-14"
              : "pb-6 pr-14 sm:pr-16 lg:pb-10"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            id={panelId}
            role="region"
            aria-label={`${data.label} details`}
            className={cn(
              "grid min-h-0 w-full transition-[grid-template-rows] motion-reduce:transition-none",
              T_REVEAL,
              EASE_REVEAL,
              expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div
                className={cn(
                  "pb-1 transition-[opacity] motion-reduce:transition-none",
                  EASE_REVEAL,
                  expanded
                    ? "opacity-100 duration-[380ms] delay-[60ms]"
                    : "opacity-0 duration-[220ms] delay-0"
                )}
              >
                {/*
                 * Two-column layout only at xl (≥1280px) — expanded card is wide
                 * enough there to give both columns comfortable reading width.
                 * At lg, content stacks vertically for better readability.
                 */}
                <div className="flex flex-col gap-7 pb-3 xl:flex-row xl:items-start xl:gap-12 xl:pb-5">
                  {/* Left: headline + hook */}
                  <div className="min-w-0 flex-1 space-y-6 xl:max-w-[min(100%,40rem)]">
                    <h3 className="text-balance text-[1.5rem] font-bold leading-[1.14] tracking-tight text-white sm:text-[1.75rem] lg:text-[2rem] xl:text-[2.1rem]">
                      {data.headline}
                    </h3>
                    <p className="text-pretty text-[1rem] leading-[1.7] text-white/88 sm:text-[1.0625rem] sm:leading-[1.72] lg:text-[1.1rem]">
                      {data.hook}
                    </p>
                  </div>

                  {/* Right: support panel + proof line */}
                  <div className="flex w-full shrink-0 flex-col gap-3.5 xl:w-[min(100%,310px)] xl:max-w-[330px]">
                    <div
                      className={cn(
                        "transition-[opacity,transform] motion-reduce:transition-none",
                        EASE_FROST,
                        expanded
                          ? "opacity-100 duration-[420ms] delay-[80ms]"
                          : "opacity-0 duration-[200ms] delay-0"
                      )}
                    >
                      <FrostedPanel
                        variant="light"
                        className={cn(
                          "rounded-2xl border shadow-xl transition-[border-color,box-shadow] motion-reduce:transition-none sm:rounded-3xl",
                          expanded
                            ? "border-[rgba(255,252,245,0.1)] shadow-black/20"
                            : "border-[rgba(255,248,240,0.05)] shadow-none"
                        )}
                      >
                        <div className="px-6 py-6 sm:px-7 sm:py-7">
                          <p
                            className={cn(
                              "text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-white/75",
                              "transition-opacity motion-reduce:transition-none",
                              EASE_FROST,
                              expanded
                                ? "opacity-100 duration-[320ms] delay-[120ms]"
                                : "opacity-0"
                            )}
                          >
                            {data.supportLabel}
                          </p>
                          <ul className="mt-5 space-y-5">
                            {data.supportPoints.map((pt, ptIdx) => (
                              <li
                                key={pt.label}
                                className={cn(
                                  "flex gap-3.5 transition-opacity motion-reduce:transition-none",
                                  EASE_FROST,
                                  expanded
                                    ? cn(
                                        "opacity-100 duration-[320ms]",
                                        ptIdx === 0 && "delay-[140ms]",
                                        ptIdx === 1 && "delay-[180ms]",
                                        ptIdx === 2 && "delay-[220ms]"
                                      )
                                    : "opacity-0"
                                )}
                              >
                                <span
                                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(255,252,245,0.35)]"
                                  aria-hidden
                                />
                                <div className="min-w-0 space-y-1.5">
                                  <p className="text-[15px] font-semibold leading-snug tracking-tight text-white">
                                    {pt.label}
                                  </p>
                                  <p className="text-[13.5px] leading-relaxed text-white/72">
                                    {pt.detail}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </FrostedPanel>
                    </div>

                    <div
                      className={cn(
                        "transition-[opacity] motion-reduce:transition-none",
                        EASE_FROST,
                        expanded
                          ? "opacity-100 duration-[400ms] delay-[100ms]"
                          : "opacity-0 duration-[200ms] delay-0"
                      )}
                    >
                      <FrostedPanel
                        variant="dark"
                        className={cn(
                          "rounded-2xl border transition-[border-color] motion-reduce:transition-none sm:rounded-3xl",
                          expanded ? "border-[rgba(255,252,245,0.08)]" : "border-transparent"
                        )}
                      >
                        <p className="px-6 py-5 text-[0.9375rem] leading-relaxed text-white/82 sm:px-7 sm:py-6 sm:text-[15px]">
                          {data.proofLine}
                        </p>
                      </FrostedPanel>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ─── Card Wrapper (flex slide) ──────────────────────────────────────── */

function GrowthPillarCardWrapper({
  data,
  index,
  activeIndex,
  setActiveIndex,
}: {
  data: GrowthPillarCardData;
  index: number;
  activeIndex: number | null;
  setActiveIndex: (i: number | null) => void;
}) {
  const panelId = useId();
  const expanded = activeIndex === index;
  const onOpen = useCallback(() => setActiveIndex(index), [index, setActiveIndex]);
  const onClose = useCallback(() => setActiveIndex(null), [setActiveIndex]);

  /**
   * Flex layout on desktop:
   * — All equal (nothing open): flex-1 → each card gets ~25% of the track.
   * — One open: expanded → flex-[4.0], each collapsed → flex-[1.05].
   *   At 1480px container with lg:px-8 + 3×gap-4: ~1360px track.
   *   Expanded ≈ 4.0/7.15 × 1360 ≈ 761px. Each collapsed ≈ 200px.
   *   761px gives genuine reading width for the open state content.
   */
  /**
   * Flex layout switches at xl (≥1280px):
   * — lg (1024–1279px) stays as horizontal scroll — comfortable on tablets.
   * — xl+: expanded → flex-[4.0], collapsed → flex-[1.05] min-w-[190px].
   *   At 1480px container (1416px inner): expanded ≈ 762px, collapsed ≈ 200px.
   */
  const slideFlex = cn(
    "growth-pillar-oura-slide flex min-h-0 min-w-0 shrink-0 snap-center flex-col transition-[flex-grow,flex-shrink] motion-reduce:transition-none",
    T_DUR,
    EASE,
    "w-[min(88vw,420px)]",
    expanded && "w-[min(94vw,500px)]",
    activeIndex === null && "xl:w-auto xl:min-w-0 xl:flex-1 xl:basis-0",
    activeIndex !== null &&
      expanded &&
      "xl:w-auto xl:min-w-0 xl:flex-[4.0] xl:basis-0",
    activeIndex !== null &&
      !expanded &&
      "xl:w-auto xl:min-w-[190px] xl:max-w-none xl:flex-[1.05] xl:basis-0"
  );

  return (
    <div className={slideFlex}>
      <GrowthPillarCardShell
        data={data}
        panelId={panelId}
        expanded={expanded}
        onOpen={onOpen}
        onClose={onClose}
      />
    </div>
  );
}

/* ─── Container ──────────────────────────────────────────────────────── */

export function GrowthSystemOuraCards() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <div className="growth-pillar-oura-track -mx-6 flex flex-row gap-4 overflow-x-auto overscroll-x-contain px-6 snap-x snap-mandatory xl:mx-0 xl:max-w-none xl:snap-none xl:items-stretch xl:gap-4 xl:overflow-visible xl:px-0">
      {GROWTH_PILLAR_CARDS.map((card, i) => (
        <GrowthPillarCardWrapper
          key={card.id}
          data={card}
          index={i}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />
      ))}
    </div>
  );
}
