import type { SiteImage } from "@/content";
import type { Crop } from "@/copy/home";

/** CSS object-position from a SiteImage hotspot (centre when none). */
export const objectPosition = ({ hotspot }: SiteImage) =>
  `${(hotspot?.x ?? 0.5) * 100}% ${(hotspot?.y ?? 0.5) * 100}%`;

type Crops = { desktop: Crop; mobile: Crop };

/**
 * A card that shows only part of a photo (a Figma image crop) shouldn't
 * download the whole photo. For a Sanity CDN file this asks the CDN for just
 * the area the desktop and mobile crops cover (`rect=`), and returns both
 * crops re-expressed inside that area. Null for files that aren't on Sanity's
 * CDN; those keep the full photo and the original crops.
 */
export function trimToCrops(
  src: string,
  crops: Crops,
): { src: string; crop: Crops } | null {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return null;
  }
  if (url.hostname !== "cdn.sanity.io") return null;
  const size = url.pathname.match(/-(\d+)x(\d+)\.\w+$/);
  if (!size) return null;

  // The photo as the site shows it: the editor's crop when there is one.
  const [left, top, width, height] = url.searchParams
    .get("rect")
    ?.split(",")
    .map(Number) ?? [0, 0, Number(size[1]), Number(size[2])];

  const { desktop, mobile } = crops;
  const x0 = Math.min(desktop.x, mobile.x);
  const y0 = Math.min(desktop.y, mobile.y);
  const x1 = Math.max(desktop.x + desktop.w, mobile.x + mobile.w);
  const y1 = Math.max(desktop.y + desktop.h, mobile.y + mobile.h);
  const area = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };

  url.searchParams.set(
    "rect",
    [
      left + area.x * width,
      top + area.y * height,
      area.w * width,
      area.h * height,
    ]
      .map(Math.round)
      .join(","),
  );

  const inside = (c: Crop): Crop => ({
    x: (c.x - area.x) / area.w,
    y: (c.y - area.y) / area.h,
    w: c.w / area.w,
    h: c.h / area.h,
  });
  return {
    src: url.toString(),
    crop: { desktop: inside(desktop), mobile: inside(mobile) },
  };
}
