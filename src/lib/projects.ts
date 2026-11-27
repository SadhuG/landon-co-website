import type { GalleryItem, Project, ProjectType } from "@/content";

export const PROJECT_TYPES: ProjectType[] = ["residential", "commercial"];

/** Projects page groups, Residential first; a type with no projects is left out. */
export function groupByType(projects: Project[]) {
  return PROJECT_TYPES.map((type) => ({
    type,
    projects: projects.filter((p) => p.type === type),
  })).filter((g) => g.projects.length > 0);
}

/**
 * Columns each card spans in the 3-column Projects grid (Figma 186:12701):
 * the first card is wide (2), then rows of three; a last row of two is
 * mirrored (narrow, wide) and a lone last card takes the full row, so every
 * row is filled. 7 → W n · n n n · n W; 5 → W n · n n n.
 */
export function cardSpans(count: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [3];
  const spans = [2, 1];
  let left = count - 2;
  while (left >= 3) {
    spans.push(1, 1, 1);
    left -= 3;
  }
  if (left === 2) spans.push(1, 2);
  if (left === 1) spans.push(3);
  return spans;
}

/**
 * "More residential" / "More commercial": three other projects of the same
 * type, starting after the current one in page order (wrapping round), with
 * projects already on the homepage hero last, so the row surfaces work the
 * visitor is less likely to have seen. Gives Figma's Stepwell, Basalt,
 * Haveli for Villa Aranya.
 */
export function moreProjects(
  projects: Project[],
  current: Project,
  homepageSlugs: string[],
  count = 3,
): Project[] {
  const sameType = projects.filter((p) => p.type === current.type);
  const at = sameType.findIndex((p) => p.slug === current.slug);
  const after = [...sameType.slice(at + 1), ...sameType.slice(0, at)].filter(
    (p) => p.slug !== current.slug,
  );
  const onHome = (p: Project) => homepageSlugs.includes(p.slug);
  return [...after.filter((p) => !onHome(p)), ...after.filter(onHome)].slice(
    0,
    count,
  );
}

/** "Architecture, Interior" → one Services page link per service. */
export function serviceLinks(services: string) {
  return services
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((label) => ({
      label,
      href: `/services#${label.toLowerCase().replace(/[^a-z]+/g, "-")}`,
    }));
}

export type GalleryRow =
  /** 1280×720 photo (mobile 350×220). */
  | { kind: "full"; items: [GalleryItem] }
  /** Two 628×780 photos side by side (mobile stacked 350×430). */
  | { kind: "pair"; items: [GalleryItem, GalleryItem] }
  /** 840×560 photo with the client's words beside it. */
  | { kind: "note"; items: [GalleryItem] }
  /** The client's words alone, when there's no photo left to sit beside. */
  | { kind: "quote"; items: [] };

/**
 * Figma's gallery pattern (186:12654) for any number of photos: full, pair,
 * photo + client words, then pairs (a lone photo goes full width). The hero
 * photo is never repeated, so one-photo projects get only the client words.
 */
export function galleryRows(project: Project): GalleryRow[] {
  const items = project.gallery.filter(
    (g) => g.image.src !== project.mainImage.src,
  );
  const rows: GalleryRow[] = [];
  let i = 0;
  const take = () => items[i++];
  if (i < items.length) rows.push({ kind: "full", items: [take()] });
  if (items.length - i >= 2)
    rows.push({ kind: "pair", items: [take(), take()] });
  if (items.length - i === 1 && rows.length === 2) {
    rows.push({ kind: "note", items: [take()] });
    return rows;
  }
  while (items.length - i >= 2)
    rows.push({ kind: "pair", items: [take(), take()] });
  if (i < items.length) rows.push({ kind: "full", items: [take()] });
  rows.push({ kind: "quote", items: [] });
  return rows;
}
