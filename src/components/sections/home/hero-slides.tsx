"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import type { SiteImage } from "@/content";
import { hero } from "@/copy/home";
import { wrapIndex } from "@/lib/carousel";
import { objectPosition } from "@/lib/site-image";
import { NAV_HERO_ATTR } from "@/components/site/nav-frame";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "./use-reduced-motion";

export type HeroSlide = { name: string; href: string; image: SiteImage };

const SLIDE_MS = 5000; // 5 s per slide (Figma prototype had 3 s)
const SWIPE_PX = 40;

const number = (i: number) => String(i + 1).padStart(2, "0");

const activeLink =
  "underline decoration-1 underline-offset-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite";

/**
 * Hero (Figma Hero v1 · Image + featured card, Slide=1–4; Mobile / Hero).
 * Full-bleed photo, no gradient or overlay; picker card bottom-left.
 * The hero fills the whole screen on every device, with the nav over the
 * photo (NavFrame reads `data-nav-hero`). The headline sits 8% of the visible
 * height below the nav (40–96 px) and the picker the same distance above the
 * bottom. Desktop: headline and tabs 80 px from the left edge at every width. The picker card
 * is paper 90% with the photo blurred behind it (grey labels stay ≥ 4.6 : 1). Headline 72 px when the hero is under 700 px.
 * Each slide shows for 5 s: the active tab's bar fills as the timer and the
 * next slide comes when it is full. Hover and clicks don't pause it; keyboard
 * focus inside the hero does (the bar stops);
 * reduced motion turns it off and shows the bar full.
 */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReducedMotion();
  const n = slides.length;
  const go = useCallback((i: number) => setActive(wrapIndex(i, n)), [n]);
  const timed = !reduced && n > 1;

  /* The active tab's bar: fills over SLIDE_MS, then moves to the next slide. */
  const timer = (className: string) =>
    timed ? (
      <span
        key={active}
        aria-hidden="true"
        onAnimationEnd={() => go(active + 1)}
        className={cn("block origin-left animate-timer bg-ink", className)}
        style={{
          animationDuration: `${SLIDE_MS}ms`,
          animationPlayState: paused ? "paused" : "running",
        }}
      />
    ) : (
      <span aria-hidden="true" className={cn("block bg-ink", className)} />
    );

  const startX = useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) >= SWIPE_PX) go(active + (dx < 0 ? 1 : -1));
  };

  const current = slides[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={hero.pickerLabel}
      {...{ [NAV_HERO_ATTR]: "" }}
      className="relative -mt-(--hero-nav) flex h-svh min-h-[560px] flex-col justify-between overflow-hidden px-page-x-mobile pt-[calc(var(--hero-nav)+var(--hero-gap))] pb-(--hero-gap) [--hero-gap:clamp(40px,calc((100svh-var(--hero-nav))*0.08),96px)] [--hero-nav:var(--spacing-nav-mobile)] lg:min-h-[624px] lg:px-page-x lg:[--hero-nav:var(--spacing-nav)]"
      // Hover and mouse clicks never pause; only keyboard focus does, so
      // the slide doesn't change under someone tabbing through the picker.
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) setPaused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div
        className="absolute inset-0 touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
      >
        {slides.map((slide, i) => (
          <Image
            key={slide.href}
            src={slide.image.src}
            alt={i === active ? slide.image.alt : ""}
            aria-hidden={i !== active}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            draggable={false}
            className={cn(
              "object-cover transition-opacity duration-300 ease-out motion-reduce:transition-none",
              i === active ? "opacity-100" : "opacity-0",
            )}
            style={{ objectPosition: objectPosition(slide.image) }}
          />
        ))}
      </div>

      <h1 className="relative max-w-[900px] text-m-display font-normal lg:text-display lg:[@media(max-height:763px)]:text-[72px]/[72px]">
        {hero.headline}
      </h1>

      {/* Mobile: progress bars + the active project (Mobile / Hero). */}
      <div className="relative flex flex-col gap-3 bg-paper/90 p-4 backdrop-blur-[20px] lg:hidden">
        <div className="flex gap-2">
          {slides.map((slide, i) => (
            <button
              key={slide.href}
              type="button"
              aria-label={`Show ${number(i)}: ${slide.name}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(i)}
              className="relative h-0.5 flex-1 cursor-pointer bg-ink-15 after:absolute after:inset-x-0 after:-inset-y-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-laterite"
            >
              {i === active && timer("absolute inset-0")}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-3">
          <span className="font-mono text-label text-stone">
            {number(active)}
          </span>
          <Link href={current.href} className={cn("text-small", activeLink)}>
            {current.name} ↗
          </Link>
        </p>
      </div>

      {/* Desktop: four tabs; the active one links to its project. */}
      <ul className="relative hidden w-fit gap-8 bg-paper/90 px-6 py-5 backdrop-blur-[20px] lg:flex">
        {slides.map((slide, i) => (
          <li
            key={slide.href}
            className="relative flex w-40 flex-col gap-1 border-t-2 border-ink-15 pt-3"
          >
            {i === active && timer("absolute inset-x-0 -top-0.5 h-0.5")}
            <span className="font-mono text-label text-stone">{number(i)}</span>
            {i === active ? (
              <Link
                href={slide.href}
                className={cn("self-start text-small", activeLink)}
              >
                {slide.name} ↗
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => go(i)}
                className="cursor-pointer self-start text-left text-small text-stone after:absolute after:inset-0 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
              >
                <span className="sr-only">Show </span>
                {slide.name}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
