import type { PageVersion } from "@/config/pageDirectory";
import { StatusBadge } from "./statusBadge";

export function PageVersionCard({ page }: { page: PageVersion }) {
  return (
    <article className="rounded-3xl border border-edge bg-surface/80 p-5 shadow-[0_18px_70px_rgba(0,0,0,0.18)] backdrop-blur md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-[20px] font-semibold tracking-tight text-text-primary">
              {page.title}
            </h3>
            <StatusBadge status={page.status} />
          </div>
          <p className="mt-2 font-mono text-[13px] text-text-tertiary">
            {page.slug}
          </p>
          <p className="mt-4 max-w-[560px] text-[15px] leading-[1.6] text-text-secondary">
            {page.description}
          </p>
        </div>

        <a
          href={page.slug}
          className="c-btn c-btn--secondary inline-flex h-11 shrink-0 items-center justify-center rounded-full px-5 text-[14px] font-medium leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Open Page
        </a>
      </div>
    </article>
  );
}
