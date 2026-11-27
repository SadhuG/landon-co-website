/**
 * Title parts with Figma's per-breakpoint line breaks: `br("all")` breaks on
 * both, `br("lg")` only on desktop (a space on mobile), `br("sm")` only on
 * mobile.
 */
export type Break = { br: "all" | "lg" | "sm" };
export type TitlePart = string | Break;

export const br = (at: Break["br"] = "all"): Break => ({ br: at });
