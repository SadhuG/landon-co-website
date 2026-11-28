import type { Metadata } from "next";
import { SiteDocument } from "@/components/site/site-document";

export const metadata: Metadata = {
  title: "Landon & Co.",
  description: "Landon & Co. architecture and interiors studio.",
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument>{children}</SiteDocument>;
}
