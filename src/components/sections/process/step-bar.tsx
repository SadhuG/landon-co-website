"use client";

import { useEffect, useRef, useState } from "react";
import type { ProcessStep } from "@/copy/process";
import { isStuck } from "@/lib/scroll-spy";
import { cn } from "@/lib/utils";

/**
 * Figma "Process time bar" (119:6232): five equal parts, the current step in
 * Ink, the rest Limewash. Each step section opens with its own bar; it sticks
 * under the fixed nav (CSS sticky) while its step is on screen, so the stuck
 * bar always shows the step being read, and the next step's bar takes over
 * at the section's end.
 *
 * State In place = the 6 px bar. State Stuck = Paper band with an Ink 15%
 * line below and the step's number + name under its part (desktop) or at the
 * left (mobile): 1440×67 / 390×65, padding 16/14 above the bar. The band is
 * always laid out (negative margins keep it to 6 px in the page flow) and only
 * painted when stuck, so nothing jumps when it sticks.
 */
export function StepBar({
  steps,
  current,
}: {
  steps: ProcessStep[];
  current: number;
}) {
  const bar = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = bar.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const style = getComputedStyle(el);
      setStuck(
        isStuck(
          section.getBoundingClientRect().top,
          parseFloat(style.top) || 0,
          parseFloat(style.paddingTop) || 0,
        ),
      );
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
  }, []);

  const step = steps[current];

  return (
    <div
      ref={bar}
      aria-hidden="true"
      data-stuck={stuck || undefined}
      className={cn(
        "pointer-events-none sticky top-nav-mobile z-30 -mt-3.5 -mb-[45px] border-b pt-3.5 pb-3.5 transition-colors duration-150 lg:top-nav lg:-mt-4 lg:pt-4",
        stuck ? "border-ink-15 bg-paper" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto w-full max-w-page px-page-x-mobile lg:px-page-x">
        <div className="grid grid-cols-5 gap-1">
          {steps.map((s, i) => (
            <span
              key={s.number}
              className={cn("h-1.5", i === current ? "bg-ink" : "bg-limewash")}
            />
          ))}
        </div>
        <div
          className={cn(
            "mt-2.5 h-5 transition-opacity duration-150 lg:grid lg:grid-cols-5 lg:gap-1",
            stuck ? "opacity-100" : "invisible opacity-0",
          )}
        >
          <div
            className="flex items-center gap-2 whitespace-nowrap lg:items-baseline"
            style={{ gridColumnStart: current + 1 }}
          >
            <span className="font-mono text-label text-stone">
              {step.number}
            </span>
            <span className="text-small">{step.title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
