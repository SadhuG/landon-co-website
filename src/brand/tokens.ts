/**
 * L&Co brand colours, read from the Figma file "L&Co v4"
 * (variable collection "L&Co · Colour", mode "Brand").
 * Keep in sync with the @theme block in src/app/globals.css.
 */
export const colors = {
  ink: "#111111", // brand/ink
  paper: "#ffffff", // brand/paper
  limewash: "#f3f0ea", // support/limewash
  stone: "#6b675f", // support/stone
  laterite: "#9a4f2e", // accent/laterite
  ink15: "#11111126", // brand/ink-15 (Ink at 15%)
} as const;

export type BrandColor = keyof typeof colors;
