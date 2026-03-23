import type { Metadata } from "next";
import { getMarkdownData } from "@/lib/getMarkdownData";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogGrid } from "@/components/blog/blog-grid";

export const metadata: Metadata = {
  title: "Blog | Rebase",
  description:
    "Insights on AI-native websites, growth infrastructure, and modern digital strategy.",
};

const blogs = getMarkdownData("data/blogs");

export default function BlogPage() {
  return (
    <>
      <BlogHero
        badge="Blog"
        title="What we got to say"
        description="Insights, strategies, and perspectives on building modern digital products and growth infrastructure."
      />
      <BlogGrid blogs={blogs} />
    </>
  );
}
