import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import { FictionalEmailDialog } from "./fictional-email-dialog";
import { Footer } from "./footer";
import { Nav } from "./nav";
import "../../app/globals.css";

/* Full Geist files from the `geist` package: the Google Fonts "latin" subset
   has no ← → ↗ arrows, which the site uses on every link (Figma sets them in Geist). */
const geistSans = GeistSans;
const geistMono = GeistMono;

/**
 * The public site's <html>: fixed nav, page content, footer. Used by the
 * (site) root layout and by `global-not-found.tsx`, which renders outside
 * any layout.
 */
export function SiteDocument({
  children,
  after,
}: {
  children: ReactNode;
  /** Invisible extras at the end of <body> (live content, preview overlays). */
  after?: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <Nav />
        <main className="flex flex-1 flex-col pt-nav-mobile lg:pt-nav">
          {children}
        </main>
        <Footer />
        <FictionalEmailDialog />
        {after}
      </body>
    </html>
  );
}
