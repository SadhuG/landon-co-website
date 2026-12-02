import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";

/**
 * Root layout for the dashboard. It shares nothing with the public site
 * (no nav, footer or site styles); the Studio styles itself, and reads
 * Geist through the font variables set here (src/sanity/branding/theme.ts).
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
