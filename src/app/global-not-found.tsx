import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/sections/not-found/not-found-message";
import { SiteDocument } from "@/components/site/site-document";
import { brand } from "@/copy/shell";
import { notFoundCopy } from "@/copy/not-found";

export const metadata: Metadata = {
  title: `${notFoundCopy.metaTitle} · ${brand.name}`,
};

/**
 * 404 for URLs no route matches (and unknown project slugs, rewritten here by
 * `src/proxy.ts`), with HTTP 404. The site's root layout sits inside the
 * (site) route group, and the Sanity dashboard gets its own root layout in
 * phase 10, so there is no single layout for Next to wrap a 404 in; this file
 * renders the whole site document itself (Figma 404 · Desktop · Design
 * 186:12274, Mobile 186:13130).
 */
export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <NotFoundMessage />
    </SiteDocument>
  );
}
