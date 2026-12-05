"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

/** Links and buttons inside a drag area keep the normal pointer. */
const INTERACTIVE = "a, button, [role='button'], input, select, textarea";

const noSubscribe = () => () => {};
/** False while server-rendering and hydrating, true after: the portal needs <body>. */
const useIsClient = () =>
  useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

function Chevron({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={cn("size-3", flip && "-scale-x-100")}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.5 2.5 4 6l3.5 3.5" />
    </svg>
  );
}

/**
 * Figma "Cursor / Drag": over a sideways-moving row, a mouse pointer becomes
 * a Laterite "Drag" pill with a chevron circle either side, centred on the
 * pointer. It looks the same while the button is held.
 * Over a link or button the normal pointer comes back. Only for a fine,
 * hover-capable pointer (a mouse); touch keeps native swiping.
 *
 * `target` is the row; it gets `cursor: none` while the drag cursor shows.
 */
export function DragCursor({
  target,
  label = "Drag",
}: {
  target: React.RefObject<HTMLElement | null>;
  label?: string;
}) {
  const cursor = useRef<HTMLDivElement>(null);
  const mounted = useIsClient();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = target.current;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!el) return;

    const place = (e: PointerEvent) => {
      const c = cursor.current;
      if (c)
        c.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    let last: { x: number; y: number } | null = null;
    const show = (hit: Element | null) => {
      const overControl = hit?.closest(INTERACTIVE);
      const on = !overControl || !el.contains(overControl);
      setVisible(on);
      el.style.cursor = on ? "none" : "";
    };
    const update = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mouse.matches) return;
      last = { x: e.clientX, y: e.clientY };
      place(e);
      show(e.target as Element | null);
    };
    const leave = () => {
      last = null;
      setVisible(false);
      el.style.cursor = "";
    };
    // Scrolling moves the row out from under a still mouse without any
    // pointerleave, so check what is under the last pointer position.
    const recheck = () => {
      if (!last) return;
      const hit = document.elementFromPoint(last.x, last.y);
      if (hit && el.contains(hit)) show(hit);
      else leave();
    };
    el.addEventListener("pointerenter", update);
    el.addEventListener("pointermove", update);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", recheck, { capture: true, passive: true });
    return () => {
      el.removeEventListener("pointerenter", update);
      el.removeEventListener("pointermove", update);
      el.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", recheck, { capture: true });
      el.style.cursor = "";
    };
  }, [target]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={cursor}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 flex items-center gap-1.5 text-paper transition-opacity duration-150 ease-out motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <span className="grid size-8 place-items-center rounded-full bg-laterite">
        <Chevron />
      </span>
      <span className="flex h-12 items-center rounded-full bg-laterite px-5 text-[15px]">
        {label}
      </span>
      <span className="grid size-8 place-items-center rounded-full bg-laterite">
        <Chevron flip />
      </span>
    </div>,
    document.body,
  );
}
