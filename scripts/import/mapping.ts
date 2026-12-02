/**
 * Turns docs/content/projects.json and the image map into Sanity documents.
 * Pure: no network and no file reads, so it is unit-tested
 * (tests/import/mapping.test.ts). `run.ts` uploads the images and writes the
 * documents.
 *
 * Text and alt text match the site's local content (src/content/local-source.ts)
 * exactly, so phase 13 can switch the site to Sanity with no visible change.
 */
import { createHash } from "node:crypto";
import type data from "../../docs/content/projects.json";
import {
  drawingSrc,
  portraitSrc,
  projectImageSrc,
} from "../../src/content/image-paths";
import { toSlug } from "../../src/lib/slug";
import {
  type DrawingFile,
  PROJECT_DRAWINGS,
  PROJECT_IMAGES,
  TEAM_PORTRAITS,
} from "./images";

export type SourceProject = (typeof data.projects)[number];
export type SourceStudio = typeof data.studio;

/** Design file path (relative to assets/design) → Sanity image asset `_id`. */
export type AssetMap = Record<string, string>;

type Reference = { _type: "reference"; _ref: string };
export type ImageWithAlt = {
  _type: "imageWithAlt";
  asset: Reference;
  alt: string;
};
export type GalleryItem = {
  _type: "galleryItem";
  _key: string;
  image: ImageWithAlt;
  caption: string;
};
export type ProjectDoc = {
  _id: string;
  _type: "project";
  name: string;
  code: string;
  type: "residential" | "commercial";
  location: string;
  year: string;
  oneLiner: string;
  mainImage: ImageWithAlt;
  brief: string;
  whatWeDid: string;
  gallery: GalleryItem[];
  drawings: GalleryItem[];
  quote: string;
  client: string;
  size: string;
  services: string;
  slug: { _type: "slug"; current: string };
  orderRank: string;
};
export type PersonItem = {
  _type: "person";
  _key: string;
  name: string;
  role: string;
  portrait: ImageWithAlt;
};
export type StudioDoc = {
  _id: "studio";
  _type: "studio";
  founded: string;
  teamSize: string;
  handedOver: string;
  city: string;
  people: PersonItem[];
};
export type ContactDoc = {
  _id: "contactDetails";
  _type: "contactDetails";
  address: string[];
  phone: string;
  whatsapp: string;
  email: string;
  careers: string;
  hours: string;
};
type Pick = Reference & { _key: string; _weak: true };
export type HomepageDoc = {
  _id: "homepageProjects";
  _type: "homepageProjects";
  featured: Pick[];
  recentWork: Pick[];
};

/** "P—021" → "project-021" */
export function projectId(code: string): string {
  const digits = /(\d{3})$/.exec(code)?.[1];
  if (!digits) throw new Error(`Not a project code: ${code}`);
  return `project-${digits}`;
}

/** A short, stable `_key` for an array item. */
const keyOf = (...parts: (string | number)[]) =>
  createHash("sha1").update(parts.join("|")).digest("hex").slice(0, 12);

/** "Salt House, The pool court" (same rule as the site's alt text). */
const captionAlt = (name: string, caption: string) =>
  `${name}, ${caption.replace(/\.$/, "")}`;

function image(file: string, alt: string, assets: AssetMap): ImageWithAlt {
  const id = assets[file];
  if (!id) throw new Error(`No uploaded image for ${file}`);
  return {
    _type: "imageWithAlt",
    asset: { _type: "reference", _ref: id },
    alt,
  };
}

/** Pairs captions with files in order; both lists must be the same length. */
export function galleryItems(
  captions: string[],
  files: string[],
  assets: AssetMap,
  name: string,
): GalleryItem[] {
  if (captions.length !== files.length)
    throw new Error(
      `${name}: ${captions.length} captions for ${files.length} pictures`,
    );
  return files.map((file, i) => ({
    _type: "galleryItem",
    _key: keyOf(file, i),
    image: image(file, captionAlt(name, captions[i]), assets),
    caption: captions[i],
  }));
}

export function drawingItems(
  drawings: DrawingFile[],
  assets: AssetMap,
  name: string,
): GalleryItem[] {
  return galleryItems(
    drawings.map((d) => d.caption),
    drawings.map((d) => d.file),
    assets,
    name,
  );
}

