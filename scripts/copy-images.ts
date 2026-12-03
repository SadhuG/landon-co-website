/**
 * Copies the images the site uses from assets/design/ into public/images/ as
 * WebP (longest side ≤ 3840px; detailed versions in generated/detail are used when present), baking the Figma photo grade into photos
 * (scripts/photo-grade.ts; drawings, portraits and 404 drawings stay ungraded), then records each file's size in
 * src/content/image-sizes.json. Run by hand with `pnpm images` whenever the
 * design images change; public/images/ is committed, assets/ is not.
 *
 * public/images/ is rebuilt from scratch, so it only ever holds mapped files.
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import sharp from "sharp";
import data from "../docs/content/projects.json";
import {
  drawingSrc,
  portraitSrc,
  projectImageSrc,
} from "../src/content/image-paths";
import { toSlug } from "../src/lib/slug";
import {
  PROJECT_DRAWINGS,
  PROJECT_IMAGES,
  TEAM_PORTRAITS,
} from "./import/images";
import { gradePixels, isGraded } from "./photo-grade";

const ROOT = path.resolve(__dirname, "..");
const ASSETS = path.join(ROOT, "assets/design");
const PUBLIC = path.join(ROOT, "public");
const OUT = path.join(PUBLIC, "images");
const SIZES = path.join(ROOT, "src/content/image-sizes.json");
/* 3840 so full-bleed photos stay sharp on wide and high-density screens;
   Next's image optimiser serves smaller files to smaller screens. */
const MAX_SIDE = 3840;
const DETAIL = "generated/detail";

/**
 * The detailed version of a design file, when there is one: Codex re-rendered
 * photos with finer detail (2026-12-03) into generated/detail/<same path>.png.
 */
const sourceOf = (file: string) => {
  const detailed = `${DETAIL}/${file.replace(/\.(png|jpe?g)$/i, ".png")}`;
  return existsSync(path.join(ASSETS, detailed)) ? detailed : file;
};
const BANNED = /jaali|pepper-vine|courtyard-house|neem-row-house/i;

/** public src → asset path (relative to assets/design) */
const plan = new Map<string, string>();
const add = (src: string, file: string) => {
  const existing = plan.get(src);
  if (existing && existing !== file)
    throw new Error(`${src} mapped twice: ${existing}, ${file}`);
  plan.set(src, file);
};
const imagesIn = (dir: string) =>
  readdirSync(path.join(ASSETS, dir))
    .filter((f) => /\.(png|jpe?g)$/i.test(f))
    .sort()
    .map((f) => `${dir}/${f}`);
const stemOf = (file: string) => path.basename(file, path.extname(file));

// Projects (live only): photos and drawings, from the shared image map.
const drawingCaptionChecks: [string, string[]][] = [];
for (const p of data.projects) {
  const files = PROJECT_IMAGES[p.code];
  if (!files) throw new Error(`No images mapped for ${p.code}`);
  const drawings = PROJECT_DRAWINGS[p.code];
  if (!drawings) throw new Error(`No drawings mapped for ${p.code}`);
  const slug = toSlug(p.name);
  for (const file of [files.main, ...files.gallery])
    add(projectImageSrc(slug, file), file);
  drawings.forEach((d, i) => add(drawingSrc(slug, i + 1), d.file));
  const dir = path.posix.dirname(drawings[0].file);
  if (dir.startsWith("generated/drawings/"))
    drawingCaptionChecks.push([
      `${dir}/captions.json`,
      drawings.map((d) => d.caption),
    ]);
}
for (const file of Object.values(TEAM_PORTRAITS)) add(portraitSrc(file), file);

// Site images (see src/content/site-images.ts).
add(
  "/images/projects/basalt-house/a1-drawing.webp",
  "generated/basalt-house/set-a/a1-drawing.png",
);
for (const file of imagesIn("generated/studio")) {
  const stem = stemOf(file);
  if (stem.startsWith("e404-"))
    add(`/images/not-found/${stem.slice(5)}.webp`, file);
  else if (stem === "s00-studio") add("/images/studio/studio.webp", file);
  else add(`/images/deliverables/studio/${stem}.webp`, file);
}
for (const file of imagesIn("generated/site")) {
  add(`/images/deliverables/site/${stemOf(file)}.webp`, file);
}
add(
  "/images/studio/courtyard-dusk.webp",
  "generated/studio-courtyard-dusk.png",
);
add("/images/map/studio-map.webp", "generated/map/studio-map.png");
for (const file of imagesIn("photos").filter((f) => /\/process-\d+/.test(f))) {
  add(`/images/process/${stemOf(file)}.webp`, file);
}

async function main() {
  if (!existsSync(ASSETS))
    throw new Error(
      `Missing ${ASSETS}. The raw design files stay on disk only.`,
    );
  for (const [src, file] of plan) {
    if (BANNED.test(src) || BANNED.test(file))
      throw new Error(`Banned image: ${file}`);
    if (!existsSync(path.join(ASSETS, file)))
      throw new Error(`Missing asset: ${file}`);
  }
  // Drawing captions are copied into scripts/import/images.ts; keep them in step.
  for (const [file, captions] of drawingCaptionChecks) {
    const source = JSON.parse(readFileSync(path.join(ASSETS, file), "utf8"));
    if (JSON.stringify(source) !== JSON.stringify(captions))
      throw new Error(`Drawing captions differ from ${file}`);
  }

  rmSync(OUT, { recursive: true, force: true });
  const sizes: Record<string, [number, number]> = {};
  const jobs = [...plan].sort(([a], [b]) => a.localeCompare(b));
  let next = 0;
  const worker = async () => {
    while (next < jobs.length) {
      const [src, file] = jobs[next++];
      const dest = path.join(PUBLIC, src);
      mkdirSync(path.dirname(dest), { recursive: true });
      const used = sourceOf(file);
      const resized = sharp(path.join(ASSETS, used))
        .rotate()
        .resize({
          width: MAX_SIDE,
          height: MAX_SIDE,
          fit: "inside",
          withoutEnlargement: true,
        })
        .toColourspace("srgb");
      const graded = isGraded(src);
      let out = resized;
      if (graded) {
        const { data, info: raw } = await resized
          .raw()
          .toBuffer({ resolveWithObject: true });
        gradePixels(data, raw.channels);
        out = sharp(data, {
          raw: { width: raw.width, height: raw.height, channels: raw.channels },
        });
      }
      const info = await out.webp({ quality: 82, effort: 5 }).toFile(dest);
      sizes[src] = [info.width, info.height];
      console.log(
        `${used} → ${src} (${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB${graded ? ", graded" : ""})`,
      );
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));

  // One entry per line, the way Prettier formats it, so re-runs leave no diff.
  const lines = Object.keys(sizes)
    .sort()
    .map((k) => `  ${JSON.stringify(k)}: [${sizes[k].join(", ")}]`);
  writeFileSync(SIZES, `{\n${lines.join(",\n")}\n}\n`);
  console.log(
    `\n${jobs.length} images written to public/images; sizes in src/content/image-sizes.json`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
