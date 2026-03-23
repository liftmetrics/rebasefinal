import "server-only";

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import type { BlogFrontmatter, BlogPost } from "./types";

/**
 * Absolute path to markdown files, resolved from this module (not process.cwd()).
 * From `lib/blog/` → repo `frontend/data/blogs` in dev, build, and Vercel.
 */
const BLOG_DIR = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "data",
  "blogs"
);

export function getMarkdownData(): BlogPost[] {
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);
    return {
      ...(data as BlogFrontmatter),
      slug: file.replace(/\.md$/, ""),
      content,
    };
  });
}

/** Parsed markdown file; `data` is YAML frontmatter (typed loosely by gray-matter). */
export function getMarkdownContent(slug: string): matter.GrayMatterFile<string> {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}
