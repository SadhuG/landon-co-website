/**
 * The Sanity source as the site uses it, cached by Next.
 *
 * - Public site: published content. Every publish reaches the site in
 *   seconds through the Sanity webhook (src/app/api/revalidate/route.ts),
 *   which drops all pages tagged "sanity" and clears Cloudflare.
 *   `<SanityLive>` also refreshes pages for anyone who has the site open.
 *   The one-day `cacheLife` (next.config.ts) is only a safety net in case a
 *   webhook is lost.
 * - Dashboard preview (draft mode): drafts, with click-to-edit markers.
 *   Next re-runs cached functions on every request in draft mode and keeps
 *   nothing, so drafts never reach the public cache.
 */
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { sanityFetch } from "@/sanity/lib/live";
import { createSanitySource } from "./sanity-source";

async function fetchContent<T>(
  query: string,
  params: Record<string, string> = {},
): Promise<T> {
  "use cache";
  const { isEnabled: preview } = await draftMode();
  const { data } = await sanityFetch({
    query,
    params,
    perspective: preview ? "drafts" : "published",
    stega: preview,
  });
  cacheTag("sanity");
  cacheLife("default"); // one-day safety net, set in next.config.ts
  return data as T;
}

export const sanitySource = createSanitySource(fetchContent);
