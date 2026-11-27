import type { ReactNode } from "react";
import type { FactRow } from "@/lib/studio-contact";
import { cn } from "@/lib/utils";

/** Underlined value link (Figma: Geist text with UNDERLINE, 1 px). */
export const valueLinkStyles =
  "underline decoration-1 underline-offset-[3px] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite";

/**
 * One row of a Figma "Facts" table: 1 px ink-15 top line, 12 px padding,
 * Small Stone key, Small Ink value. Key width and gap differ by table, so
 * `keyClassName`/`className` carry them.
 */
export function Fact({
  label,
  children,
  center,
  keyClassName,
  className,
}: {
  label: string;
  children: ReactNode;
  center?: boolean;
  keyClassName: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex border-t border-ink-15 py-3",
        center ? "items-center" : "items-start",
        className,
      )}
    >
      <dt className={cn("shrink-0 text-small text-stone", keyClassName)}>
        {label}
      </dt>
      <dd className="min-w-0 flex-1 text-small">{children}</dd>
    </div>
  );
}

/**
 * Facts table of the Studio and Contact page headers (Figma 186:12541 /
 * 186:12475): rows 45 tall, key 140 + 24 gap (mobile 112 + 16).
 */
export function FactList({
  rows,
  className,
}: {
  rows: FactRow[];
  className?: string;
}) {
  return (
    <dl className={className}>
      {rows.map((row) => (
        <Fact
          key={row.label}
          label={row.label}
          keyClassName="w-28 lg:w-35"
          className="gap-4 lg:gap-6"
        >
          {row.href ? (
            <a
              href={row.href}
              className={valueLinkStyles}
              {...(row.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {row.value}
            </a>
          ) : (
            row.value
          )}
        </Fact>
      ))}
    </dl>
  );
}
