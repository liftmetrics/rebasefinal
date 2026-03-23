import Image from "next/image";
import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import { Reveal } from "@/components/ui/reveal";
import { TableOfContents } from "./table-of-contents";
import { BlogRelated } from "./blog-related";
import type { BlogPost } from "@/lib/getMarkdownData";
import type { GrayMatterFile } from "gray-matter";

interface BlogDetailProps {
  blog: GrayMatterFile<string>;
  relatedPosts: BlogPost[];
}

export function BlogDetail({ blog, relatedPosts }: BlogDetailProps) {
  const headings =
    blog.content.match(/### .+/g)?.map((h: string) => h.replace("### ", "")) ??
    [];

  return (
    <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Hero image */}
        <Reveal className="w-full">
          <figure className="overflow-hidden rounded-lg">
            <Image
              src={blog.data.thumbnail}
              width={1200}
              height={523}
              alt={blog.data.title}
              className="w-full object-cover"
              priority
            />
          </figure>
        </Reveal>

        {/* Content + TOC */}
        <div className="mt-12 flex flex-col justify-start gap-10 pb-14 md:mt-16 md:pb-16 lg:flex-row lg:pb-[88px] xl:pb-[100px]">
          {/* Sidebar */}
          <aside className="min-w-[260px] flex-shrink-0 lg:max-w-[280px]">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
            </div>
          </aside>

          {/* Article */}
          <article className="blog-body min-w-0 flex-1 overflow-hidden">
            <ReactMarkdown rehypePlugins={[[rehypeSlug]]}>
              {blog.content}
            </ReactMarkdown>
          </article>
        </div>
      </div>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <div className="mx-auto max-w-[1200px] overflow-hidden px-6 pt-14 md:pt-16 lg:px-8 lg:pt-[88px] xl:pt-[100px]">
          <BlogRelated posts={relatedPosts} />
        </div>
      )}
    </section>
  );
}
