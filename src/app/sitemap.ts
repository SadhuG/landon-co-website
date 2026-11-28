import type { MetadataRoute } from "next";
import { content } from "@/content";
import { SITE_URL } from "@/lib/site-meta";

/**
 * Pages search engines should list: every site page and every live project.
 * Left out: /contact/sent (noindex) and /admin.
 */
export const SITEMAP_PAGES = [
  "/",
  "/projects",
  "/services",
  "/process",
  "/studio",
  "/contact",
  "/terms",
  "/privacy",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await content.getProjects();
  return [
    ...SITEMAP_PAGES.map((path) => ({
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
