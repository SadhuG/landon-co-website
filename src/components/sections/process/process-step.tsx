import Image from "next/image";
import { Container } from "@/components/site/container";
import { deliverableImage } from "@/content/site-images";
import { processPage, type ProcessStep } from "@/copy/process";
import { objectPosition } from "@/lib/site-image";
import { StepBar } from "./step-bar";

/**
 * One step (Figma "Step 0X · <name>", 186:12756… / 186:13596…): sticky step
 * bar; then "Step 0X" (Label) over the Heading 1 title (400) beside the Body
 * Large paragraph (800), 96 px below the bar; "You leave this step with" and
 * the ↓ line to the next step; three deliverables (410.7 × 300 photos, Body
 * title, Small Stone note). Mobile stacks it, deliverables as a swipe row of
 * 280 × 200 photos. No durations.
 */
export function ProcessStepSection({
  steps,
  index,
}: {
  steps: ProcessStep[];
  index: number;
}) {
  const step = steps[index];
  const titleId = `${step.id}-title`;

  return (
    <section
      id={step.id}
      aria-labelledby={titleId}
      className="relative flow-root scroll-mt-[calc(var(--spacing-nav-mobile)+14px)] pb-16 lg:scroll-mt-[calc(var(--spacing-nav)+16px)] lg:pb-24"
    >
      <StepBar steps={steps} current={index} />

      <Container className="mt-8 flex flex-col gap-8 lg:mt-24 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-3 lg:w-[400px] lg:shrink-0 lg:gap-4">
          <span className="font-mono text-label text-stone uppercase">
            {processPage.step} {step.number}
          </span>
          <h2
            id={titleId}
            tabIndex={-1}
            className="text-m-h1 focus:outline-none lg:text-h1"
          >
            {step.title}
          </h2>
        </div>
        <p className="text-body-lg lg:w-[800px]">{step.body}</p>
      </Container>

      {/* Figma "You leave with": an Ink 15% line on top, 20 px above the text. */}
      <Container className="mt-8 lg:mt-10">
        <div className="flex flex-col gap-1 border-t border-ink-15 pt-5 lg:flex-row lg:justify-between lg:gap-10">
          <h3 className="text-body">{processPage.youLeave}</h3>
          {step.next ? (
            <a
              href={`#${step.next}`}
              className="text-body text-stone underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
            >
              {step.handoff}
              <span aria-hidden="true"> {processPage.jumpArrow}</span>
            </a>
          ) : (
            <p className="text-body text-stone">{step.handoff}</p>
          )}
        </div>
      </Container>

      {/* Focusable so keyboard users can scroll the mobile swipe row. */}
      <ul
        tabIndex={0}
        aria-label={`${processPage.youLeave}: ${step.title}`}
        className="mx-auto scrollbar-none flex w-full max-w-page snap-x snap-proximity scroll-px-page-x-mobile gap-3 overflow-x-auto px-page-x-mobile pt-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-laterite lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-page-x"
      >
        {step.deliverables.map((d) => {
          const image = deliverableImage(d.image);
          return (
            <li
              key={d.title}
              className="w-[280px] shrink-0 snap-start lg:w-auto"
            >
              <div className="relative h-[200px] lg:h-[300px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1920px) 571px, (min-width: 1024px) 29vw, 280px"
                  className="object-cover"
                  style={{ objectPosition: objectPosition(image) }}
                />
              </div>
              <div className="mt-3 flex flex-col gap-1 lg:gap-3">
                <p className="text-body">{d.title}</p>
                <p className="text-small text-stone">{d.note}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
