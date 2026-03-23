import fs from "fs";
import path from "path";
import matter from "gray-matter";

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

export function getMarkdownData(folder: string): BlogPost[] {
  const dir = path.join(process.cwd(), folder);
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

export function getMarkdownContent(folder: string, slug: string) {
  const file = path.join(process.cwd(), folder, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}