export function toProjectDoc(
  p: SourceProject,
  assets: AssetMap,
  rank: string,
): ProjectDoc {
  const files = PROJECT_IMAGES[p.code];
  const drawings = PROJECT_DRAWINGS[p.code];
  if (!files || !drawings) throw new Error(`No images mapped for ${p.code}`);
  return {
    _id: projectId(p.code),
    _type: "project",
    name: p.name,
    code: p.code,
    type: p.type.toLowerCase() === "commercial" ? "commercial" : "residential",
    location: p.location,
    year: p.year,
    oneLiner: p.oneLiner,
    mainImage: image(files.main, `${p.name}, ${p.location}`, assets),
    brief: p.brief,
    whatWeDid: p.whatWeDid,
    gallery: galleryItems(p.captions, files.gallery, assets, p.name),
    drawings: drawingItems(drawings, assets, p.name),
    quote: p.quote,
    client: p.client,
    size: p.size,
    services: p.services,
    slug: { _type: "slug", current: toSlug(p.name) },
    orderRank: rank,
  };
}

export function toStudioDoc(s: SourceStudio, assets: AssetMap): StudioDoc {
  return {
    _id: "studio",
    _type: "studio",
    founded: s.founded,
    teamSize: s.team,
    handedOver: s.handedOver,
    city: s.city,
    people: s.people.map((person, i) => {
      const file = TEAM_PORTRAITS[person.name];
      if (!file) throw new Error(`No portrait mapped for ${person.name}`);
      return {
        _type: "person",
        _key: keyOf(file, i),
        name: person.name,
        role: person.role,
        portrait: image(
          file,
          `Portrait of ${person.name}, ${person.role}`,
          assets,
        ),
      };
    }),
  };
}

export function toContactDoc(s: SourceStudio): ContactDoc {
  return {
    _id: "contactDetails",
    _type: "contactDetails",
    address: s.address,
    phone: s.phone,
    whatsapp: s.whatsapp,
    email: s.mail,
    careers: s.careers,
    hours: s.hours,
  };
}

const pick = (code: string, i: number): Pick => {
  const _ref = projectId(code);
  return { _type: "reference", _ref, _key: keyOf(_ref, i), _weak: true };
};
const heroSlide = (p: SourceProject) =>
  Number(/Hero slide (\d+)/i.exec(p.homepage)?.[1] ?? NaN);

/**
 * Featured: the four "Hero slide N, grid" projects in slide order.
 * Recent work: the "carousel" projects in projects.json order (Basalt House
 * is listed first, then the seven "Carousel" projects).
 */
export function toHomepageDoc(projects: SourceProject[]): HomepageDoc {
  const featured = projects
    .filter((p) => /grid/i.test(p.homepage) && !Number.isNaN(heroSlide(p)))
    .sort((a, b) => heroSlide(a) - heroSlide(b));
  const recentWork = projects.filter((p) => /carousel/i.test(p.homepage));
  return {
    _id: "homepageProjects",
    _type: "homepageProjects",
    featured: featured.map((p, i) => pick(p.code, i)),
    recentWork: recentWork.map((p, i) => pick(p.code, i)),
  };
}

/**
 * What to upload: design file (the image map's key) → the graded WebP the
 * site serves for it, under public/. Uploading the site's files keeps the
 * Figma photo grade (baked in by `pnpm images`) and the 2400px size limit.
 */
export function imagePlan(
  projects: SourceProject[],
  studio: SourceStudio,
): Map<string, string> {
  const plan = new Map<string, string>();
  const add = (file: string, src: string) => {
    const existing = plan.get(file);
    if (existing && existing !== src)
      throw new Error(`${file} is served as both ${existing} and ${src}`);
    plan.set(file, src);
  };
  for (const p of projects) {
    const slug = toSlug(p.name);
    const files = PROJECT_IMAGES[p.code];
    const drawings = PROJECT_DRAWINGS[p.code];
    if (!files || !drawings) throw new Error(`No images mapped for ${p.code}`);
    for (const file of [files.main, ...files.gallery])
      add(file, projectImageSrc(slug, file));
    drawings.forEach((d, i) => add(d.file, drawingSrc(slug, i + 1)));
  }
  for (const person of studio.people) {
    const file = TEAM_PORTRAITS[person.name];
    if (!file) throw new Error(`No portrait mapped for ${person.name}`);
    add(file, portraitSrc(file));
  }
  for (const [file, src] of plan)
    if (/jaali/i.test(file) || /jaali/i.test(src))
      throw new Error(`Banned image: ${file}`);
  return plan;
}
