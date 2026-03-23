"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const lenis = useLenis();

  useEffect(() => {
    lenis?.scrollTo(100, { immediate: true });
  }, [currentPage, lenis]);

  if (totalPages <= 1) return null;

  return (
    <div className="mt-16 md:mt-24">
      <ul className="flex flex-wrap items-center justify-center gap-3">
        {/* Previous */}
        <li>
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex size-10 items-center justify-center rounded-md border border-edge text-sm transition-[background-color,color,border-color,opacity] duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40 lg:size-14"
          >
            <svg
              width="18"
              height="16"
              viewBox="0 0 18 16"
              fill="none"
              className="h-3 w-[18px] stroke-current lg:h-4"
            >
              <path
                d="M17.25 8H0.75M0.75 8L7.5 1.25M0.75 8L7.5 14.75"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </li>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <li key={page}>
            <button
              onClick={() => onPageChange(page)}
              className={`flex size-10 items-center justify-center rounded-md text-sm transition-colors lg:size-14 ${
                page === currentPage
                  ? "bg-accent text-white"
                  : "text-text-secondary transition-[background-color,color] duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:bg-surface-hover hover:text-text-primary"
              }`}
            >
              {page}
            </button>
          </li>
        ))}

        {/* Next */}
        <li>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex size-10 items-center justify-center rounded-md border border-edge text-sm transition-[background-color,color,border-color,opacity] duration-[580ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40 lg:size-14"
          >
            <svg
              width="18"
              height="16"
              viewBox="0 0 18 16"
              fill="none"
              className="h-3 w-[18px] stroke-current lg:h-4"
            >
              <path
                d="M0.75 8H17.25M17.25 8L10.5 1.25M17.25 8L10.5 14.75"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </li>
      </ul>
    </div>
  );
}
