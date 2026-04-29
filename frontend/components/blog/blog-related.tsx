import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import type { BlogPost } from "@/lib/blog/types";
import { cn } from "@/lib/utils";

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="ml-1.5 inline-block stroke-current transition-transform duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path
        d="M1 13L13 1M13 1H3M13 1V11"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BlogRelatedProps {
  posts: BlogPost[];
  basePath?: string;
}

export function BlogRelated({ posts, basePath = "/blog" }: BlogRelatedProps) {
  return (
    <div>
      <h2 className="mb-10 text-3xl font-medium tracking-tight text-text-primary md:text-4xl">
        Related articles
      </h2>
      <div className="grid grid-cols-1 items-stretch gap-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal
            key={post.slug}
            delay={i * 80}
            className="group flex flex-col"
          >
            <div
              className={cn(
                "rounded-xl border border-transparent p-1 -m-1 pb-0",
                "transition-[border-color,box-shadow] duration-[680ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]",
                "hover:border-[rgba(91,91,214,0.18)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
              )}
            >
              <Link href={`${basePath}/${post.slug}`}>
                <figure className="mb-6 aspect-[370/399] overflow-hidden rounded-lg">
                  <Image
                    src={post.thumbnail}
                    width={370}
                    height={399}
                    alt={post.title}
                    className="blog-card-media h-full w-full object-cover"
                  />
                </figure>
              </Link>

              <Link href={`${basePath}/${post.slug}`}>
                <h3 className="blog-card-title text-xl font-medium leading-tight tracking-tight text-text-primary md:text-2xl lg:text-[27px]">
                  {post.title}
                </h3>
              </Link>

              {post.description && (
                <p className="mt-3 text-base leading-relaxed text-text-secondary md:mt-4 md:text-lg">
                  {post.description}
                </p>
              )}

              <Link
                href={`${basePath}/${post.slug}`}
                className="blog-card-meta mt-5 inline-flex items-center text-sm font-medium text-text-secondary md:mt-8"
              >
                {post.readingTime} min read
                <ArrowIcon />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
