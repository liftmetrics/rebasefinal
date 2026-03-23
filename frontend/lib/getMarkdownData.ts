import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";

/**
 * Resolve blog markdown from this file’s location (not process.cwd()) so Turbopack
 * doesn’t trace the whole repo / next.config for NFT output.
 */
const BLOG_DIR = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "data",
  "blogs"
);

export interface BlogPost {
  slug: string;
  content: string;
  title: string;
  description: string;
  date: string;
  thumbnail: string;
  featureImage: string;
  [key: string]: unknown;
}

export function getMarkdownData(): BlogPost[] {
  const dir = BLOG_DIR;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { data, content } = matter(raw);
    return {
      ...data,
      slug: file.replace(".md", ""),
      content,
    } as BlogPost;
  });
}

export function getMarkdownContent(slug: string) {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}
