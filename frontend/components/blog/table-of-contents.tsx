"use client";

import { slugify } from "@/lib/slugify";
import { useEffect, useState, type ReactNode } from "react";

interface TableOfContentsProps {
  headings: string[];
  children?: ReactNode;
}

export function TableOfContents({ headings, children }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -80% 0px" }
    );

    for (const heading of headings) {
      const el = document.getElementById(slugify(heading));
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  return (
    <div>
      <h3 className="text-2xl font-medium text-text-primary md:text-3xl">
        Table of contents
      </h3>
      <ul className="mt-4 space-y-3 md:mt-6 lg:mt-8">
        {headings.map((heading) => {
          const slug = slugify(heading);
          return (
            <li key={heading}>
              <a
                href={`#${slug}`}
                className={`lenis-scroll-to block text-lg leading-7 transition-[color] duration-[520ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] ${
                  activeId === slug
                    ? "text-text-primary"
                    : "text-text-tertiary hover:text-text-secondary"
                }`}
              >
                {heading}
              </a>
            </li>
          );
        })}
      </ul>
      {children}
    </div>
  );
}
