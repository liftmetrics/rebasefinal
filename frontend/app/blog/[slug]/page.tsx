import type { Metadata } from "next";
import {
  getMarkdownData,
  getMarkdownContent,
} from "@/lib/getMarkdownData";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogDetail } from "@/components/blog/blog-detail";

const allBlogs = getMarkdownData("data/blogs");

export async function generateStaticParams() {
  return allBlogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = getMarkdownContent("data/blogs", slug);
  return {
    title: `${blog.data.title} | Rebase Blog`,
    description: blog.data.description,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = getMarkdownContent("data/blogs", slug);

  const related = allBlogs
    .filter((b) => b.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <BlogHero
        badge="Blog"
        title={blog.data.title}
        description={blog.data.description}
        compact
      />
      <BlogDetail blog={blog} relatedPosts={related} />
    </>
  );
}
