import { cn } from "@/lib/utils";
import { SmartLink, type SmartLinkProps } from "./smart-link";

/**
 * Figma "Button" (15:936): 50 px tall, 14/24 padding, Geist/Small label.
 * Primary = Ink fill (hover Stone); Secondary = 1 px Ink border (hover Limewash).
 * Accent = Laterite fill, 40 px tall, 16 px sides (hover Ink) — the nav's
 * "Start a project". Focus = 2 px outline outside: Laterite, or Ink on Accent.
 */
export const buttonStyles = {
  base: "inline-flex h-[50px] items-center justify-center gap-2 border px-6 text-small whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite",
  primary: "border-ink bg-ink text-paper hover:border-stone hover:bg-stone",
  secondary: "border-ink text-ink hover:bg-limewash",
  accent:
    "h-10 gap-1.5 border-laterite bg-laterite px-4 text-paper hover:border-ink hover:bg-ink focus-visible:outline-offset-2 focus-visible:outline-ink",
} as const;

export function ButtonLink({
  variant = "secondary",
  className,
  ...props
}: SmartLinkProps & { variant?: "primary" | "secondary" | "accent" }) {
  return (
    <SmartLink
      className={cn(buttonStyles.base, buttonStyles[variant], className)}
      {...props}
    />
  );
}
