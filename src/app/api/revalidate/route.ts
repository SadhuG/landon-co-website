/**
 * The publish signal. A Sanity webhook calls this on every publish, edit
 * or delete of published content:
 *
 * 1. Checks the message is signed with SANITY_REVALIDATE_SECRET (the same
 *    secret is entered on the webhook in Sanity's project settings).
 * 2. Drops every saved page built from Sanity content (tag "sanity", see
 *    src/content/sanity.ts). `expire: 0` means the next visitor gets a
 *    fresh page, never the old copy once more. That matters because
 *    Cloudflare would otherwise fetch and keep that old copy.
 * 3. Clears Cloudflare (src/lib/cloudflare-purge.ts).
 *
 * `parseBody` also waits a few seconds after a valid message, so Sanity's
 * API already returns the new content when the pages rebuild.
 *
 * If step 3 fails it answers 502, and Sanity retries the webhook.
 */
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { purgeCloudflare } from "@/lib/cloudflare-purge";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json(
      { message: "SANITY_REVALIDATE_SECRET is not set" },
      { status: 500 },
    );
  }

  const { isValidSignature } = await parseBody(request, secret);
  if (!isValidSignature) {
    return Response.json({ message: "Invalid signature" }, { status: 401 });
  }

  revalidateTag("sanity", { expire: 0 });
  const cloudflare = await purgeCloudflare();

  return Response.json(
    { revalidated: true, cloudflare, now: Date.now() },
    { status: cloudflare === "failed" ? 502 : 200 },
  );
}
