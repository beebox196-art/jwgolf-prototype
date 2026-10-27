import type { MetadataRoute } from "next";

const BASE_URL = "https://jwgolf.co.uk";

/**
 * sitemap.xml for https://jwgolf.co.uk
 *
 * One entry per public page. `lastMod` is the date of this infrastructure
 * pass; change it when page content actually changes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-10-27");

  const routes: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.9 },
    { path: "/lessons", changeFrequency: "monthly", priority: 0.9 },
    { path: "/custom-fitting", changeFrequency: "monthly", priority: 0.9 },
    { path: "/story", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
