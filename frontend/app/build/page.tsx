import type { Metadata } from "next";
import { BuildHero } from "./_components/hero";
import { BuildValueProp } from "./_components/value-prop";
import { BuildCapabilities } from "./_components/capabilities";
import { BuildShowcase } from "./_components/showcase";
import { BuildProcess } from "./_components/process";
import { BuildStack } from "./_components/stack";
import { BuildCTA } from "./_components/cta";

export const metadata: Metadata = {
  title: "Build | Rebase",
  description:
    "Performance-first websites and digital systems that are AI-ready, fast, and built to rank and convert.",
};

export default function BuildPage() {
  return (
    <>
      <BuildHero />
      <BuildValueProp />
      <BuildCapabilities />
      <BuildShowcase />
      <BuildProcess />
      <BuildStack />
      <BuildCTA />
    </>
  );
}
