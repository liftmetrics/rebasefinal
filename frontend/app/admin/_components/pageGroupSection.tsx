import type { PageGroup } from "@/config/pageDirectory";
import { EmptyPageGroupState } from "./emptyPageGroupState";
import { PageVersionCard } from "./pageVersionCard";

export function PageGroupSection({ group }: { group: PageGroup }) {
  return (
    <section aria-labelledby={`${group.title.toLowerCase().replace(/\s+/g, "-")}-heading`}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-text-tertiary">
            Section
          </p>
          <h2
            id={`${group.title.toLowerCase().replace(/\s+/g, "-")}-heading`}
            className="mt-2 text-[28px] font-semibold tracking-tight text-text-primary md:text-[36px]"
          >
            {group.title}
          </h2>
        </div>
        <p className="hidden rounded-full border border-edge px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary sm:block">
          {group.pages.length} {group.pages.length === 1 ? "page" : "pages"}
        </p>
      </div>

      {group.pages.length > 0 ? (
        <div className="grid gap-4">
          {group.pages.map((page) => (
            <PageVersionCard key={page.slug} page={page} />
          ))}
        </div>
      ) : group.emptyState ? (
        <EmptyPageGroupState emptyState={group.emptyState} />
      ) : null}
    </section>
  );
}
