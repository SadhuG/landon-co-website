/**
 * Fills the dashboard (Sanity) with the site's content: 12 projects, Studio,
 * Contact details and Homepage projects, with their images.
 *
 *   pnpm import:content
 *
 * Safe to run again: documents have fixed ids and are replaced, images are
 * matched by their contents (an image already in Sanity is reused, never
 * duplicated), and any unpublished edits to these documents are discarded,
 * so everything ends up published. Checks every image file exists before
 * writing anything. Needs SANITY_API_WRITE_TOKEN (an Editor token) in
 * .env.local; the token is never printed.
 */
import { createHash } from "node:crypto";
import { createReadStream, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@sanity/client";
import { config } from "dotenv";
import { LexoRank } from "lexorank";
import data from "../../docs/content/projects.json";
import { localSource } from "../../src/content/local-source";
import {
  type AssetMap,
  imagePlan,
  toContactDoc,
  toHomepageDoc,
  toProjectDoc,
  toStudioDoc,
} from "./mapping";

const ROOT = path.resolve(__dirname, "../..");
const PUBLIC = path.join(ROOT, "public");

function env(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    console.error(`Missing ${name} in .env.local`);
    process.exit(1);
  }
  return value;
}

async function main() {
  config({ path: path.join(ROOT, ".env.local"), quiet: true });
  const { apiVersion } = await import("../../src/sanity/env");
  const client = createClient({
    projectId: env("NEXT_PUBLIC_SANITY_PROJECT_ID"),
    dataset: env("NEXT_PUBLIC_SANITY_DATASET"),
    apiVersion,
    token: env("SANITY_API_WRITE_TOKEN"),
    useCdn: false,
    // See drafts too, so leftover unpublished edits can be removed.
    perspective: "raw",
  });

  // 1. Every file must be there before anything is written.
  const plan = imagePlan(data.projects, data.studio);
  const missing = [...plan.values()].filter(
    (src) => !existsSync(path.join(PUBLIC, src)),
  );
  if (missing.length) {
    console.error(
      `Missing image files (run \`pnpm images\`), nothing was changed:\n${missing
        .map((src) => `  public${src}`)
        .join("\n")}`,
    );
    process.exit(1);
  }

  // 2. Upload each image once; reuse any already in Sanity (same contents).
  const files = [...plan].map(([file, src]) => {
    const full = path.join(PUBLIC, src);
    const sha1 = createHash("sha1").update(readFileSync(full)).digest("hex");
    return { file, src, full, sha1 };
  });
  const existing = await client.fetch<{ _id: string; sha1hash: string }[]>(
    `*[_type == "sanity.imageAsset" && sha1hash in $hashes]{_id, sha1hash}`,
    { hashes: files.map((f) => f.sha1) },
  );
  const byHash = new Map(existing.map((a) => [a.sha1hash, a._id]));
  const assets: AssetMap = {};
  let uploaded = 0;
  const queue = [...files];
  const worker = async () => {
    for (let f = queue.shift(); f; f = queue.shift()) {
      let id = byHash.get(f.sha1);
      if (!id) {
        const filename = f.src.replace(/^\/images\//, "").replace(/\//g, "-");
        const asset = await client.assets.upload(
          "image",
          createReadStream(f.full),
          { filename },
        );
        id = asset._id;
        byHash.set(f.sha1, id);
        uploaded++;
      }
      assets[f.file] = id;
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));

  // 3. Build the documents. Projects are ranked in the site's order
  //    (Residential, then Commercial, each as on the Projects page).
  const siteOrder = (await localSource.getProjects()).map((p) => p.code);
  const ranked = [...data.projects].sort(
    (a, b) => siteOrder.indexOf(a.code) - siteOrder.indexOf(b.code),
  );
  let rank = LexoRank.min();
  const projects = ranked.map((p) => {
    rank = rank.genNext().genNext();
    return toProjectDoc(p, assets, rank.toString());
  });
  const studio = toStudioDoc(data.studio, assets);
  const docs: { _id: string; _type: string }[] = [
    ...projects,
    studio,
    toContactDoc(data.studio),
    toHomepageDoc(data.projects),
  ];

  // 4. One transaction: replace each published document and drop any
  //    unpublished edits to it (only drafts that exist, so the dashboard's
  //    history doesn't show a "Discarded draft" on every run).
  const drafts = await client.fetch<string[]>(`*[_id in $ids]._id`, {
    ids: docs.map((doc) => `drafts.${doc._id}`),
  });
  const tx = client.transaction();
  for (const doc of docs) tx.createOrReplace(doc);
  for (const id of drafts) tx.delete(id);
  await tx.commit({ visibility: "sync" });

  console.log(
    `${projects.length} projects, 1 studio (${studio.people.length} people), 1 contact, 1 homepage, ${plan.size} images (${uploaded} uploaded, ${plan.size - uploaded} already in Sanity)`,
  );
}

main().catch((err: unknown) => {
  // Print the message only: error objects can carry request headers.
  console.error(err instanceof Error ? err.message : "Import failed");
  process.exit(1);
});
