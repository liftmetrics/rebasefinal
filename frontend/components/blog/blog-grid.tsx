"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Pagination } from "./pagination";
import type { BlogPost } from "@/lib/blog/types";
import { cn } from "@/lib/utils";

const ITEMS_PER_PAGE = 7;

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="inline-block ml-1.5 stroke-current transition-transform duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

interface BlogGridProps {
  blogs: BlogPost[];
  basePath?: string;
}

export function BlogGrid({ blogs, basePath = "/blog" }: BlogGridProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const visible = blogs.slice(start, start + ITEMS_PER_PAGE);

  const featured = visible.slice(0, 3);
  const rest = visible.slice(3);

  return (
    <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Top 3 — card grid */}
        <div className="grid grid-cols-1 items-start gap-x-6 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((blog, i) => (
            <Reveal key={blog.slug} delay={i * 80} className="group">
              <div
                className={cn(
                  "rounded-xl border border-transparent p-1 -m-1",
                  "transition-[border-color,box-shadow] duration-[680ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]",
                  "hover:border-[rgba(91,91,214,0.18)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]"
                )}
              >
                <Link href={`${basePath}/${blog.slug}`} className="block">
                  <figure className="h-[388px] overflow-hidden rounded-lg">
                    <Image
                      width={400}
                      height={388}
                      src={blog.thumbnail}
                      alt={blog.title}
                      className="blog-card-media h-full w-full object-cover"
                    />
                  </figure>
                </Link>

                <p className="mb-4 mt-6 text-xs font-medium uppercase tracking-[0.12em] text-text-tertiary">
                  {blog.date}
                </p>

                <Link href={`${basePath}/${blog.slug}`}>
                  <h3 className="blog-card-title mb-6 text-2xl font-medium leading-tight tracking-tight text-text-primary md:text-3xl lg:text-[32px]">
                    {blog.title}
                  </h3>
                </Link>

                <Link
                  href={`${basePath}/${blog.slug}`}
                  className="blog-card-meta inline-flex items-center text-sm font-medium text-text-secondary"
                >
                  {blog.readingTime} min read
                  <ArrowIcon />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Remaining — horizontal list cards */}
        {rest.length > 0 && (
          <div className="mt-12 space-y-10 md:mt-[70px]">
            {rest.map((blog, i) => (
              <Reveal
                key={blog.slug}
                delay={i * 60}
                className="group blog-row-card flex flex-col-reverse items-center gap-x-6 gap-y-8 rounded-xl border border-edge p-0 lg:flex-row lg:p-10"
              >
                <div className="flex-1 max-lg:px-7 max-lg:pb-7">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-text-tertiary">
                    {blog.date}
                  </p>
                  <Link href={`${basePath}/${blog.slug}`}>
                    <h3 className="blog-card-title mb-6 mt-4 text-2xl font-medium leading-tight tracking-tight text-text-primary md:text-3xl lg:mb-8">
                      {blog.title}
                    </h3>
                  </Link>
                  <Link
                    href={`${basePath}/${blog.slug}`}
                    className="blog-card-meta inline-flex items-center text-sm font-medium text-text-secondary"
                  >
                    {blog.readingTime} min read
                    <ArrowIcon />
                  </Link>
                </div>

                <Link
                  href={`${basePath}/${blog.slug}`}
                  className="max-lg:w-full"
                >
                  <figure className="h-96 w-full overflow-hidden rounded-lg lg:h-[190px] lg:w-[464px]">
                    <Image
                      src={blog.thumbnail}
                      width={464}
                      height={190}
                      alt={blog.title}
                      className="blog-card-media h-full w-full object-cover"
                    />
                  </figure>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </section>
  );
}
