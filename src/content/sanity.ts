/**
 * The Sanity source as the site uses it: published content only, cached by
 * Next. A publish shows within a minute: this cache and the page's own
 * cache around it each refresh after 30 s, so the slowest case is about
 * 2 × 30 s. Every entry is tagged "sanity", so a publish webhook can also
 * clear it at once with `revalidateTag`.
 */
import { cacheLife, cacheTag } from "next/cache";
import { client } from "@/sanity/lib/client";
import { createSanitySource } from "./sanity-source";

const FRESH_WITHIN = { stale: 300, revalidate: 30, expire: 3600 };

async function fetchPublished<T>(
  query: string,
  params: Record<string, string> = {},
): Promise<T> {
  "use cache";
  cacheLife(FRESH_WITHIN);
  cacheTag("sanity");
  return client.fetch<T>(query, params);
}

export const sanitySource = createSanitySource(fetchPublished);
