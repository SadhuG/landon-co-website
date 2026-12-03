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
 * pointer. While the button is held it turns Ink and the circles move apart.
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
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const el = target.current;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!el) return;

    const place = (e: PointerEvent) => {
      const c = cursor.current;
      if (c)
        c.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    const update = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !mouse.matches) return;
      place(e);
      const overControl = (e.target as Element | null)?.closest(INTERACTIVE);
      const show = !overControl || !el.contains(overControl);
      setVisible(show);
      el.style.cursor = show ? "none" : "";
    };
    const leave = () => {
      setVisible(false);
      setPressed(false);
      el.style.cursor = "";
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setPressed(true);
    };
    const up = () => setPressed(false);

    el.addEventListener("pointerenter", update);
    el.addEventListener("pointermove", update);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerenter", update);
      el.removeEventListener("pointermove", update);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      el.style.cursor = "";
    };
  }, [target]);

  if (!mounted) return null;

  const fill = pressed ? "bg-ink" : "bg-laterite";
  return createPortal(
    <div
      ref={cursor}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 flex items-center text-paper transition-[gap,opacity] duration-150 ease-out motion-reduce:transition-none",
        pressed ? "gap-3" : "gap-1.5",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <span className={cn("grid size-8 place-items-center rounded-full", fill)}>
        <Chevron />
      </span>
      <span
        className={cn(
          "flex h-12 items-center rounded-full px-5 text-[15px]",
          fill,
        )}
      >
        {label}
      </span>
      <span className={cn("grid size-8 place-items-center rounded-full", fill)}>
        <Chevron flip />
      </span>
    </div>,
    document.body,
  );
}
