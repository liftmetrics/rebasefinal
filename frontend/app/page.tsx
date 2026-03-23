import { Hero } from "@/components/home/hero";
import { LogoAuthority } from "@/components/home/logo-authority";
import { Approach } from "@/components/home/approach";
import { ProcessGrid } from "@/components/home/process-grid";
import { ResultsCarousel } from "@/components/home/results-carousel";
import { Services } from "@/components/home/services";
import { TryForYourself } from "@/components/home/try-for-yourself";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoAuthority />
      <Approach />
      <ProcessGrid />
      <ResultsCarousel />
      <Services />
      <TryForYourself />
    </>
  );
}
