import type { PageGroup } from "@/config/pageDirectory";
import { AdminLogoutButton } from "./adminLogoutButton";
import { PageGroupSection } from "./pageGroupSection";

export function AdminDirectory({ groups }: { groups: PageGroup[] }) {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-6 py-24 md:py-32 lg:px-8">
      <div className="mb-14 flex flex-col gap-6 border-b border-edge pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-4 font-mono text-[13px] uppercase tracking-[0.14em] text-text-tertiary">
            Rebase Admin
          </p>
          <h1 className="text-[44px] font-semibold leading-[1.02] tracking-tight text-text-primary md:text-[64px]">
            Admin Directory
          </h1>
          <p className="mt-5 max-w-[620px] text-[18px] leading-[1.6] text-text-secondary md:text-[20px]">
            Navigate and test website page variations.
          </p>
        </div>
        <AdminLogoutButton />
      </div>

      <div className="space-y-14">
        {groups.map((group) => (
          <PageGroupSection key={group.title} group={group} />
        ))}
      </div>
    </div>
  );
}
