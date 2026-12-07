/**
 * Clears Cloudflare's saved copies of the site after a publish, so the CDN
 * fetches fresh pages from Vercel. The whole zone is cleared: every page
 * shares the nav, footer and contact block, so one publish can touch them
 * all, and the site is small enough that refilling is cheap.
 *
 * Needs CLOUDFLARE_ZONE_ID and CLOUDFLARE_API_TOKEN (a token with only the
 * "Zone · Cache Purge" permission). Without them it does nothing, so local
 * runs and Vercel preview deployments work unchanged.
 */
export type PurgeResult = "purged" | "not configured" | "failed";

export async function purgeCloudflare(): Promise<PurgeResult> {
  const zone = process.env.CLOUDFLARE_ZONE_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!zone || !token) return "not configured";

  try {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/zones/${zone}/purge_cache`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ purge_everything: true }),
      },
    );
    if (res.ok) return "purged";
    console.error("Cloudflare purge failed", res.status, await res.text());
  } catch (err) {
    console.error("Cloudflare purge failed", err);
  }
  return "failed";
}
