/**
 * Where each design file is served from under public/. Shared by the content
 * layer and `scripts/copy-images.ts`, so both agree on file names.
 */
import sizes from "./image-sizes.json";
import type { SiteImage } from "./types";

const fileStem = (file: string) =>
  file
    .split("/")
    .pop()!
    .replace(/\.[^.]+$/, "");

/** "/images/projects/basalt-house/a4-finished.webp" */
export const projectImageSrc = (slug: string, file: string) =>
  `/images/projects/${slug}/${fileStem(file)}.webp`;

/** "/images/drawings/salt-house/1.webp": drawing n (1–3) of a project. */
export const drawingSrc = (slug: string, n: number) =>
  `/images/drawings/${slug}/${n}.webp`;

/** "/images/team/joseph-dsouza.webp" */
export const portraitSrc = (file: string) =>
  `/images/team/${fileStem(file)}.webp`;

const SIZES: Record<string, number[] | undefined> = sizes;

/** Builds a SiteImage, taking width and height from the copied file. */
export function siteImage(src: string, alt: string): SiteImage {
  const size = SIZES[src];
  if (!size) throw new Error(`No image at ${src}. Run \`pnpm images\`.`);
  return { src, alt, width: size[0], height: size[1] };
}
