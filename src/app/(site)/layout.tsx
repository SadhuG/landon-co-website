import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import "../globals.css";

/* Full Geist files from the `geist` package: the Google Fonts "latin" subset
   has no ← → ↗ arrows, which the site uses on every link (Figma sets them in Geist). */
const geistSans = GeistSans;
const geistMono = GeistMono;

export const metadata: Metadata = {
  title: "Landon & Co.",
  description: "Landon & Co. architecture and interiors studio.",
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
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
      </body>
    </html>
  );
}
