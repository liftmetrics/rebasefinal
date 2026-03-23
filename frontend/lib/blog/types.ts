/**
 * Blog frontmatter + body — shared types only (no fs, no runtime coupling to Next config).
 */
export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  thumbnail: string;
  featureImage: string;
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  content: string;
}
