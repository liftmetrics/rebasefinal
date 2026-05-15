import type { Metadata } from "next";
import { HomeVariantPlaceholder } from "@/components/home/home-variant-placeholder";

export const metadata: Metadata = {
  title: "Home 1 | Rebase",
  description: "Homepage variation 1.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Home1Page() {
  return (
    <HomeVariantPlaceholder
      title="Home 1"
      description="Homepage variation 1"
    />
  );
}
