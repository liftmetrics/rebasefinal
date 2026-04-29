import Image from "next/image";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import { Reveal } from "@/components/ui/reveal";
import { TableOfContents } from "./table-of-contents";
import { BlogRelated } from "./blog-related";
import { ArticleSummary } from "./article-summary";
import { FaqBlock } from "./faq-block";
import { PostNavigation } from "./post-navigation";
import matter from "gray-matter";
import type { ContentFrontmatter, ContentPost } from "@/lib/blog/types";

interface BlogDetailProps {
  blog: matter.GrayMatterFile<string>;
  relatedPosts: ContentPost[];
  readingTime?: number;
  previousPost?: ContentPost | null;
  nextPost?: ContentPost | null;
  basePath?: string;
}

export function BlogDetail({
  blog,
  relatedPosts,
  readingTime = 3,
  previousPost = null,
  nextPost = null,
  basePath = "/blog",
}: BlogDetailProps) {
  const fm = blog.data as ContentFrontmatter;
  const heroSrc =
    typeof fm.featureImage === "string" && fm.featureImage.trim() !== ""
      ? fm.featureImage
      : fm.thumbnail;
  const headings =
    blog.content.match(/^#{2,3}\s+.+/gm)?.map((h: string) => h.replace(/^#{2,3}\s+/, "")) ?? [];
  const isCaseStudy = basePath === "/case-studies";
  const showProjectMeta =
    isCaseStudy && Boolean(fm.client || fm.industry || fm.role || fm.headline);

  return (
    <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal className="w-full">
          <figure className="relative aspect-video w-full overflow-hidden rounded-xl ring-1 ring-white/[0.06]">
            <Image
              src={heroSrc}
              alt={blog.data.title}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </figure>
        </Reveal>

        <div className="mt-12 flex flex-col justify-start gap-10 pb-14 md:mt-16 md:pb-16 lg:flex-row lg:pb-[88px] xl:pb-[100px]">
          <aside className="min-w-[260px] flex-shrink-0 lg:max-w-[280px]">
            <div className="sticky top-24 space-y-10">
              {showProjectMeta && (
                <dl className="space-y-4 text-sm">
                  {fm.headline && (
                    <div>
                      <dt className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                        Highlight
                      </dt>
                      <dd className="font-medium leading-snug text-text-primary">{fm.headline}</dd>
                    </div>
                  )}
                  {fm.client && (
                    <div>
                      <dt className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                        Client
                      </dt>
                      <dd className="text-text-secondary">{fm.client}</dd>
                    </div>
                  )}
                  {fm.industry && (
                    <div>
                      <dt className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                        Industry
                      </dt>
                      <dd className="text-text-secondary">{fm.industry}</dd>
                    </div>
                  )}
                  {fm.role && (
                    <div>
                      <dt className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-text-tertiary">
                        Role
                      </dt>
                      <dd className="text-text-secondary">{fm.role}</dd>
                    </div>
                  )}
                </dl>
              )}
              <TableOfContents headings={headings} />
            </div>
          </aside>

          <article className="blog-body min-w-0 flex-1 overflow-hidden">
            {blog.data.summary && (
              <ArticleSummary
                summary={blog.data.summary}
                readingTime={readingTime}
                date={blog.data.date}
              />
            )}

            <ReactMarkdown rehypePlugins={[[rehypeSlug]]}>
              {blog.content}
            </ReactMarkdown>

            {blog.data.faq?.length > 0 && (
              <FaqBlock items={blog.data.faq} />
            )}

            <PostNavigation
              previous={previousPost}
              next={nextPost}
              basePath={basePath}
            />
          </article>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <div className="mx-auto max-w-[1200px] overflow-hidden px-6 pt-14 md:pt-16 lg:px-8 lg:pt-[88px] xl:pt-[100px]">
          <BlogRelated posts={relatedPosts} basePath={basePath} />
        </div>
      )}
    </section>
  );
}
