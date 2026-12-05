"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** The homepage hero marks itself with this attribute. */
export const NAV_HERO_ATTR = "data-nav-hero";

const DESKTOP = "(min-width: 64rem)";
const REDUCED = "(prefers-reduced-motion: reduce)";

type State = { over: boolean; progress: number };
const SOLID: State = { over: false, progress: 1 };

/**
 * The fixed nav's frame (Figma Nav 15:958, Version=Default / Over photo).
 *
 * On the homepage, from lg up, the nav starts over the full-screen hero photo:
 * no background or line, its edges 80 px from the screen edges (lined up with
 * the hero headline), the links on a translucent paper plate. While the first
 * half of the hero scrolls by, the edges move in to the page column
 * (`--container-page`, 1920 max, so this only shows on screens wider than 1920;
 * `--nav-progress` 0 → 1). Once the hero's bottom has passed under the nav it
 * turns solid: paper background, ink 15% line, links without the plate.
 * Reduced motion: no in-between, the edges jump with the switch.
 * Every other page, and mobile, always has the solid nav.
 */
export function NavFrame({ children }: { children: React.ReactNode }) {
  const isHome = usePathname() === "/";
  // Server render and first paint on the homepage: the page starts at the top.
  const [state, setState] = useState<State>({
    over: isHome,
    progress: isHome ? 0 : 1,
  });
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isHome) return;
    const desktop = window.matchMedia(DESKTOP);
    const reduced = window.matchMedia(REDUCED);
    let frame = 0;

    const measure = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>(`[${NAV_HERO_ATTR}]`);
      if (!hero || !desktop.matches) {
        setState({ over: false, progress: 1 });
        return;
      }
      const nav = header.current?.offsetHeight ?? 64;
      const { top, height } = hero.getBoundingClientRect();
      const scrolled = -top;
      const over = top + height > nav;
      const progress = reduced.matches
        ? over
          ? 0
          : 1
        : Math.min(1, Math.max(0, scrolled / (height / 2)));
      setState((s) =>
        s.over === over && s.progress === progress ? s : { over, progress },
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktop.addEventListener("change", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [isHome]);

  // Other pages always get the solid nav, whatever the homepage left behind.
  const shown = isHome ? state : SOLID;

  return (
    <header
      ref={header}
      data-over-photo={shown.over || undefined}
      style={
        {
          "--nav-progress": shown.progress,
        } as React.CSSProperties
      }
      className={cn(
        "group/nav fixed inset-x-0 top-0 z-40 h-nav-mobile border-b border-ink-15 bg-paper lg:h-nav",
        "transition-[background-color,border-color] duration-300 ease-out motion-reduce:transition-none",
        "lg:data-over-photo:border-transparent lg:data-over-photo:bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
