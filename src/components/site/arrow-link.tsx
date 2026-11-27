import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SmartLink } from "./smart-link";

/** ↗ goes to a separate page; → opens a side panel on the same page. */
export const ARROWS = { page: "↗", panel: "→" } as const;

type Common = {
  children: ReactNode;
  className?: string;
  /** false hides the arrow (Figma "Send another note" uses the link style without one). */
  arrow?: boolean;
};

export type ArrowLinkProps =
  | (Common & { kind: "page"; href: string } & Omit<
        ComponentPropsWithoutRef<"a">,
        "href" | "children" | "className"
      >)
  | (Common & { kind: "panel"; href?: undefined } & Omit<
        ComponentPropsWithoutRef<"button">,
        "children" | "className"
      >);

/**
 * Figma "Button / Style=Link" (15:933): Geist/Small label, 8 px gap to the
 * arrow, 4 px padding above, 5 below (Figma hugs it to 29 px), 1 px Ink underline (2 px on hover),
 * 2 px Laterite focus outline.
 */
const styles =
  "inline-flex items-center gap-2 pt-1 pb-[5px] text-small text-ink shadow-[inset_0_-1px_0_var(--color-ink)] transition-shadow hover:shadow-[inset_0_-2px_0_var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite";

export function ArrowLink(props: ArrowLinkProps) {
  const arrow =
    props.arrow === false ? null : (
      <span aria-hidden="true" data-arrow>
        {ARROWS[props.kind]}
      </span>
    );

  if (props.kind === "page") {
    const { children, className, href, ...rest } = props;
    return (
      <SmartLink
        href={href}
        className={cn(styles, className)}
        {...withoutKind(rest)}
      >
        <span>{children}</span>
        {arrow}
      </SmartLink>
    );
  }

  const { children, className, ...rest } = props;
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={cn(styles, "cursor-pointer", className)}
      {...withoutKind(rest)}
    >
      <span>{children}</span>
      {arrow}
    </button>
  );
}

function withoutKind<T extends { kind: string; arrow?: boolean }>(
  props: T,
): Omit<T, "kind" | "arrow"> {
  const rest: Partial<T> = { ...props };
  delete rest.kind;
  delete rest.arrow;
  return rest as Omit<T, "kind" | "arrow">;
}
