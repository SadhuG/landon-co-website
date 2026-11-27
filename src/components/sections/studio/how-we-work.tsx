import { Container } from "@/components/site/container";
import { LineColumns } from "@/components/site/line-columns";
import { SectionHeader } from "@/components/site/section-header";
import { studioPage } from "@/copy/studio";

const copy = studioPage.howWeWork;

/**
 * "How we work" (Figma 186:12555 / 186:13400): section header, then three
 * line columns, each ending in a ↗ link to the page that explains it.
 * Padding 120 (mobile 64), 64 (48) to the columns; mobile columns 40 apart.
 */
export function HowWeWork() {
  return (
    <Container
      as="section"
      aria-labelledby="how-we-work-title"
      className="flex flex-col gap-12 py-section-mobile lg:gap-title-gap lg:py-section"
    >
      <SectionHeader
        title={<span id="how-we-work-title">{copy.title}</span>}
        summary={copy.summary}
      />
      <LineColumns items={copy.columns} className="gap-10" />
    </Container>
  );
}
