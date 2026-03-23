import type { Metadata } from "next";
import { GrowthHero } from "./_components/hero";
import { GrowthPillars } from "./_components/pillars";
import { GrowthApproach } from "./_components/approach";
import { GrowthOutcomes } from "./_components/outcomes";
import { GrowthFAQ } from "./_components/faq";
import { GrowthCTA } from "./_components/cta";

export const metadata: Metadata = {
  title: "Growth | Rebase",
  description:
    "Compounding growth systems for discovery, conversion, and measurable outcomes over time.",
};

export default function GrowthPage() {
  return (
    <>
      <GrowthHero />
      <GrowthPillars />
      <GrowthApproach />
      <GrowthOutcomes />
      <GrowthFAQ />
      <GrowthCTA />
    </>
  );
}
