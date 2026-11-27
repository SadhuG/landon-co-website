import { Container } from "@/components/site/container";
import { valueLinkStyles } from "@/components/site/facts";
import { studioPage } from "@/copy/studio";
import { mailHref } from "@/lib/contact-links";

const copy = studioPage.careers;

/**
 * Careers (Figma 186:12612 / 186:13466): a short block, not a page. Title
 * left; text and the careers email (underlined, mailto) in the 440 summary
 * column, top-aligned, 16 apart. Mobile stacked, 16 apart. The footer's
 * Careers link lands here.
 */
export function Careers({ email }: { email: string }) {
  return (
    <Container
      as="section"
      id={copy.id}
      aria-labelledby="careers-title"
      className="flex scroll-mt-[calc(var(--spacing-nav-mobile)+32px)] flex-col gap-4 pb-section-mobile lg:scroll-mt-[calc(var(--spacing-nav)+64px)] lg:flex-row lg:justify-between lg:gap-10 lg:pb-section"
    >
      <h2 id="careers-title" className="text-m-h1 font-normal lg:text-h1">
        {copy.title}
      </h2>
      <div className="flex flex-col gap-4 lg:w-summary lg:shrink-0">
        <p className="text-body-lg text-stone">{copy.text}</p>
        <p className="text-body-lg">
          <a href={mailHref(email)} className={valueLinkStyles}>
            {email}
          </a>
        </p>
      </div>
    </Container>
  );
}
