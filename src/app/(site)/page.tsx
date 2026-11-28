import type { Metadata } from "next";
import { FeaturedGrid } from "@/components/sections/home/featured-grid";
import { HeroSlides } from "@/components/sections/home/hero-slides";
import { Intro } from "@/components/sections/home/intro";
import { ProcessSteps } from "@/components/sections/home/process-steps";
import { RecentWork } from "@/components/sections/home/recent-work";
import { Services } from "@/components/sections/home/services";
import { ContactCta } from "@/components/site/contact-cta";
import { content } from "@/content";
import { metaCopy } from "@/copy/meta";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  description: metaCopy.home,
  path: "/",
});

/** Homepage (Figma Homepage · Desktop · Design 175:7425, Mobile 186:13950). */
export default async function Home() {
  "use cache";
  const [home, contact] = await Promise.all([
    content.getHomepage(),
    content.getContact(),
  ]);

  const slides = home.featured.map((p) => ({
    name: p.name,
    href: `/projects/${p.slug}`,
    image: p.mainImage,
  }));

  return (
    <>
      <HeroSlides slides={slides} />
      <Intro />
      <FeaturedGrid projects={home.featured} />
      <Services />
      <ProcessSteps />
      <RecentWork projects={home.recentWork} />
      <ContactCta contact={contact} />
    </>
  );
}
