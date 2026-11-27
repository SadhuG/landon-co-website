import { Container } from "@/components/site/container";
import { LineColumns } from "@/components/site/line-columns";
import { TitleText } from "@/components/site/linked-title";
import { contactPage } from "@/copy/contact";

const copy = contactPage.next;

/**
 * "What happens next" (Figma 186:12504 / 186:13350): title, 64 (mobile 48)
 * to three numbered line columns; step 03 links to Process. Mobile steps
 * 32 apart.
 */
export function WhatHappensNext() {
  return (
    <Container
      as="section"
      aria-labelledby="next-title"
      className="flex flex-col gap-12 pb-section-mobile lg:gap-title-gap lg:pb-section"
    >
      <h2 id="next-title" className="text-m-h1 font-normal lg:text-h1">
        <TitleText parts={copy.title} />
      </h2>
      <LineColumns items={copy.steps} className="gap-8" />
    </Container>
  );
}
