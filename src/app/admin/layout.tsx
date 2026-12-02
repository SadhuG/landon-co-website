import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import { colors } from "@/brand/tokens";

/* Sanity's newer controls draw focus rings from these variables, which the
   theme doesn't reach (blue by default). Laterite, like the rest of the
   dashboard's focus rings. */
const focusStyles = `
:root:root { --focus-outline: 2px solid ${colors.laterite}; }
[class*="sui-Link"]:focus-visible { outline-color: ${colors.laterite}; }
`;

/**
 * Root layout for the dashboard. It shares nothing with the public site
 * (no nav, footer or site styles); the Studio styles itself, and reads
 * Geist through the font variables set here (src/sanity/branding/theme.ts).
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <style>{focusStyles}</style>
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
