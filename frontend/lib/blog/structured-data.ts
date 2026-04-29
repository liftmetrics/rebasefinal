import type { ContentPost } from "./types";

export function articleJsonLd(post: ContentPost, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: new Date(post.date).toISOString(),
    image: post.thumbnail,
    author: {
      "@type": "Organization",
      name: "Rebase",
      url: "https://rebase.co",
    },
    publisher: {
      "@type": "Organization",
      name: "Rebase",
      url: "https://rebase.co",
    },
    mainEntityOfPage: url,
  };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
