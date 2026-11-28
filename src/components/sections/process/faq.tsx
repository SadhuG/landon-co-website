"use client";

import { useId, useState } from "react";
import { Container } from "@/components/site/container";
import { processPage } from "@/copy/process";
import { cn } from "@/lib/utils";

const { faq } = processPage;

/**
 * "Questions people ask" (Figma FAQ 186:12876 / 186:13726), on a Limewash
 * band. Desktop: 400 px
 * heading column (Heading 2, 16, Stone Body) + 80 + 800 px questions; mobile
 * stacked 48 apart. Each "FAQ item": Ink 15% line on top, 24 px padding
 * (mobile 20), Heading 3 question with – / + at the right, Stone Body answer
 * (640 wide on desktop) 12 below. The first one starts open, as in Figma; a
 * click toggles each (Figma CHANGE_TO, smart animate 0.25 s).
 */
export function Faq() {
  const [open, setOpen] = useState<boolean[]>(() =>
    faq.items.map((_, i) => i === 0),
  );
  const id = useId();

  return (
    <section aria-labelledby={`${id}-title`} className="bg-limewash">
      <Container className="flex flex-col gap-12 py-section-mobile lg:flex-row lg:gap-20 lg:py-section">
        <div className="flex flex-col gap-4 lg:w-[400px] lg:shrink-0">
          <h2 id={`${id}-title`} className="text-m-h1 lg:text-h2">
            {faq.title}
          </h2>
          <p className="text-body-lg text-stone lg:text-body">{faq.summary}</p>
        </div>

        <ul className="lg:w-[800px]">
          {faq.items.map((item, i) => {
            const isOpen = open[i];
            const answerId = `${id}-answer-${i}`;
            return (
              <li key={item.question} className="border-t border-ink-15">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpen((o) => o.map((v, j) => (j === i ? !v : v)))
                    }
                    className="flex w-full cursor-pointer items-start justify-between gap-4 pt-5 text-left text-m-h3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-laterite lg:items-center lg:gap-6 lg:pt-6 lg:text-h3"
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="w-3 shrink-0 lg:w-auto">
                      {isOpen ? faq.open : faq.closed}
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  className={cn(
                    "grid pb-5 transition-[grid-template-rows,visibility] duration-[250ms] ease-out lg:pb-6",
                    isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3 text-body text-stone lg:w-[640px]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
