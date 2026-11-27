import type { SiteImage } from "@/content";

/** CSS object-position from a SiteImage hotspot (centre when none). */
export const objectPosition = ({ hotspot }: SiteImage) =>
  `${(hotspot?.x ?? 0.5) * 100}% ${(hotspot?.y ?? 0.5) * 100}%`;
