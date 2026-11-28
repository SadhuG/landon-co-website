/**
 * 404 copy, verbatim from Figma "L&Co v4" (404 · Desktop · Design 186:12274,
 * Mobile 186:13130).
 */
export const notFoundCopy = {
  metaTitle: "Page not found",
  eyebrow: "Error 404",
  title: "This page isn’t here.",
  text: "The link may be old, or the address mistyped. Try one of these instead.",
  /** Figma: Primary → Homepage, Secondary → Projects. */
  primary: { label: "Go to the homepage", href: "/" },
  secondary: { label: "See all projects", href: "/projects" },
} as const;
