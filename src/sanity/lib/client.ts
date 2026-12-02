import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

/**
 * Read-only client for published content (the public site). It skips
 * Sanity's API CDN: Next already caches every query (src/content/sanity.ts),
 * and the CDN can answer with the old version for a while after a publish,
 * which Next would then keep for another round.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});
