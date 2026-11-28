/**
 * Images the pages use that don't belong to one project's case study:
 * service tiles, deliverables, drawings, the studio courtyard, the map,
 * process photos and the 404 drawings. Pages import from here instead of
 * hard-coding file names. Files are copied by `pnpm images`.
 */
import { siteImage } from "./image-paths";
import type { GalleryItem, SiteImage } from "./types";

const STUDIO_DELIVERABLES = [
  "d01-brief",
  "d03-budget",
  "d04-concept-sketches",
  "d05-massing-models",
  "d06-mood-board",
  "d07-working-drawings",
  "d08-joinery-drawings",
  "d09-permit-set",
  "d10-furniture-plan",
  "d11-lighting-plan",
  "d19-as-built",
  "d20-care-guide",
  "d22-approved-drawings",
] as const;

const SITE_DELIVERABLES = [
  "d02-site-survey",
  "d12-materials-sourcing",
  "d13-deliveries",
  "d14-daily-checks",
  "d15-weekly-report",
  "d16-site-visit",
  "d17-quality-check",
  "d18-snag-list",
  "d21-handover",
] as const;

const PROCESS_PHOTOS = [
  "process-01-brief",
  "process-02-concept",
  "process-03-drawings",
  "process-04-construction",
  "process-05-handover",
] as const;

export type StudioDeliverable = (typeof STUDIO_DELIVERABLES)[number];
export type SiteDeliverable = (typeof SITE_DELIVERABLES)[number];
export type ProcessPhoto = (typeof PROCESS_PHOTOS)[number];

/**
 * A deliverable picture (Services and Process pages, process panels): one of
 * the two one-shoot sets, or a Basalt House service tile.
 */
export type DeliverableRef =
  | { set: "studio"; key: StudioDeliverable }
  | { set: "site"; key: SiteDeliverable }
  | { set: "tile"; key: keyof typeof SITE_IMAGES.serviceTiles };

/** "d04-concept-sketches" → "Concept sketches" */
const label = (stem: string) => {
  const words = stem.replace(/^(d\d+|process-\d+)-/, "").replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const set = <K extends string>(
  folder: string,
  stems: readonly K[],
  alt: (k: K) => string,
) =>
  Object.fromEntries(
    stems.map((k) => [k, siteImage(`/images/${folder}/${k}.webp`, alt(k))]),
  ) as Record<K, SiteImage>;

const basalt = (stem: string, alt: string) =>
  siteImage(`/images/projects/basalt-house/${stem}.webp`, alt);

export const SITE_IMAGES = {
  /** Homepage and Services tiles: Basalt House set A, one camera, one light. */
  serviceTiles: {
    architecture: basalt(
      "a1-drawing",
      "Coloured architectural drawing of Basalt House",
    ),
    interior: basalt(
      "a2-interior",
      "The double-height living room and basalt wall of Basalt House",
    ),
    construction: basalt(
      "a3-construction",
      "Basalt House under construction, formwork under the cantilever",
    ),
    turnKey: basalt(
      "a4-finished",
      "Basalt House from the garden, late afternoon",
    ),
  },
  deliverables: {
    studio: set(
      "deliverables/studio",
      STUDIO_DELIVERABLES,
      (k) => `${label(k)} on the studio desk`,
    ),
    site: set(
      "deliverables/site",
      SITE_DELIVERABLES,
      (k) => `${label(k)} on the Basalt House site`,
    ),
  },
  /** Project detail drawings band. */
  drawings: {
    sitePlan: siteImage("/images/drawings/site-plan.webp", "Site plan"),
    groundFloorPlan: siteImage(
      "/images/drawings/ground-floor-plan.webp",
      "Ground floor plan",
    ),
    sectionCourt: siteImage(
      "/images/drawings/section-court.webp",
      "Section through the court",
    ),
  },
  process: set("process", PROCESS_PHOTOS, (k) => label(k)),
  /** Closing image that fades into the footer. */
  studioCourtyard: siteImage(
    "/images/studio/courtyard-dusk.webp",
    "The L&Co studio courtyard at dusk",
  ),
  studioInterior: siteImage(
    "/images/studio/studio.webp",
    "Inside the L&Co studio",
  ),
  map: siteImage(
    "/images/map/studio-map.webp",
    "Map showing the L&Co studio in Koregaon Park, Pune",
  ),
  notFound: {
    drawing: siteImage(
      "/images/not-found/drawing.webp",
      "A drawing on the studio desk",
    ),
    emptySheet: siteImage(
      "/images/not-found/empty-sheet.webp",
      "An empty drawing sheet",
    ),
  },
} as const;

/**
 * Drawings band on Project detail, by project slug. The three drawings are
 * Villa Aranya's (its court plan and section), so only Villa Aranya shows the
 * band; other projects leave it out rather than borrow these. Not in the
 * Sanity model yet: add a "Drawings" list to Project if more projects get
 * drawings. Captions verbatim from Figma (186:12679, 12682, 12685).
 */
const aranya = (image: SiteImage, caption: string): GalleryItem => ({
  image: { ...image, alt: `Villa Aranya: ${caption.toLowerCase()}` },
  caption,
});

export const projectDrawings: Record<string, GalleryItem[] | undefined> = {
  "villa-aranya": [
    aranya(SITE_IMAGES.drawings.sitePlan, "Site plan"),
    aranya(SITE_IMAGES.drawings.groundFloorPlan, "Ground floor plan"),
    aranya(SITE_IMAGES.drawings.sectionCourt, "Section through the court"),
  ],
};

export function deliverableImage(ref: DeliverableRef): SiteImage {
  switch (ref.set) {
    case "studio":
      return SITE_IMAGES.deliverables.studio[ref.key];
    case "site":
      return SITE_IMAGES.deliverables.site[ref.key];
    case "tile":
      return SITE_IMAGES.serviceTiles[ref.key];
  }
}
