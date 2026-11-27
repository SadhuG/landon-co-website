import Image from "next/image";
import { ArrowLink } from "@/components/site/arrow-link";
import { Container } from "@/components/site/container";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { TitleText } from "@/components/site/linked-title";
import type { ContactDetails } from "@/content";
import { SITE_IMAGES } from "@/content/site-images";
import { contactCta } from "@/copy/home";
import { mailHref, telHref, whatsappHref } from "@/lib/contact-links";
import { objectPosition } from "@/lib/site-image";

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
 * Contact (Figma CTA v3 · Contact + form + image below): title, channels,
 * address and the Studio hours link on the left; the enquiry form on the
 * right; then the studio courtyard photo fading into the Paper footer
 * (from 55% down). Mobile stacks everything.
 */
export function ContactCta({ contact }: { contact: ContactDetails }) {
  const image = SITE_IMAGES.studioCourtyard;
  return (
    <section>
      <Container className="flex flex-col gap-10 py-section-home-mobile lg:flex-row lg:gap-20 lg:py-section-home">
        <div className="flex flex-col gap-8 lg:w-[600px] lg:shrink-0 lg:gap-10">
          <h2 className="text-m-h1 font-normal lg:text-h1">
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
        <EnquiryForm className="lg:w-[600px] lg:shrink-0" />
      </Container>

      <div className="relative h-[280px] lg:h-[560px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: objectPosition(image) }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-paper/0 from-55% to-paper" />
      </div>
    </section>
  );
}
