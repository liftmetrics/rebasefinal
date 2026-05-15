import type { EmptyPageGroup } from "@/config/pageDirectory";

export function EmptyPageGroupState({ emptyState }: { emptyState: EmptyPageGroup }) {
  return (
    <div className="rounded-3xl border border-dashed border-edge bg-[rgba(255,255,255,0.025)] p-6 md:p-8">
      <p className="text-[20px] font-semibold tracking-tight text-text-primary">
        {emptyState.title}
      </p>
      <p className="mt-3 max-w-[680px] text-[15px] leading-[1.65] text-text-secondary">
        {emptyState.description}
      </p>
    </div>
  );
}
