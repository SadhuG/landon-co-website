"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { LinkedSectionTitle } from "@/components/site/linked-title";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import type { SiteImage } from "@/content";
import { process, type ProcessStep } from "@/copy/home";
import { objectPosition } from "@/lib/site-image";
import { usePrefersReducedMotion } from "./use-reduced-motion";

export type ProcessCardData = ProcessStep & { photo: SiteImage };

const arrowButton =
  "-m-2 cursor-pointer p-2 text-h3 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite";

/**
 * Process (Figma Process · Horizontal scroll, Process card Size=Compact /
 * Mobile): steps in a sideways-scrolling row that bleeds off the right edge,
 * an Ink 15% line on the left of each step. ← → scroll to the first and last
 * step (Figma prototype); Learn more → opens that step's side panel
 * (Overlay · Process 0X).
 */
export function ProcessSteps({ steps }: { steps: ProcessCardData[] }) {
  const row = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();

  const scrollTo = (end: "first" | "last") => {
    const el = row.current;
    if (!el) return;
    el.scrollTo({
      left: end === "first" ? 0 : el.scrollWidth,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const step = open === null ? null : steps[open];

  return (
    <section className="mx-auto flex w-full max-w-page flex-col gap-title-gap-home-mobile py-section-home-mobile lg:gap-title-gap-home lg:py-section-home">
      <div className="flex items-end justify-between px-page-x-mobile lg:px-page-x">
        <LinkedSectionTitle title={process.title} />
        <div className="hidden gap-6 lg:flex">
          <button
            type="button"
            aria-label={process.firstStep}
            onClick={() => scrollTo("first")}
            className={arrowButton}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label={process.lastStep}
            onClick={() => scrollTo("last")}
            className={arrowButton}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <ul
        ref={row}
        tabIndex={0}
        aria-label={process.stepsLabel}
        className="scrollbar-none flex snap-x snap-proximity scroll-pl-page-x-mobile overflow-x-auto pl-page-x-mobile focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-laterite lg:scroll-pl-page-x lg:pl-page-x"
      >
        {steps.map((s, i) => (
          <li
            key={s.number}
            className="relative flex w-[300px] shrink-0 snap-start flex-col border-l border-ink-15 px-5 lg:w-[480px] lg:px-8"
          >
            <span className="font-mono text-label text-stone">{s.number}</span>
            <h3 className="mt-3 text-h3">{s.title}</h3>
            <p className="mt-3 max-w-[360px] text-body text-stone">
              {s.summary}
            </p>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpen(i)}
              className="mt-6 inline-flex cursor-pointer items-center gap-1.5 self-start pb-[3px] text-small shadow-[inset_0_-1px_0_var(--color-ink)] transition-shadow hover:shadow-[inset_0_-2px_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
            >
              {process.learnMore}
              <span className="sr-only"> about {s.title}</span>
              <span aria-hidden="true">→</span>
            </button>
            {/* Figma "Gap · to picture": at least 56 px (mobile 40) above the photo. */}
            <div aria-hidden="true" className="min-h-10 flex-1 lg:min-h-14" />
            <div className="relative aspect-[415/277] w-full shrink-0">
              <Image
                src={s.photo.src}
                alt={s.photo.alt}
                fill
                sizes="(min-width: 1024px) 416px, 260px"
                className="object-cover"
                style={{ objectPosition: objectPosition(s.photo) }}
              />
            </div>
          </li>
        ))}
      </ul>

      <Sheet open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent
          side="right"
          showCloseButton={false}
          overlayClassName="bg-ink/40 supports-backdrop-filter:backdrop-blur-none max-lg:hidden duration-[250ms]"
          className="w-full gap-6 overflow-y-auto border-0 bg-paper px-page-x-mobile pt-4 pb-5 text-ink shadow-none duration-[250ms] ease-out data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:border-l-0 data-[side=right]:data-ending-style:translate-x-0 data-[side=right]:data-starting-style:translate-x-0 data-[side=right]:sm:max-w-none lg:gap-8 lg:px-10 lg:pt-8 lg:pb-10 lg:data-[side=right]:w-[480px]"
        >
          {step ? (
            <>
              <div className="flex h-11 shrink-0 items-center justify-between">
                <span className="font-mono text-label text-stone uppercase">
                  {process.panel.step} {step.number}
                </span>
                <SheetClose className="-mr-0 flex h-11 cursor-pointer items-center gap-2 py-3 pl-3 text-small focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite">
                  {process.panel.close}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 0L12 12M12 0L0 12"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                  </svg>
                </SheetClose>
              </div>
              <SheetTitle className="text-m-h2 font-medium lg:text-h2">
                {step.title}
              </SheetTitle>
              <div className="relative aspect-[350/200] w-full shrink-0 lg:aspect-[400/240]">
                <Image
                  src={step.photo.src}
                  alt={step.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover"
                  style={{ objectPosition: objectPosition(step.photo) }}
                />
              </div>
              <p className="text-body">{step.body}</p>
              <div>
                <h3 className="pb-2 font-mono text-label text-stone uppercase">
                  {process.panel.youGet}
                </h3>
                <ul>
                  {step.youGet.map((item) => (
                    <li
                      key={item}
                      className="border-b border-ink-15 py-3 text-body"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}
