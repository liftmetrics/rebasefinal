import Link from "next/link";
import type { ContentPost } from "@/lib/blog/types";

interface PostNavigationProps {
  previous: ContentPost | null;
  next: ContentPost | null;
  basePath?: string;
}

export function PostNavigation({ previous, next, basePath = "/blog" }: PostNavigationProps) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="Post navigation" className="mt-14 grid grid-cols-1 gap-4 border-t border-edge pt-10 md:grid-cols-2">
      {previous ? (
        <Link
          href={`${basePath}/${previous.slug}`}
          className="group flex flex-col rounded-xl border border-edge p-5 transition-[border-color] duration-300 hover:border-[rgba(91,91,214,0.28)]"
        >
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-tertiary">Previous</span>
          <span className="mt-2 text-[15px] font-medium leading-snug text-text-primary transition-colors duration-300 group-hover:text-accent">
            {previous.title}
          </span>
        </Link>
      ) : <div />}
      {next ? (
        <Link
          href={`${basePath}/${next.slug}`}
          className="group flex flex-col rounded-xl border border-edge p-5 text-right transition-[border-color] duration-300 hover:border-[rgba(91,91,214,0.28)] md:items-end"
        >
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-tertiary">Next</span>
          <span className="mt-2 text-[15px] font-medium leading-snug text-text-primary transition-colors duration-300 group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      ) : <div />}
    </nav>
  );
}
