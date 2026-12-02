import { buildLegacyTheme } from "sanity";
import { colors } from "@/brand/tokens";

/* Geist is loaded by the dashboard's layout (src/app/admin/layout.tsx). */
const sans =
  'var(--font-geist-sans), "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const mono = 'var(--font-geist-mono), "Geist Mono", ui-monospace, monospace';

/**
 * The dashboard in L&Co's colours: Paper backgrounds, Ink text, Laterite for
 * the main buttons, links and focus rings, Stone for quiet text.
 *
 * Sanity 6 still themes the Studio only through `buildLegacyTheme` (marked
 * deprecated for a future major, with no replacement yet).
 */
export const theme = buildLegacyTheme({
  "--font-family-base": sans,
  "--font-family-monospace": mono,

  "--black": colors.ink,
  "--white": colors.paper,
  "--gray-base": colors.ink,
  "--gray": colors.stone,

  "--component-bg": colors.paper,
  "--component-text-color": colors.ink,

  "--brand-primary": colors.laterite,
  "--focus-color": colors.laterite,
  "--default-button-color": colors.stone,
  "--default-button-primary-color": colors.laterite,

  "--main-navigation-color": colors.paper,
  "--main-navigation-color--inverted": colors.ink,
});
