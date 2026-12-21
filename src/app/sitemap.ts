import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/catering", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/menu", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/our-story", priority: 0.6, changeFrequency: "monthly" as const },
  {
    path: "/find-the-trailer",
    priority: 0.6,
    changeFrequency: "daily" as const,
  },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-20");

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
