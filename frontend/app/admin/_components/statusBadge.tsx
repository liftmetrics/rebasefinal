import type { PageStatus } from "@/config/pageDirectory";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<PageStatus, string> = {
  Current: "border-emerald-400/25 bg-emerald-400/10 text-emerald-100",
  Test: "border-accent/35 bg-accent/12 text-text-primary",
  Draft: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  Archived: "border-white/12 bg-white/[0.045] text-text-tertiary",
};

export function StatusBadge({ status }: { status: PageStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-medium leading-none",
        STATUS_STYLES[status],
      )}
      aria-label={`Status: ${status}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
