"use client";

import { useEffect, useRef, useState } from "react";
import { legalCopy as copy, type LegalSection } from "@/copy/legal";
import { activeIndex } from "@/lib/scroll-spy";
import { cn } from "@/lib/utils";

const DESKTOP = "(min-width: 1024px)";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite";

/**
 * Desktop "On this page" (Figma "Contents (sticks while scrolling)"): 280 px
 * column pinned under the nav, label then the seven links 14 apart, each with
 * a 2 px line on its left and 12 px inset. The section being read is Ink with
 * an Ink line; the rest Stone with an ink-15 line.
 */
export function LegalContents({ sections }: { sections: LegalSection[] }) {
  const [active, setActive] = useState(0);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const root = document.documentElement;
      // At the very bottom the last sections can't reach the reading line.
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        setActive(sections.length - 1);
        return;
      }
      const tops = sections.map(
        ({ id }) =>
          document.getElementById(id)?.getBoundingClientRect().top ?? Infinity,
      );
      // Reading line: 48 px under where the stuck contents sit, so a section
      // jumped to from the contents (scroll-margin = that top) is current.
      const nav = navRef.current;
      const stuckTop = nav ? parseFloat(getComputedStyle(nav).top) || 0 : 0;
      setActive(activeIndex(tops, stuckTop + 48));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return (
    <nav
      ref={navRef}
      aria-label={copy.onThisPage}
      className="sticky top-[calc(var(--spacing-nav)+48px)] flex flex-col gap-3.5"
    >
      <p className="text-small text-stone">{copy.onThisPage}</p>
      <ul className="flex flex-col gap-3.5">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={i === active ? "location" : undefined}
              className={cn(
                "block border-l-2 pl-3 text-small transition-colors",
                i === active
                  ? "border-ink text-ink"
                  : "border-ink-15 text-stone hover:text-ink",
                focus,
              )}
            >
              {s.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * Mobile "On this page": a list above the text, rows 32 tall (6 px padding)
 * with a 1 px ink-15 line on the left and 20 px inset, label + "  ↓".
 */
export function LegalContentsMobile({
  sections,
}: {
  sections: LegalSection[];
}) {
  return (
    <nav aria-label={copy.onThisPage} className="flex flex-col gap-3">
      <p className="text-small text-stone">{copy.onThisPage}</p>
      <ul className="flex flex-col">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={cn(
                "block border-l border-ink-15 py-1.5 pl-5 text-small whitespace-pre-wrap",
                focus,
              )}
            >
              {s.heading}
              <span aria-hidden="true">{`  ${copy.jumpArrow}`}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
