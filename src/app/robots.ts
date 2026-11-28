import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-meta";

/** robots.txt: the whole site is open to search engines except the dashboard. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
