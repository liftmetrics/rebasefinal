/**
 * Shared blog/case-study types — no fs, no runtime coupling to Next config.
 */

export type ContentType = "blog" | "case-study";

export interface ContentFrontmatter {
  title: string;
  description: string;
  date: string;
  thumbnail: string;
  featureImage: string;
  /** Short summary for AEO — displayed at top of article */
  summary?: string;
  /** Comma-separated tags for related post matching */
  tags?: string;
  /** FAQ pairs for structured data + FAQ block */
  faq?: { question: string; answer: string }[];
  /** Case study specific */
  client?: string;
  industry?: string;
  role?: string;
  headline?: string;
  /** Content type discriminator */
  type?: ContentType;
}

export interface ContentPost extends ContentFrontmatter {
  slug: string;
  content: string;
  /** Calculated reading time in minutes */
  readingTime: number;
}

/** Legacy aliases for backwards compat */
export type BlogFrontmatter = ContentFrontmatter;
export type BlogPost = ContentPost;
