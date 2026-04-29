import "server-only";

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import type { ContentPost, ContentFrontmatter } from "./types";

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));
const BLOG_DIR = path.join(MODULE_DIR, "..", "..", "data", "blogs");
const CASE_STUDY_DIR = path.join(MODULE_DIR, "..", "..", "data", "case-studies");

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 238));
}

function loadDir(dir: string, type: "blog" | "case-study"): ContentPost[] {
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const fm = data as ContentFrontmatter;
      return {
        ...fm,
        type: type,
        slug: file.replace(/\.md$/, ""),
        content,
        readingTime: estimateReadingTime(content),
      } satisfies ContentPost;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getMarkdownData(): ContentPost[] {
  return loadDir(BLOG_DIR, "blog");
}

export function getCaseStudies(): ContentPost[] {
  return loadDir(CASE_STUDY_DIR, "case-study");
}

export function getMarkdownContent(slug: string): matter.GrayMatterFile<string> {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}

export function getCaseStudyContent(slug: string): matter.GrayMatterFile<string> {
  const file = path.join(CASE_STUDY_DIR, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}

/** Find posts that share tags with the given post */
export function getRelatedPosts(
  currentSlug: string,
  allPosts: ContentPost[],
  limit = 3
): ContentPost[] {
  const current = allPosts.find((p) => p.slug === currentSlug);
  if (!current?.tags) {
    return allPosts.filter((p) => p.slug !== currentSlug).slice(0, limit);
  }
  const currentTags = current.tags.split(",").map((t) => t.trim().toLowerCase());
  const scored = allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => {
      const pTags = (p.tags || "").split(",").map((t) => t.trim().toLowerCase());
      const overlap = currentTags.filter((t) => pTags.includes(t)).length;
      return { post: p, score: overlap };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.post);
}
