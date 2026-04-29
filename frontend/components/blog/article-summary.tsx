interface ArticleSummaryProps {
  summary: string;
  readingTime: number;
  date: string;
}

export function ArticleSummary({ summary, readingTime, date }: ArticleSummaryProps) {
  return (
    <div className="mb-10 rounded-xl border border-edge bg-white/[0.02] p-6 md:mb-14 md:p-8">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.12em] text-text-tertiary">
        <time dateTime={new Date(date).toISOString().split("T")[0]}>{date}</time>
        <span aria-hidden>·</span>
        <span>{readingTime} min read</span>
      </div>
      <p className="text-[15px] leading-relaxed text-text-secondary md:text-base">
        {summary}
      </p>
    </div>
  );
}
