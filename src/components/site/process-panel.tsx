"use client";

import Image from "next/image";
import { useCallback, useState, useSyncExternalStore } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { deliverableImage } from "@/content/site-images";
import { processPanel, type ProcessStep } from "@/copy/process";
import { stepHash, stepIndexFromHash } from "@/lib/process";
import { objectPosition } from "@/lib/site-image";

/* The URL hash is the panel state: `#step-03` = step 03's panel is open. */
const HASH_EVENT = "lco:hash";

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  window.addEventListener(HASH_EVENT, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener(HASH_EVENT, onChange);
  };
};

/**
 * Which step panel is open, read from the URL hash, and a setter that writes
 * it back (replaceState, so panels don't pile up in the back history).
 */
export function useStepPanel(steps: ProcessStep[]) {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  const open = stepIndexFromHash(hash, steps.length);

  const setOpen = useCallback(
    (index: number | null) => {
      const { pathname, search } = window.location;
      const url =
        index === null
          ? `${pathname}${search}`
          : `${pathname}${search}${stepHash(steps[index].number)}`;
      window.history.replaceState(window.history.state, "", url);
      window.dispatchEvent(new Event(HASH_EVENT));
    },
    [steps],
  );

  return [open, setOpen] as const;
}

/**
 * Process step side panel (Figma Overlay · Process 0X, 186:13110…186:13098 /
 * 186:13940…186:13932): desktop 480 wide on the right over a 40 % Ink dim,
 * mobile full screen; 0.25 s dissolve. Escape, Close and a click on the dim
 * close it; focus goes back to what opened it (or `returnFocus`).
 */
export function ProcessPanel({
  steps,
  open,
  onOpenChange,
  returnFocus,
}: {
  steps: ProcessStep[];
  open: number | null;
  onOpenChange: (open: number | null) => void;
  /**
   * Where focus goes on close, for pages where only the URL hash opens panels
   * (no button to return to). Without it focus returns to the opening button.
   */
  returnFocus?: (index: number) => HTMLElement | null;
}) {
  // Keep the last step on screen while the panel fades out.
  const [last, setLast] = useState<number | null>(open);
  if (open !== null && open !== last) setLast(open);
  const shown = open ?? last;
  const step = shown === null ? null : steps[shown];
  const photo = step ? deliverableImage(step.image) : null;

  return (
    <Sheet open={open !== null} onOpenChange={(o) => !o && onOpenChange(null)}>
      <SheetContent
        side="right"
        showCloseButton={false}
        finalFocus={() => {
          if (shown === null || !returnFocus) return true;
          return returnFocus(shown) ?? true;
        }}
        overlayClassName="bg-ink/40 supports-backdrop-filter:backdrop-blur-none max-lg:hidden duration-[250ms]"
        className="w-full gap-6 overflow-y-auto border-0 bg-paper px-page-x-mobile pt-4 pb-5 text-ink shadow-none duration-[250ms] ease-out data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:border-l-0 data-[side=right]:data-ending-style:translate-x-0 data-[side=right]:data-starting-style:translate-x-0 data-[side=right]:sm:max-w-none lg:gap-8 lg:px-10 lg:pt-8 lg:pb-10 lg:data-[side=right]:w-[480px]"
      >
        {step && photo ? (
          <>
            <div className="flex h-11 shrink-0 items-center justify-between">
              <span className="font-mono text-label text-stone uppercase">
                {processPanel.step} {step.number}
              </span>
              <SheetClose className="flex h-11 cursor-pointer items-center gap-2 py-3 pl-3 text-small focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite">
                {processPanel.close}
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
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover"
                style={{ objectPosition: objectPosition(photo) }}
              />
            </div>
            <p className="text-body">{step.body}</p>
            <div>
              <h3 className="pb-2 font-mono text-label text-stone uppercase">
                {processPanel.youGet}
              </h3>
              <ul>
                {step.deliverables.map(({ title }) => (
                  <li
                    key={title}
                    className="border-b border-ink-15 py-3 text-body"
                  >
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
