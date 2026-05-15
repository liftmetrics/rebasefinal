import type { Metadata } from "next";
import { HomeVariantPlaceholder } from "@/components/home/home-variant-placeholder";

export const metadata: Metadata = {
  title: "Home 3 | Rebase",
  description: "Homepage variation 3.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Home3Page() {
  return (
    <HomeVariantPlaceholder
      title="Home 3"
      description="Homepage variation 3"
    />
  );
}
