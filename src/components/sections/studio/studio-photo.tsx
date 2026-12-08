import Image from "next/image";
import { SITE_IMAGES } from "@/content/site-images";
import { objectPosition } from "@/lib/site-image";

/** Full-bleed studio photo under the header (Figma 1440×640, mobile 390×260). */
export function StudioPhoto() {
  const image = SITE_IMAGES.studioInterior;
  return (
    <div className="relative h-[260px] w-full lg:h-[640px]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: objectPosition(image) }}
      />
    </div>
  );
}
