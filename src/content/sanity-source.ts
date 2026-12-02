/**
 * Content read from Sanity, in the same shapes as `localSource`, so pages
 * don't know which one they get. The queries live in
 * `src/sanity/lib/queries.ts`; how they are fetched and cached is passed in
 * (`src/content/sanity.ts` for the site, a stub in tests).
 */
import { stegaClean } from "next-sanity";
import {
  CONTACT_QUERY,
  HOMEPAGE_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_QUERY,
  STUDIO_QUERY,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type {
  CONTACT_QUERY_RESULT,
  HOMEPAGE_QUERY_RESULT,
  PROJECT_BY_SLUG_QUERY_RESULT,
  PROJECTS_QUERY_RESULT,
  STUDIO_QUERY_RESULT,
} from "../../sanity.types";
import type {
  ContactDetails,
  ContentSource,
  GalleryItem,
  Project,
  SiteImage,
} from "./types";

/** Runs a GROQ query and returns its result. */
export type SanityFetch = <T>(
  query: string,
  params?: Record<string, string>,
) => Promise<T>;

type SanityProject = NonNullable<PROJECT_BY_SLUG_QUERY_RESULT>;
type SanityImage = SanityProject["mainImage"];
type SanityPicture = NonNullable<SanityProject["gallery"]>[number];

const text = (v: string | null | undefined) => v ?? "";
/**
 * Text the site uses for links or decisions (addresses, codes, types,
 * phone numbers), without the preview's invisible click-to-edit markers.
 */
const plain = (v: string | null | undefined) => stegaClean(v ?? "");

/**
 * A Sanity image as the site draws it. `src` is the file on Sanity's CDN with
 * the editor's crop applied; width and height are the cropped size; the
 * hotspot (focus point) is moved into the cropped frame, so `object-position`
 * keeps it in view.
 */
export function toSiteImage(image: SanityImage): SiteImage | null {
  const asset = image?.asset;
  const size = asset?.metadata?.dimensions;
  if (!image || !asset?._id || !size?.width || !size?.height) return null;
  const crop = {
    top: image.crop?.top ?? 0,
    bottom: image.crop?.bottom ?? 0,
    left: image.crop?.left ?? 0,
    right: image.crop?.right ?? 0,
  };
  const keepX = 1 - crop.left - crop.right;
  const keepY = 1 - crop.top - crop.bottom;
  const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
  const hotspot =
    image.hotspot?.x != null && image.hotspot?.y != null
      ? {
          x: clamp((image.hotspot.x - crop.left) / keepX),
          y: clamp((image.hotspot.y - crop.top) / keepY),
        }
      : undefined;
  return {
    src: urlFor({ asset: { _ref: asset._id }, crop }).url(),
    alt: plain(image.alt),
    width: Math.round(size.width * keepX),
    height: Math.round(size.height * keepY),
    ...(hotspot ? { hotspot } : {}),
  };
}

const toPictures = (items: SanityPicture[] | null): GalleryItem[] =>
  (items ?? []).flatMap((item) => {
    const image = toSiteImage(item.image);
    return image ? [{ image, caption: text(item.caption) }] : [];
  });

/** A project, or null when it can't be shown (no address or main image). */
export function toProject(p: SanityProject | null): Project | null {
  const mainImage = toSiteImage(p?.mainImage ?? null);
  const slug = plain(p?.slug);
  if (!p || !slug || !mainImage) return null;
  return {
    slug,
    code: plain(p.code),
    name: text(p.name),
    type: plain(p.type) === "commercial" ? "commercial" : "residential",
    location: text(p.location),
    year: text(p.year),
    size: text(p.size),
    services: plain(p.services),
    oneLiner: text(p.oneLiner),
    brief: text(p.brief),
    whatWeDid: text(p.whatWeDid),
    mainImage,
    gallery: toPictures(p.gallery),
    drawings: toPictures(p.drawings),
    quote: text(p.quote),
    client: text(p.client),
  };
}

const toProjects = (list: (SanityProject | null)[] | null): Project[] =>
  (list ?? []).flatMap((p) => {
    const project = toProject(p);
    return project ? [project] : [];
  });

export function createSanitySource(fetch: SanityFetch): ContentSource {
  return {
    async getProjects() {
      const projects = toProjects(
        await fetch<PROJECTS_QUERY_RESULT>(PROJECTS_QUERY),
      );
      // Drag-to-order order within each type; Residential first, as the
      // Projects page lists them.
      return [
        ...projects.filter((p) => p.type === "residential"),
        ...projects.filter((p) => p.type === "commercial"),
      ];
    },
    async getProject(slug) {
      return toProject(
        await fetch<PROJECT_BY_SLUG_QUERY_RESULT>(PROJECT_BY_SLUG_QUERY, {
          slug,
        }),
      );
    },
    async getStudio() {
      const s = await fetch<STUDIO_QUERY_RESULT>(STUDIO_QUERY);
      return {
        founded: text(s?.founded),
        teamSize: text(s?.teamSize),
        handedOver: text(s?.handedOver),
        city: text(s?.city),
        people: (s?.people ?? []).flatMap((person) => {
          const portrait = toSiteImage(person.portrait);
          return portrait
            ? [{ name: text(person.name), role: text(person.role), portrait }]
            : [];
        }),
      };
    },
    async getContact(): Promise<ContactDetails> {
      const c = await fetch<CONTACT_QUERY_RESULT>(CONTACT_QUERY);
      return {
        address: c?.address ?? [],
        phone: plain(c?.phone),
        whatsapp: plain(c?.whatsapp),
        email: plain(c?.email),
        careers: plain(c?.careers),
        hours: text(c?.hours),
      };
    },
    async getHomepage() {
      const h = await fetch<HOMEPAGE_QUERY_RESULT>(HOMEPAGE_QUERY);
      // The query already drops picks of deleted or unpublished projects;
      // this also drops any that can't be shown.
      return {
        featured: toProjects(h?.featured ?? null),
        recentWork: toProjects(h?.recentWork ?? null),
      };
    },
  };
}
