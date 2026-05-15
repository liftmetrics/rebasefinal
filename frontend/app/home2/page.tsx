import type { Metadata } from "next";
import { Home2GsapAtmosphere } from "@/components/home/home2-gsap-atmosphere";
import { Home2Hero } from "@/components/home/home2-hero";
import { LogoAuthority } from "@/components/home/logo-authority";
import { ProcessGrid } from "@/components/home/process-grid";
import { ResultsCarousel } from "@/components/home/results-carousel";
import { Services } from "@/components/home/services";
import { TryForYourself } from "@/components/home/try-for-yourself";

export const metadata: Metadata = {
  title: "Home 2 | Rebase",
  description: "Homepage variation 2.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Home2Page() {
  return (
    <>
      <Home2Hero />

      <div
        className="relative overflow-hidden"
        style={{ backgroundColor: "#0A0A0A" }}
        data-home2-atmosphere-region
      >
        <Home2GsapAtmosphere />
        <div className="relative z-10">
          <LogoAuthority />
          <ProcessGrid />
          <ResultsCarousel />
          <Services />
        </div>
      </div>
      <TryForYourself />
    </>
  );
}
