"use client";

import Image from "next/image";
import { useRef } from "react";
import { DragCursor } from "@/components/site/drag-cursor";
import { LinkedSectionTitle } from "@/components/site/linked-title";
import { ProcessPanel, useStepPanel } from "@/components/site/process-panel";
import { deliverableImage } from "@/content/site-images";
import { process } from "@/copy/home";
import { processSteps } from "@/copy/process";
import { objectPosition } from "@/lib/site-image";
import { usePrefersReducedMotion } from "./use-reduced-motion";

const arrowButton =
  "-m-2 cursor-pointer p-2 text-h3 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite";

/**
 * Process (Figma Process · Horizontal scroll, Process card Size=Compact /
 * Mobile): steps in a sideways-scrolling row that bleeds off the right edge,
 * an Ink 15% line on the left of each step. ← → scroll to the first and last
 * step (Figma prototype); Learn more → opens that step's side panel
 * (Overlay · Process 0X, shared with /process). The open panel is in the URL
 * (`/#step-03`). With a mouse the row can also be dragged sideways, shown by
 * the Drag cursor (Figma "Cursor / Drag").
 */
export function ProcessSteps() {
  const row = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useStepPanel(processSteps);
  const reduced = usePrefersReducedMotion();

  /* Mouse drag-to-scroll (touch and trackpads scroll natively). */
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = row.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as Element).closest("a, button")) return;
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
    el.style.scrollSnapType = "none";
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    const el = row.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const el = row.current;
    if (el) el.style.scrollSnapType = "";
    // Keep `moved` until the click that follows the drag has been swallowed.
    window.setTimeout(() => (drag.current = null), 0);
  };

  const scrollTo = (end: "first" | "last") => {
    const el = row.current;
    if (!el) return;
    el.scrollTo({
      left: end === "first" ? 0 : el.scrollWidth,
      behavior: reduced ? "auto" : "smooth",
    });
  };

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
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="scrollbar-none flex snap-x snap-proximity scroll-pl-page-x-mobile overflow-x-auto pl-page-x-mobile select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-laterite lg:scroll-pl-page-x lg:pl-page-x"
      >
        {processSteps.map((s, i) => {
          const photo = deliverableImage(s.image);
          return (
            <li
              key={s.number}
              className="relative flex w-[300px] shrink-0 snap-start flex-col border-l border-ink-15 px-5 lg:w-[480px] lg:px-8"
            >
              <span className="font-mono text-label text-stone">
                {s.number}
              </span>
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
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 416px, 260px"
                  draggable={false}
                  className="object-cover"
                  style={{ objectPosition: objectPosition(photo) }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <DragCursor target={row} />
      <ProcessPanel steps={processSteps} open={open} onOpenChange={setOpen} />
    </section>
  );
}
