"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import type { GalleryItem } from "@/content";
import { projectDetail } from "@/copy/projects";

const copy = projectDetail.drawings;

/**
 * Drawings band (Figma "Drawings" 186:12672 / 186:13521): Limewash, header
 * (Heading 2 + Body Stone; mobile section header), three drawings fitted in
 * 410.7×420 frames and multiplied onto the Limewash, captions 12 below.
 * Mobile: a swipe row of 280×286 drawings, 12 apart.
 *
 * "Tap a drawing to see it full size" has no prototype target in Figma, so a
 * tap opens the drawing in a full-screen Limewash viewer (same top bar as the
 * process panel); Escape or Close closes it and returns focus to the drawing.
 */
export function Drawings({ drawings }: { drawings: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : drawings[open];

  return (
    <section
      aria-labelledby="drawings-title"
      className="flex flex-col gap-12 bg-limewash py-section-mobile lg:gap-title-gap lg:py-section"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-4 px-page-x-mobile lg:flex-row lg:gap-20 lg:px-page-x">
        <h2
          id="drawings-title"
          className="text-m-h1 font-normal lg:w-[400px] lg:shrink-0 lg:text-h2 lg:font-medium"
        >
          {copy.title}
        </h2>
        <p className="text-body-lg text-stone lg:flex-1 lg:text-body">
          {copy.summary}
        </p>
      </div>
      <ul className="mx-auto scrollbar-none flex w-full max-w-page snap-x snap-mandatory scroll-px-page-x-mobile gap-3 overflow-x-auto px-page-x-mobile lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-page-x">
        {drawings.map((d, i) => (
          <li
            key={d.image.src}
            className="w-[280px] shrink-0 snap-start lg:w-auto"
          >
            <figure className="flex flex-col gap-3">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setOpen(i)}
                className="relative block h-[286px] w-full cursor-zoom-in bg-limewash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite lg:aspect-[410.67/420] lg:h-auto lg:max-h-[420px]"
              >
                <Image
                  src={d.image.src}
                  alt={d.image.alt}
                  fill
                  sizes="(min-width: 1024px) 29vw, 280px"
                  className="object-contain mix-blend-multiply"
                />
              </button>
              <figcaption className="text-small text-stone">
                {d.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <Sheet open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <SheetContent
          side="bottom"
          showCloseButton={false}
          overlayClassName="bg-ink/40 supports-backdrop-filter:backdrop-blur-none duration-[250ms]"
          className="inset-0 h-dvh gap-4 border-0 bg-limewash px-page-x-mobile pt-4 pb-5 text-ink shadow-none duration-[250ms] ease-out data-[side=bottom]:inset-0 data-[side=bottom]:h-dvh data-[side=bottom]:border-t-0 data-[side=bottom]:data-ending-style:translate-y-0 data-[side=bottom]:data-starting-style:translate-y-0 lg:px-page-x lg:pt-6 lg:pb-10"
        >
          {current ? (
            <>
              <div className="flex h-11 shrink-0 items-center justify-between">
                <SheetTitle className="text-small font-normal text-ink">
                  {current.caption}
                </SheetTitle>
                <SheetClose className="flex h-11 cursor-pointer items-center gap-2 py-3 pl-3 text-small focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite">
                  {copy.close}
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
              <div className="relative min-h-0 flex-1">
                <Image
                  src={current.image.src}
                  alt={current.image.alt}
                  fill
                  sizes="100vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </section>
  );
}
