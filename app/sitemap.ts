import type { MetadataRoute } from "next";
import { getPosts } from "@/data/posts";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: "2026-12-09",
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${SITE_URL}/process/pcb-poster.jpg`, `${SITE_URL}/icon.png`],
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: "2026-12-09",
      changeFrequency: "weekly",
      priority: 0.9,
      images: [
        `${SITE_URL}/projects/solar-bms-app-beta.jpeg`,
        `${SITE_URL}/projects/solar-bms-app-logo.png`,
        `${SITE_URL}/projects/exotic-innovations.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        `${SITE_URL}/capabilities/pcb-design.jpg`,
        `${SITE_URL}/capabilities/schematic-design.jpg`,
        `${SITE_URL}/capabilities/firmware.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/workflow`,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/software`,
      lastModified: "2026-12-26",
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/software/services`,
      lastModified: "2026-12-26",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/software/workflow`,
      lastModified: "2026-12-26",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/software/projects`,
      lastModified: "2026-12-26",
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: "2026-12-09",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const articles = getPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pages, ...articles];
}
