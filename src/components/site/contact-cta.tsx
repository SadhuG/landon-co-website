import Image from "next/image";
import type { ContactDetails } from "@/content";
import { SITE_IMAGES } from "@/content/site-images";
import { contactCta } from "@/copy/contact-cta";
import { mailHref, telHref, whatsappHref } from "@/lib/contact-links";
import { objectPosition } from "@/lib/site-image";
import { ArrowLink } from "./arrow-link";
import { Container } from "./container";
import { EnquiryForm } from "./enquiry-form";
import { TitleText } from "./linked-title";

const valueLink =
  "text-body underline decoration-1 underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite";

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-4">
      <dt className="w-[88px] shrink-0 text-small text-stone lg:w-24">
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

/**
 * Contact block (Figma CTA v3 · Contact + form + image below, Mobile / CTA),
 * the same on every page that has one: title, channels, address and the
 * Studio hours link on the left; the enquiry form on the right; then the
 * studio courtyard photo fading into the Paper footer (from 55% down).
 * Mobile stacks everything.
 */
export function ContactCta({ contact }: { contact: ContactDetails }) {
  const image = SITE_IMAGES.studioCourtyard;
  return (
    <section>
      <Container className="flex flex-col gap-10 py-section-home-mobile lg:flex-row lg:gap-20 lg:py-section-home">
        {/* The two halves share the column: 600 each at 1440, 840 at 1920. */}
        <div className="flex min-w-0 flex-col gap-8 lg:flex-1 lg:gap-10">
          {/* Between 1024 and 1280 the half column is narrower than the 56 px
              "your site and when" line (≈455 px), so the title scales down
              with the column to keep Figma's three lines. */}
          <h2 className="text-m-h1 font-normal lg:text-h1 lg:max-xl:text-[length:min(56px,calc((100vw-240px)/17))] lg:max-xl:leading-[1.05]">
            <TitleText parts={contactCta.title} />
          </h2>
          <dl className="flex flex-col gap-3">
            <Row label={contactCta.call}>
              <a href={telHref(contact.phone)} className={valueLink}>
                {contact.phone}
              </a>
            </Row>
            <Row label={contactCta.whatsapp}>
              <a
                href={whatsappHref(contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className={valueLink}
              >
                {contact.whatsapp}
              </a>
            </Row>
            <Row label={contactCta.mail}>
              <a href={mailHref(contact.email)} className={valueLink}>
                {contact.email}
              </a>
            </Row>
          </dl>
          <dl>
            <Row label={contactCta.address}>
              <address className="text-body not-italic">
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </Row>
          </dl>
          <div>
            <ArrowLink kind="page" href={contactCta.more.href}>
              {contactCta.more.label}
            </ArrowLink>
          </div>
        </div>
        <EnquiryForm className="min-w-0 lg:flex-1" />
      </Container>

      {/* The photo itself fades out (a mask), rather than a paper gradient
          laid over it: at fractional display scaling the two layers' bottom
          edges round differently and a 1 px row of photo showed as a line. */}
      <div className="relative h-[280px] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] lg:h-[560px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: objectPosition(image) }}
        />
      </div>
    </section>
  );
}
