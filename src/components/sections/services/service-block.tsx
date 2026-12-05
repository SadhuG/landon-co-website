"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/sections/home/use-reduced-motion";
import { ArrowLink } from "@/components/site/arrow-link";
import { ButtonLink } from "@/components/site/button-link";
import { deliverableImage } from "@/content/site-images";
import { servicesPage, type Service } from "@/copy/services";
import { activeIndex } from "@/lib/scroll-spy";
import { objectPosition } from "@/lib/site-image";
import { cn } from "@/lib/utils";

const DESKTOP = "(min-width: 1024px)";

/**
 * One service (Figma "Service · <name>", layout R). Desktop: a 400 px text
 * column pinned under the nav (CSS sticky) while the 800 px pictures scroll
 * past; the index row of the picture being read is Ink with a 2 px Ink line,
 * the others Stone. Figma shows this as an 800 px frame whose picture column
 * scrolls inside it; on the site the page itself scrolls.
 *
 * Mobile: text, then the pictures as a swipe row; every index row is Ink.
 * Index rows scroll to their picture (Figma SCROLL_TO).
 */
export function ServiceBlock({
  service,
  first,
}: {
  service: Service;
  /** The first block has no hairline above it. */
  first?: boolean;
}) {
  const pictures = useRef<(HTMLLIElement | null)[]>([]);
  const column = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const tops = pictures.current.map(
        (el) => el?.getBoundingClientRect().top ?? Infinity,
      );
      setActive(activeIndex(tops, window.innerHeight / 2));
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

  // A short window (e.g. 1280×600) can't fit the whole pinned column under
  // the nav. Then it pins with its bottom at the window's bottom instead, so
  // it scrolls with the page until the last index row is in view.
  useEffect(() => {
    const el = column.current;
    if (!el) return;
    const desktop = window.matchMedia(DESKTOP);
    const fit = () => {
      if (!desktop.matches) {
        el.style.top = "";
        return;
      }
      const nav = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--spacing-nav",
        ),
      );
      const room = window.innerHeight - el.offsetHeight - 24;
      el.style.top = room < nav ? `${room}px` : "";
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
      el.style.top = "";
    };
  }, []);

  const goTo = (i: number) => {
    const desktop = window.matchMedia(DESKTOP).matches;
    pictures.current[i]?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      // Mobile: slide the swipe row only; don't move the page.
      block: desktop ? "start" : "nearest",
      inline: "start",
    });
    if (desktop) setActive(i);
  };

  const titleId = `${service.id}-title`;

  return (
    <section
      id={service.id}
      aria-labelledby={titleId}
      className="relative mx-auto w-full max-w-page scroll-mt-nav-mobile lg:flex lg:scroll-mt-nav lg:gap-20 lg:px-page-x"
    >
      {first ? null : (
        <div
          aria-hidden="true"
          className="absolute inset-x-page-x-mobile top-0 h-px bg-ink-15 lg:inset-x-page-x"
        />
      )}

      <div
        ref={column}
        className="px-page-x-mobile pt-section-mobile lg:sticky lg:top-nav lg:w-[400px] lg:shrink-0 lg:self-start lg:px-0 lg:pt-24"
      >
        <h2 id={titleId} className="text-m-h1 lg:text-h1">
          {service.title}
        </h2>
        <p className="mt-4 text-body-lg text-stone lg:mt-7 lg:text-ink">
          {service.summary}
        </p>
        <div className="mt-12 lg:mt-7">
          <ArrowLink kind="page" href={`/projects/${service.example.slug}`}>
            {service.example.label}
          </ArrowLink>
        </div>
        <div className="mt-5 lg:mt-7">
          <ButtonLink href={servicesPage.startProject.href} variant="primary">
            {servicesPage.startProject.label}
          </ButtonLink>
        </div>
        <ul className="mt-6 lg:mt-7 lg:pt-2">
          {service.pictures.map((p, i) => (
            <li key={p.caption}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-controls={`${service.id}-picture-${i + 1}`}
                data-active={i === active || undefined}
                className={cn(
                  "block w-full cursor-pointer py-2.5 pl-5 text-left text-body shadow-[inset_1px_0_0_var(--color-ink-15)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-laterite lg:pl-3",
                  i === active
                    ? "lg:shadow-[inset_2px_0_0_var(--color-ink)]"
                    : "lg:text-stone lg:hover:text-ink",
                )}
              >
                {p.caption}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Focusable so keyboard users can scroll the mobile swipe row. */}
      <ul
        tabIndex={0}
        aria-label={service.title}
        className="scrollbar-none flex snap-x snap-proximity scroll-px-page-x-mobile gap-3 overflow-x-auto px-page-x-mobile pt-10 pb-16 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-laterite lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-16 lg:overflow-visible lg:px-0 lg:py-24"
      >
        {service.pictures.map((p, i) => {
          const image = deliverableImage(p.image);
          return (
            <li
              key={p.caption}
              id={`${service.id}-picture-${i + 1}`}
              ref={(el) => {
                pictures.current[i] = el;
              }}
              className="w-[300px] shrink-0 snap-start lg:w-auto lg:scroll-mt-[calc(var(--spacing-nav)+96px)]"
            >
              <div className="relative aspect-[3/2] lg:aspect-[800/480] lg:max-h-[480px]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1920px) 1280px, (min-width: 1024px) 56vw, 300px"
                  className="object-cover"
                  style={{ objectPosition: objectPosition(image) }}
                />
              </div>
              <p className="mt-3 text-small lg:mt-3.5 lg:text-body">
                {p.caption}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
