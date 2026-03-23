import fs from "fs";
import path from "path";
import matter from "gray-matter";

/** Static path under cwd so Turbopack doesn’t trace the whole repo (see next.config + blog build warning). */
const BLOG_DIR = path.join(
  /*turbopackIgnore: true*/ process.cwd(),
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
