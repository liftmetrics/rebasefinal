import type { Metadata } from "next";
import Script from "next/script";
import {
  getCaseStudies,
  getCaseStudyContent,
  getRelatedPosts,
} from "@/lib/blog/load-posts";
import { articleJsonLd, faqJsonLd } from "@/lib/blog/structured-data";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogDetail } from "@/components/blog/blog-detail";
import { ScrollProgress } from "@/components/blog/scroll-progress";

const allStudies = getCaseStudies();

export async function generateStaticParams() {
  return allStudies.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyContent(slug);
  const url = `https://rebase.co/case-studies/${slug}`;
  return {
    title: `${study.data.title} | Rebase Case Studies`,
    description: study.data.description,
    alternates: { canonical: url },
    openGraph: {
      title: study.data.title,
      description: study.data.description,
      type: "article",
      publishedTime: new Date(study.data.date).toISOString(),
      url,
      images: study.data.featureImage || study.data.thumbnail
        ? [{ url: study.data.featureImage || study.data.thumbnail }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: study.data.title,
      description: study.data.description,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyContent(slug);
  const post = allStudies.find((s) => s.slug === slug);

  const related = getRelatedPosts(slug, allStudies, 3);
  const currentIndex = allStudies.findIndex((s) => s.slug === slug);
  const previousPost = currentIndex < allStudies.length - 1 ? allStudies[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allStudies[currentIndex - 1] : null;

  const jsonLd = articleJsonLd(
    post ?? {
      title: study.data.title,
      description: study.data.description,
      date: study.data.date,
      thumbnail: study.data.thumbnail,
      slug,
      content: study.content,
      readingTime: 3,
      featureImage: study.data.featureImage ?? "",
    },
    `https://rebase.co/case-studies/${slug}`
  );

  return (
    <>
      <ScrollProgress />
      <Script
        id="case-study-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {study.data.faq?.length > 0 && (
        <Script
          id="faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(study.data.faq)) }}
        />
      )}
      <BlogHero
        badge="Case Study"
        title={study.data.title}
        description={study.data.description}
        compact
      />
      <BlogDetail
        blog={study}
        relatedPosts={related}
        readingTime={post?.readingTime ?? 3}
        previousPost={previousPost}
        nextPost={nextPost}
        basePath="/case-studies"
      />
    </>
  );
}
