/**
 * Open Graph (link preview) images: a 1200 × 630 JPEG per project from its
 * main image, cropped around its hotspot, plus the site default (Villa
 * Aranya, the first hero slide). Written to public/og/ and committed.
 * Run with `pnpm og` (also part of `pnpm images`). Phase 13 can swap these
 * for Sanity image URLs (`?w=1200&h=630&fit=crop&fm=jpg`).
 */
import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { content, type SiteImage } from "../src/content";
import {
  DEFAULT_OG_IMAGE,
  OG_SIZE,
  projectOgImage,
} from "../src/lib/site-meta";

const PUBLIC = path.resolve(__dirname, "../public");
const OUT = path.join(PUBLIC, "og");
const DEFAULT_SLUG = "villa-aranya";

async function write(image: SiteImage, dest: string) {
  const file = path.join(PUBLIC, image.src);
  const scale = Math.max(
    OG_SIZE.width / image.width,
    OG_SIZE.height / image.height,
  );
  const w = Math.round(image.width * scale);
  const h = Math.round(image.height * scale);
  const fx = image.hotspot?.x ?? 0.5;
  const fy = image.hotspot?.y ?? 0.5;
  const left = Math.min(
    Math.max(Math.round(fx * w - OG_SIZE.width / 2), 0),
    w - OG_SIZE.width,
  );
  const top = Math.min(
    Math.max(Math.round(fy * h - OG_SIZE.height / 2), 0),
    h - OG_SIZE.height,
  );
  const out = path.join(PUBLIC, dest);
  mkdirSync(path.dirname(out), { recursive: true });
  const info = await sharp(file)
    .resize(w, h)
    .extract({ left, top, width: OG_SIZE.width, height: OG_SIZE.height })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log(`${image.src} → ${dest} (${Math.round(info.size / 1024)} KB)`);
}

async function main() {
  rmSync(OUT, { recursive: true, force: true });
  const projects = await content.getProjects();
  for (const p of projects) await write(p.mainImage, projectOgImage(p.slug));
  const home = projects.find((p) => p.slug === DEFAULT_SLUG);
  if (!home) throw new Error(`Default OG project ${DEFAULT_SLUG} missing`);
  await write(home.mainImage, DEFAULT_OG_IMAGE);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
