import Image from "next/image";
import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import { SITE_IMAGES } from "@/content/site-images";
import { notFoundCopy as copy } from "@/copy/not-found";
import { objectPosition } from "@/lib/site-image";

const drawing = SITE_IMAGES.notFound.drawing;

/**
 * The 404 message (Figma "Message" in 404 · Desktop · Design 186:12274 /
 * Mobile 186:13130). Desktop: 640 px text column and a 560 px square drawing,
 * 80 apart, centred on each other; 120 above, 160 below. Mobile: text, then
 * the drawing 350 square, 48 apart; 48 above, 64 below.
 */
export function NotFoundMessage() {
  return (
    <Container
      as="section"
      aria-labelledby="not-found-title"
      className="flex flex-col gap-12 pt-12 pb-16 lg:flex-row lg:items-center lg:gap-20 lg:pt-section lg:pb-40"
    >
      <div className="flex flex-col gap-6 lg:w-[640px] lg:gap-8">
        <p className="text-small text-stone">{copy.eyebrow}</p>
        <h1 id="not-found-title" className="text-m-display lg:text-display">
          {copy.title}
        </h1>
        {/* Browser Geist sets this line ~1 px short of 640, so it would stay on
            one line; 620 keeps Figma's break before "instead.". */}
        <p className="text-body-lg lg:max-w-[620px]">{copy.text}</p>
        <div className="flex flex-wrap gap-4 pt-2 lg:pt-0">
          <ButtonLink variant="primary" href={copy.primary.href}>
            {copy.primary.label}
          </ButtonLink>
          <ButtonLink variant="secondary" href={copy.secondary.href}>
            {copy.secondary.label}
          </ButtonLink>
        </div>
      </div>
      <div className="relative aspect-square w-full lg:w-[560px]">
        <Image
          src={drawing.src}
          alt={drawing.alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
          style={{ objectPosition: objectPosition(drawing) }}
        />
      </div>
    </Container>
  );
}
