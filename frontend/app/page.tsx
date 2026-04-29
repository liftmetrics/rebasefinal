import { Hero } from "@/components/home/hero";
import { HomepageHeroAtmosphere } from "@/components/home/homepage-hero-atmosphere";
import { LogoAuthority } from "@/components/home/logo-authority";
import { ProcessGrid } from "@/components/home/process-grid";
import { ResultsCarousel } from "@/components/home/results-carousel";
import { Services } from "@/components/home/services";
import { TryForYourself } from "@/components/home/try-for-yourself";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Grid atmosphere extends across logo strip → how we work → our services */}
      <div className="relative overflow-hidden" style={{ backgroundColor: "#0A0A0A" }}>
        <HomepageHeroAtmosphere />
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
