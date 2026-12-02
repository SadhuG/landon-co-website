import type { Metadata } from "next";
import { SiteDocument } from "@/components/site/site-document";
import { metaCopy } from "@/copy/meta";
import { brand } from "@/copy/shell";
import { SITE_URL } from "@/lib/site-meta";
import { LiveContent } from "@/sanity/live-content";

/** Site-wide defaults; each page sets its own full set via `pageMetadata`. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: brand.name,
  description: metaCopy.home,
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument after={<LiveContent />}>{children}</SiteDocument>;
}
