import type { Metadata } from "next";
import type { SiteImage } from "@/content";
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

/**
 * Open Graph images are 1200 × 630 JPEGs. A project shares its main image:
 * from Sanity, cropped to size on Sanity's CDN around the editor's focus
 * point; from the local files, the copy in public/og made by `pnpm og`. Other
 * pages share the site default in public/og.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;
export const DEFAULT_OG_IMAGE = "/og/default.jpg";
const SANITY_CDN = "https://cdn.sanity.io/";

export function projectOgImage(slug: string, image?: SiteImage): string {
  if (!image?.src.startsWith(SANITY_CDN)) return `/og/projects/${slug}.jpg`;
  const params = [
    `w=${OG_SIZE.width}`,
    `h=${OG_SIZE.height}`,
    "fit=crop",
    "fm=jpg",
    ...(image.hotspot
      ? [
          "crop=focalpoint",
          `fp-x=${image.hotspot.x}`,
          `fp-y=${image.hotspot.y}`,
        ]
      : []),
  ].join("&");
  return `${image.src}${image.src.includes("?") ? "&" : "?"}${params}`;
}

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
