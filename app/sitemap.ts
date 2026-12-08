import type { MetadataRoute } from "next";
import { getPosts } from "@/data/posts";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/practice`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/workflow`, lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/projects`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: "2026-12-07", changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
  ];

  const articles = getPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pages, ...articles];
}
