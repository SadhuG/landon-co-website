import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { LinkedSectionTitle } from "@/components/site/linked-title";
import { SITE_IMAGES } from "@/content/site-images";
import { services, type ServiceKey } from "@/copy/home";
import { objectPosition } from "@/lib/site-image";
import { cn } from "@/lib/utils";
import {
  DESKTOP,
  MARK,
  MOBILE,
  pct,
  toUnitPath,
  type ServiceLayout,
} from "./service-shapes";

type Variant = "desktop" | "mobile";

/**
 * Per tile: where the text sits, its colour and the fade behind it (Figma:
 * the Architecture drawing keeps Ink text with no fade on desktop and a
 * Limewash fade on mobile; the three photos get an Ink fade on the text side
 * and Paper text). Between the two designs (md–xl) the scaled tiles put
 * busier picture behind the text, so the Architecture tile keeps a
 * stronger Limewash fade with an Ink description and the Interior fade is
 * darker (AA contrast, measured in phase 09).
 */
const TILE_STYLE: Record<
  ServiceKey,
  { corner: string; text: string; desc: string; fade: string }
> = {
  architecture: {
    corner: "top-4 left-4 items-start text-left md:top-8 md:left-8",
    text: "text-ink",
    desc: "text-stone md:max-xl:text-ink",
    fade: "bg-linear-to-b from-limewash/90 via-limewash/65 via-30% to-limewash/0 to-50% md:max-xl:via-limewash/85 md:max-xl:via-45% md:max-xl:to-90% xl:hidden",
  },
  interior: {
    corner: "top-4 right-4 items-end text-right md:top-8 md:right-8",
    text: "text-paper",
    desc: "text-paper",
    fade: "bg-linear-to-b from-ink/72 via-ink/45 via-30% to-ink/0 to-70% md:max-xl:from-ink/85 md:max-xl:via-ink/65",
  },
  construction: {
    corner: "bottom-4 left-4 items-start text-left md:bottom-8 md:left-8",
    text: "text-paper",
    desc: "text-paper",
    fade: "bg-linear-to-b from-ink/0 from-35% to-ink/62",
  },
  turnKey: {
    corner: "right-4 bottom-4 items-end text-right md:right-8 md:bottom-8",
    text: "text-paper",
    desc: "text-paper",
    fade: "bg-linear-to-b from-ink/0 from-35% to-ink/62",
  },
};

const clipId = (variant: Variant, key: ServiceKey) =>
  `service-${variant}-${key}`;

/**
 * Services (Figma Services · Image per card · Tight · Traced): four Basalt
 * House tiles cut around a Laterite L&Co mark. Positions and cut lines are
 * Figma's own vectors, scaled with the grid; each whole tile links to
 * Services. Mobile uses Figma's 2×2 "Grid with mark" layout.
 */
export function Services() {
  return (
    <Container
      as="section"
      className="flex flex-col gap-title-gap-home-mobile py-section-home-mobile lg:gap-title-gap-home lg:py-section-home"
    >
      <LinkedSectionTitle title={services.title} />
      <ClipPaths />
      <ServiceGrid variant="mobile" layout={MOBILE} className="md:hidden" />
      <ServiceGrid
        variant="desktop"
        layout={DESKTOP}
        className="max-md:hidden"
      />
    </Container>
  );
}

/** The tile outlines as 0–1 clip paths, referenced by CSS clip-path. */
function ClipPaths() {
  return (
    <svg aria-hidden="true" className="absolute size-0">
      <defs>
        {(
          [
            ["desktop", DESKTOP],
            ["mobile", MOBILE],
          ] as const
        ).flatMap(([variant, layout]) =>
          services.tiles.map(({ key }) => {
            const t = layout.tiles[key];
            return (
              <clipPath
                key={clipId(variant, key)}
                id={clipId(variant, key)}
                clipPathUnits="objectBoundingBox"
              >
                <path d={toUnitPath(t.path, t.w, t.h)} />
              </clipPath>
            );
          }),
        )}
      </defs>
    </svg>
  );
}

function ServiceGrid({
  variant,
  layout,
  className,
}: {
  variant: Variant;
  layout: ServiceLayout;
  className?: string;
}) {
  const desktop = variant === "desktop";
  return (
    <ul
      className={cn("relative w-full", className)}
      style={{ aspectRatio: `${layout.grid.w} / ${layout.grid.h}` }}
    >
      {services.tiles.map((tile) => {
        const shape = layout.tiles[tile.key];
        const style = TILE_STYLE[tile.key];
        const image = SITE_IMAGES.serviceTiles[tile.key];
        return (
          <li
            key={tile.key}
            className="absolute"
            style={pct(shape, layout.grid)}
          >
            <Link
              href={tile.href}
              className="group absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
            >
              <div
                className="absolute inset-0"
                style={{ clipPath: `url(#${clipId(variant, tile.key)})` }}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes={desktop ? "(min-width: 1440px) 730px, 51vw" : "45vw"}
                  className="object-cover"
                  style={{ objectPosition: objectPosition(image) }}
                />
                <div className={cn("absolute inset-0", style.fade)} />
                {/* Figma Outline: 1 px Ink inside stroke (a 2 px stroke, half clipped). */}
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${shape.w} ${shape.h}`}
                  preserveAspectRatio="none"
                  className="absolute inset-0 size-full overflow-visible"
                >
                  <path
                    d={shape.path}
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <span
                className={cn(
                  "absolute flex w-[calc(100%-32px)] flex-col gap-1.5 md:w-[calc(100%-64px)] md:gap-2",
                  style.corner,
                )}
              >
                <span
                  className={cn(
                    "relative text-m-h3 underline decoration-1 underline-offset-[3px] md:text-h3 md:decoration-[1.5px] md:underline-offset-4",
                    style.text,
                  )}
                >
                  {tile.title}
                  <span
                    aria-hidden="true"
                    className="absolute top-px left-full ml-0.5 text-arrow-m-h3 no-underline md:text-arrow-h3"
                  >
                    ↗
                  </span>
                </span>
                <span className={cn("text-small", style.desc)}>
                  {tile.description}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
      <li
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={pct(layout.mark, layout.grid)}
      >
        <svg
          viewBox={`0 0 ${MARK.w} ${MARK.h}`}
          className="size-full fill-laterite"
        >
          <path d={MARK.path} />
        </svg>
      </li>
    </ul>
  );
}
