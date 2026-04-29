import type { Metadata } from "next";
import Script from "next/script";
import { getMarkdownData } from "@/lib/blog/load-posts";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogGrid } from "@/components/blog/blog-grid";

export const metadata: Metadata = {
  title: "Blog | Rebase",
  description:
    "Insights on AI-native websites, growth infrastructure, and modern digital strategy from the Rebase team.",
  alternates: { canonical: "https://rebase.co/blog" },
  openGraph: {
    title: "Blog | Rebase",
    description: "Insights on AI-native websites, growth infrastructure, and modern digital strategy.",
    type: "website",
    url: "https://rebase.co/blog",
  },
};

const blogs = getMarkdownData();

const blogListJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Rebase Blog",
  description: "Insights on AI-native websites, growth infrastructure, and modern digital strategy.",
  url: "https://rebase.co/blog",
  blogPost: blogs.slice(0, 10).map((b) => ({
    "@type": "BlogPosting",
    headline: b.title,
    description: b.description,
    datePublished: new Date(b.date).toISOString(),
    url: `https://rebase.co/blog/${b.slug}`,
  })),
};

export default function BlogPage() {
  return (
    <>
      <Script
        id="blog-list-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }}
      />
      <BlogHero
        badge="Blog"
        title="What we got to say"
        description="Insights, strategies, and perspectives on building modern digital products and growth infrastructure."
      />
      <BlogGrid blogs={blogs} />
    </>
  );
}
