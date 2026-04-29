import type { Metadata } from "next";
import Script from "next/script";
import {
  getMarkdownData,
  getMarkdownContent,
  getRelatedPosts,
} from "@/lib/blog/load-posts";
import { articleJsonLd, faqJsonLd } from "@/lib/blog/structured-data";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogDetail } from "@/components/blog/blog-detail";
import { ScrollProgress } from "@/components/blog/scroll-progress";

const allBlogs = getMarkdownData();

export async function generateStaticParams() {
  return allBlogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = getMarkdownContent(slug);
  const url = `https://rebase.co/blog/${slug}`;
  return {
    title: `${blog.data.title} | Rebase Blog`,
    description: blog.data.description,
    alternates: { canonical: url },
    openGraph: {
      title: blog.data.title,
      description: blog.data.description,
      type: "article",
      publishedTime: new Date(blog.data.date).toISOString(),
      url,
      images: blog.data.thumbnail ? [{ url: blog.data.thumbnail }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.data.title,
      description: blog.data.description,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = getMarkdownContent(slug);
  const post = allBlogs.find((b) => b.slug === slug);

  const related = getRelatedPosts(slug, allBlogs, 3);
  const currentIndex = allBlogs.findIndex((b) => b.slug === slug);
  const previousPost = currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;

  const jsonLd = articleJsonLd(
    post ?? { title: blog.data.title, description: blog.data.description, date: blog.data.date, thumbnail: blog.data.thumbnail, slug, content: blog.content, readingTime: 3, featureImage: "" },
    `https://rebase.co/blog/${slug}`
  );

  return (
    <>
      <ScrollProgress />
      <Script
        id="article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {blog.data.faq?.length > 0 && (
        <Script
          id="faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(blog.data.faq)) }}
        />
      )}
      <BlogHero
        badge="Blog"
        title={blog.data.title}
        description={blog.data.description}
        compact
      />
      <BlogDetail
        blog={blog}
        relatedPosts={related}
        readingTime={post?.readingTime ?? 3}
        previousPost={previousPost}
        nextPost={nextPost}
      />
    </>
  );
}
