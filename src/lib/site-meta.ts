import type { Metadata } from "next";
import { metaCopy } from "@/copy/meta";
import { brand } from "@/copy/shell";

/**
 * The site's public address, for absolute links in metadata, the sitemap and
 * robots.txt. Set NEXT_PUBLIC_SITE_URL when the domain is known; until then
 * it is a placeholder.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://landon.co"
).replace(/\/+$/, "");

/** Open Graph images are 1200 × 630 JPEGs in public/og (made by `pnpm og`). */
export const OG_SIZE = { width: 1200, height: 630 } as const;
export const DEFAULT_OG_IMAGE = "/og/default.jpg";
export const projectOgImage = (slug: string) => `/og/projects/${slug}.jpg`;

/**
 * Title, description, canonical address and the Open Graph / X card for one
 * page. Open Graph fields don't merge across layouts in Next, so every page
 * sets the whole block through here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = metaCopy.ogImageAlt,
}: {
  /** Page name, e.g. "Projects"; omitted on the homepage. */
  title?: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const fullTitle = title ? `${title} · ${brand.name}` : brand.name;
  const images = [{ url: image, ...OG_SIZE, alt: imageAlt }];
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: "en_IN",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}
