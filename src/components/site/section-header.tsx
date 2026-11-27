import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SectionHeaderProps = {
  title: ReactNode;
  summary?: ReactNode;
  /** A link in the summary's place (e.g. "All projects ↗"). */
  action?: ReactNode;
  /** h2 for sections, h1 when the header opens a page. */
  as?: "h1" | "h2";
  className?: string;
};

/**
 * Shared section header (Figma "Section header"/"Group header" frames).
 * Desktop: Geist/Heading 1 title left, 440 px Stone Body Large summary right,
 * bottom-aligned, 40 px min gap. Mobile: Mobile/Heading 1 title, summary
 * below with a 16 px gap. No rule above the title. An `action` link sits
 * where the summary would (bottom-right; mobile below the title).
 */
export function SectionHeader({
  title,
  summary,
  action,
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        className,
      )}
    >
      <Heading className="text-m-h1 font-normal lg:text-h1">{title}</Heading>
      {summary ? (
        <p className="text-body-lg text-stone lg:w-summary lg:shrink-0">
          {summary}
        </p>
      ) : null}
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
