import Image from "next/image";
import { ArrowLink } from "@/components/site/arrow-link";
import { Container } from "@/components/site/container";
import { TitleText } from "@/components/site/linked-title";
import { LogoMark } from "@/components/site/logo";
import type { ContactDetails } from "@/content";
import { SITE_IMAGES } from "@/content/site-images";
import { contactPage } from "@/copy/contact";
import { objectPosition } from "@/lib/site-image";

const copy = contactPage.visit;

/**
 * "Visit the studio" (Figma 186:12521 / 186:13367): title, 64 (48) to the
 * address column (440: address Body Large, hours Body, visit note Body
 * Stone, Get directions ↗; 20 apart, mobile 16) and the map (760×428, mobile
 * 350×260 below at 32) with the Laterite L&Co mark centred as the pin
 * (44 wide, mobile 32).
 */
export function VisitStudio({ contact }: { contact: ContactDetails }) {
  const map = SITE_IMAGES.map;
  return (
    <Container
      as="section"
      aria-labelledby="visit-title"
      className="flex flex-col gap-12 pb-section-mobile lg:gap-title-gap lg:pb-section"
    >
      <h2 id="visit-title" className="text-m-h1 font-normal lg:text-h1">
        <TitleText parts={copy.title} />
      </h2>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-20">
        <div className="flex flex-col items-start gap-4 lg:w-[440px] lg:shrink-0 lg:gap-5">
          <address className="text-body-lg not-italic">
            {contact.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="text-body">{contact.hours}</p>
          <p className="text-body text-stone">{copy.note}</p>
          <ArrowLink kind="page" href={copy.directions.href}>
            {copy.directions.label}
          </ArrowLink>
        </div>
        <div className="relative h-[260px] w-full lg:h-[428px] lg:w-[760px] lg:shrink-0">
          <Image
            src={map.src}
            alt={map.alt}
            fill
            sizes="(min-width: 1024px) 53vw, 90vw"
            className="object-cover"
            style={{ objectPosition: objectPosition(map) }}
          />
          <LogoMark className="absolute top-1/2 left-1/2 w-8 -translate-x-1/2 -translate-y-1/2 text-laterite lg:w-11" />
        </div>
      </div>
    </Container>
  );
}
