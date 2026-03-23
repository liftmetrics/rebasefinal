import type { Metadata } from "next";
import { AboutHero } from "./_components/hero";
import { FounderStory } from "./_components/founder-story";
import { Principles } from "./_components/principles";
import { Method } from "./_components/method";
import { Proof } from "./_components/proof";
import { AboutCTA } from "./_components/cta";

export const metadata: Metadata = {
  title: "About | Rebase",
  description:
    "Rebase is a growth systems operator — building high-performance digital foundations that help modern companies get found, convert better, and compound growth over time.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FounderStory />
      <Principles />
      <Method />
      <Proof />
      <AboutCTA />
    </>
  );
}
