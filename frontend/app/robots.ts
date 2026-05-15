import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rebase.co";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/home1",
        "/home2",
        "/home3",
        "/build1",
        "/build2",
        "/grow1",
        "/grow2",
      ],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
