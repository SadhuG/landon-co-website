import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/content";
import type { Crop } from "@/copy/home";
import { projectCodeLine } from "@/lib/project-code";
import { objectPosition, trimToCrops } from "@/lib/site-image";
import { cn } from "@/lib/utils";
import { ArrowLink } from "./arrow-link";

/** CSS variables that place the photo so only the crop area fills the frame. */
const cropVars = (c: Crop, suffix: string) => ({
  [`--crop-w${suffix}`]: `${100 / c.w}%`,
  [`--crop-h${suffix}`]: `${100 / c.h}%`,
  [`--crop-x${suffix}`]: `${(-c.x / c.w) * 100}%`,
  [`--crop-y${suffix}`]: `${(-c.y / c.h) * 100}%`,
});

/**
 * Figma "Project card" (Style=Stacked, Desktop 15:1042 / Mobile): photo,
 * 24 px, then the Laterite code line with View project ↗, the name in
 * Heading 3 and the one-liner in Stone. Mobile keeps the meta row
 * top-aligned with a 24 px gap, so long codes wrap instead of touching
 * the link.
 */
export function ProjectCard({
  project,
  viewLabel,
  sizes,
  crop,
  className,
  imageClassName,
  preload = false,
}: {
  project: Project;
  viewLabel: string;
  /** next/image `sizes` for the frame (the crop zoom is added here). */
  sizes: { mobile: string; desktop: string };
  crop?: { desktop: Crop; mobile: Crop };
  className?: string;
  imageClassName?: string;
  /** The page's first, above-the-fold card (its Largest Contentful Paint). */
  preload?: boolean;
}) {
  const href = `/projects/${project.slug}`;
  // A cropped card downloads only the area its crops show, when the CDN can
  // cut it out; otherwise the whole photo, zoomed so the crop fills the frame.
  const trimmed = crop ? trimToCrops(project.mainImage.src, crop) : null;
  const shown = trimmed?.crop ?? crop;
  const src = trimmed?.src ?? project.mainImage.src;
  const zoom = shown ? 1 / Math.min(shown.desktop.w, shown.mobile.w) : 1;
  const scaled = (s: string) =>
    zoom === 1
      ? s
      : s.replace(/(\d+(?:\.\d+)?)vw/, (_, v) => `${Math.ceil(v * zoom)}vw`);

  return (
    <article className={cn("flex flex-col", className)}>
      <div
        className={cn("relative overflow-hidden bg-limewash", imageClassName)}
      >
        <div
          className={cn(
            "absolute",
            shown
              ? "top-(--crop-y) left-(--crop-x) h-(--crop-h) w-(--crop-w) lg:top-(--crop-y-lg) lg:left-(--crop-x-lg) lg:h-(--crop-h-lg) lg:w-(--crop-w-lg)"
              : "inset-0",
          )}
          style={
            shown
              ? ({
                  ...cropVars(shown.mobile, ""),
                  ...cropVars(shown.desktop, "-lg"),
                } as CSSProperties)
              : undefined
          }
        >
          <Image
            src={src}
            alt={project.mainImage.alt}
            fill
            sizes={`(min-width: 1024px) ${scaled(sizes.desktop)}, ${scaled(sizes.mobile)}`}
            {...(preload && { loading: "eager", fetchPriority: "high" })}
            className="object-cover"
            style={{
              // The focus point belongs to the whole photo, not a trimmed area.
              objectPosition: trimmed
                ? "50% 50%"
                : objectPosition(project.mainImage),
            }}
          />
        </div>
      </div>
      <div className="mt-6 flex items-start gap-6 lg:items-center lg:justify-between">
        <p className="min-w-0 flex-1 font-mono text-label text-laterite">
          {projectCodeLine(project)}
        </p>
        <ArrowLink
          kind="page"
          href={href}
          className="shrink-0"
          aria-label={`${viewLabel}: ${project.name}`}
        >
          {viewLabel}
        </ArrowLink>
      </div>
      <h3 className="mt-1 text-h3">{project.name}</h3>
      <p className="mt-1.5 text-small text-stone">{project.oneLiner}</p>
    </article>
  );
}
