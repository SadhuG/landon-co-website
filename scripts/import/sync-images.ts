/**
 * Brings the project photos in the dashboard (Sanity) up to date with the
 * files in public/images, without touching anything else.
 *
 *   pnpm images        # export the design files to public/images first
 *   pnpm sync:images   # then this
 *
 * For each project, the main image and each gallery picture are compared with
 * the local file by contents (SHA-1). Only pictures that differ are replaced:
 * the file is uploaded (or an identical image already in Sanity is reused) and
 * just that image's reference is changed, so alt text, captions, order and any
 * other edits made in the dashboard stay as they are. A gallery is matched by
 * position, and skipped with a warning if its length no longer matches.
 * Unpublished drafts are left alone. Add --dry-run to only list what would
 * change. Needs SANITY_API_WRITE_TOKEN in .env.local; it is never printed.
 */
import { createHash } from "node:crypto";
import { createReadStream, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import { config } from "dotenv";
import data from "../../docs/content/projects.json";
import { projectImageSrc } from "../../src/content/image-paths";
import { toSlug } from "../../src/lib/slug";
import { PROJECT_IMAGES } from "./images";
import { projectId } from "./mapping";

const ROOT = path.resolve(__dirname, "../..");
const PUBLIC = path.join(ROOT, "public");
const dryRun = process.argv.includes("--dry-run");

type Remote = {
  _id: string;
  main: string | null;
  gallery: { _key: string; sha1: string | null }[] | null;
};

function env(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    console.error(`Missing ${name} in .env.local`);
    process.exit(1);
  }
  return value;
}

const sha1Of = (full: string) =>
  createHash("sha1").update(readFileSync(full)).digest("hex");

async function main() {
  config({ path: path.join(ROOT, ".env.local"), quiet: true });
  const { apiVersion } = await import("../../src/sanity/env");
  const client = createClient({
    projectId: env("NEXT_PUBLIC_SANITY_PROJECT_ID"),
    dataset: env("NEXT_PUBLIC_SANITY_DATASET"),
    apiVersion,
    token: env("SANITY_API_WRITE_TOKEN"),
    useCdn: false,
    perspective: "published",
  });

  const remote = await client.fetch<Remote[]>(
    `*[_type == "project"]{_id, "main": mainImage.asset->sha1hash,
      "gallery": gallery[]{_key, "sha1": image.asset->sha1hash}}`,
  );
  const byId = new Map(remote.map((r) => [r._id, r]));

  /** Uploads a local file, or reuses an identical image already in Sanity. */
  const assetFor = async (full: string, sha1: string, src: string) => {
    const existing = await client.fetch<string | null>(
      `*[_type == "sanity.imageAsset" && sha1hash == $sha1][0]._id`,
      { sha1 },
    );
    if (existing) return existing;
    const filename = src.replace(/^\/images\//, "").replace(/\//g, "-");
    const asset = await client.assets.upload("image", createReadStream(full), {
      filename,
    });
    return asset._id;
  };

  let changed = 0;
  for (const p of data.projects) {
    const files = PROJECT_IMAGES[p.code];
    const doc = byId.get(projectId(p.code));
    if (!files || !doc) {
      console.warn(`${p.name}: not in the dashboard or not mapped, skipped`);
      continue;
    }
    const slug = toSlug(p.name);
    const local = (file: string) => {
      const src = projectImageSrc(slug, file);
      const full = path.join(PUBLIC, src);
      if (!existsSync(full))
        throw new Error(`Missing public${src} (run \`pnpm images\`)`);
      return { src, full, sha1: sha1Of(full) };
    };

    const set: Record<string, string> = {};
    const main = local(files.main);
    if (main.sha1 !== doc.main) {
      set["mainImage.asset._ref"] = dryRun
        ? main.src
        : await assetFor(main.full, main.sha1, main.src);
    }
    const gallery = doc.gallery ?? [];
    if (gallery.length !== files.gallery.length) {
      console.warn(
        `${p.name}: the dashboard has ${gallery.length} gallery pictures, the files ${files.gallery.length}; gallery skipped`,
      );
    } else {
      for (const [i, file] of files.gallery.entries()) {
        const pic = local(file);
        if (pic.sha1 === gallery[i].sha1) continue;
        set[`gallery[_key=="${gallery[i]._key}"].image.asset._ref`] = dryRun
          ? pic.src
          : await assetFor(pic.full, pic.sha1, pic.src);
      }
    }

    const count = Object.keys(set).length;
    if (!count) continue;
    changed += count;
    if (dryRun) {
      console.log(`${p.name}: would replace ${Object.values(set).join(", ")}`);
    } else {
      await client.patch(doc._id).set(set).commit({ visibility: "sync" });
      console.log(`${p.name}: replaced ${count} picture(s)`);
    }
  }
  console.log(
    changed
      ? `${changed} picture(s) ${dryRun ? "would change" : "updated"}`
      : "All project pictures are up to date",
  );
}

main().catch((err: unknown) => {
  // Print the message only: error objects can carry request headers.
  console.error(err instanceof Error ? err.message : "Sync failed");
  process.exit(1);
});
