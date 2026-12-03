"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DragCursor } from "@/components/site/drag-cursor";
import { LinkedSectionTitle } from "@/components/site/linked-title";
import type { Project } from "@/content";
import { recentWork } from "@/copy/home";
import { relativeSlot, wrapIndex } from "@/lib/carousel";
import { projectCodeLine } from "@/lib/project-code";
import { objectPosition } from "@/lib/site-image";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "./use-reduced-motion";

const SWIPE_PX = 40;
const AUTOPLAY_MS = 3000;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Where each card sits, by slot (0 = active). Desktop is Figma's Coverflow
 * (State Active 440×540, Near 340×400, Far 280×320, 40 px gaps, images
 * centred on one line); slots ±3 and beyond are hidden off-stage. Mobile
 * (Mobile / Projects carousel) is a row of equal 280×340 cards, 16 px apart.
 * Images of the neighbours are dimmed to 70%.
 */
const DESKTOP_SLOT: Record<number, string> = {
  [-3]: "lg:left-[calc(50%-1240px)] lg:top-[110px] lg:w-[280px]",
  [-2]: "lg:left-[calc(50%-920px)] lg:top-[110px] lg:w-[280px]",
  [-1]: "lg:left-[calc(50%-600px)] lg:top-[70px] lg:w-[340px]",
  0: "lg:left-[calc(50%-220px)] lg:top-0 lg:w-[440px]",
  1: "lg:left-[calc(50%+260px)] lg:top-[70px] lg:w-[340px]",
  2: "lg:left-[calc(50%+640px)] lg:top-[110px] lg:w-[280px]",
  3: "lg:left-[calc(50%+960px)] lg:top-[110px] lg:w-[280px]",
};
const DESKTOP_IMAGE: Record<number, string> = {
  0: "lg:h-[540px]",
  1: "lg:h-[400px]",
  2: "lg:h-[320px]",
  3: "lg:h-[320px]",
};

/**
 * Recent work (Figma Projects carousel · Coverflow · Neighbours=Dimmed).
 * Circular: ← → step one project, the counter follows, a click on a
 * neighbour brings it to the middle, and a drag or swipe moves one step.
 * Moves use Figma's smart-animate curve (0.7 s), instant with reduced motion.
 * Plays on its own, one project every 3 s, looping; it pauses while a mouse
 * is over the cards, while it has keyboard focus and while it is off screen, and
 * not at all with reduced motion. A mouse sees the Drag cursor on the cards.
 */
export function RecentWork({ projects }: { projects: Project[] }) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const go = (i: number) => setActive(wrapIndex(i, n));

  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || hovered || focused || !onScreen || n < 2) return;
    const t = window.setTimeout(
      () => setActive((a) => wrapIndex(a + 1, n)),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(t);
  }, [active, reduced, hovered, focused, onScreen, n]);

  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) >= SWIPE_PX) {
      d.moved = true;
      go(active + (dx < 0 ? 1 : -1));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(active - 1);
    else if (e.key === "ArrowRight") go(active + 1);
    else return;
    e.preventDefault();
  };

  const controls = (
    <div className="flex items-center gap-4 lg:gap-6">
      <button
        type="button"
        aria-label={recentWork.previous}
        onClick={() => go(active - 1)}
        className="-m-2 cursor-pointer p-2 text-h3 focus-visible:outline-2 focus-visible:outline-laterite"
      >
        <span aria-hidden="true">←</span>
      </button>
      <p aria-live="polite" className="font-mono text-label text-stone">
        <span className="sr-only">{projects[active].name}, </span>
        {pad(active + 1)} / {pad(n)}
      </p>
      <button
        type="button"
        aria-label={recentWork.next}
        onClick={() => go(active + 1)}
        className="-m-2 cursor-pointer p-2 text-h3 focus-visible:outline-2 focus-visible:outline-laterite"
      >
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );

  return (
    <section
      ref={section}
      aria-roledescription="carousel"
      aria-label={recentWork.label}
      onKeyDown={onKeyDown}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="mx-auto flex w-full max-w-page flex-col gap-title-gap-home-mobile py-section-home-mobile lg:gap-title-gap-home lg:py-section-home"
    >
      <div className="flex flex-col gap-4 px-page-x-mobile lg:flex-row lg:items-end lg:justify-between lg:px-page-x">
        <LinkedSectionTitle title={recentWork.title} />
        {controls}
      </div>

      <div
        ref={stage}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className="relative h-[426px] touch-pan-y overflow-hidden select-none lg:h-[610px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        <ul>
          {projects.map((project, i) => {
            const slot = relativeSlot(i, active, n);
            const far = Math.abs(slot) >= 3;
            const isActive = slot === 0;
            return (
              <li
                key={project.slug}
                aria-hidden={!isActive}
                aria-roledescription="slide"
                aria-label={`${pad(i + 1)} / ${pad(n)}`}
                onClick={() => {
                  if (drag.current?.moved) return;
                  if (!isActive) go(i);
                }}
                style={{ "--slot": slot } as React.CSSProperties}
                className={cn(
                  "absolute top-0 left-[calc(50%-140px+var(--slot)*296px)] w-[280px] transition-[left,top,width,opacity] duration-700 ease-carousel motion-reduce:transition-none",
                  DESKTOP_SLOT[Math.max(-3, Math.min(3, slot))],
                  far ? "opacity-0" : "opacity-100",
                )}
              >
                <div
                  className={cn(
                    "relative h-[340px] overflow-hidden transition-[height,opacity] duration-700 ease-carousel motion-reduce:transition-none",
                    DESKTOP_IMAGE[Math.min(3, Math.abs(slot))],
                    isActive ? "opacity-100" : "opacity-70",
                  )}
                >
                  <Image
                    src={project.mainImage.src}
                    alt={isActive ? project.mainImage.alt : ""}
                    fill
                    sizes="(min-width: 1024px) 440px, 280px"
                    draggable={false}
                    className="object-cover"
                    style={{
                      objectPosition: objectPosition(project.mainImage),
                    }}
                  />
                </div>
                <div
                  className={cn(
                    "flex flex-col gap-1 pt-4 transition-opacity duration-700 ease-carousel motion-reduce:transition-none",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                >
                  <h3 className="text-body-lg">{project.name}</h3>
                  <p className="font-mono text-label text-laterite">
                    {projectCodeLine(project)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <DragCursor target={stage} />
    </section>
  );
}
