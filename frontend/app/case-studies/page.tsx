import type { Metadata } from "next";
import Script from "next/script";
import { getCaseStudies } from "@/lib/blog/load-posts";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogGrid } from "@/components/blog/blog-grid";

export const metadata: Metadata = {
  title: "Case Studies | Rebase",
  description:
    "Real results from real campaigns. Explore how we've driven growth across SaaS, Health Tech, Real Estate, and more.",
  alternates: { canonical: "https://rebase.co/case-studies" },
  openGraph: {
    title: "Case Studies | Rebase",
    description:
      "Real results from real campaigns. Explore how we've driven growth across SaaS, Health Tech, Real Estate, and more.",
    type: "website",
    url: "https://rebase.co/case-studies",
  },
};

const studies = getCaseStudies();

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Rebase Case Studies",
  description: metadata.description,
  url: "https://rebase.co/case-studies",
  mainEntity: studies.slice(0, 10).map((s) => ({
    "@type": "Article",
    headline: s.title,
    description: s.description,
    datePublished: new Date(s.date).toISOString(),
    url: `https://rebase.co/case-studies/${s.slug}`,
  })),
};

export default function CaseStudiesPage() {
  return (
    <>
      <Script
        id="case-studies-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogHero
        badge="Case Studies"
        title="Proven results, real impact"
        description="From $1B+ in attributed revenue to 12X ROAS — see how we've partnered with brands to drive measurable growth."
      />
      <BlogGrid blogs={studies} basePath="/case-studies" />
    </>
  );
}
