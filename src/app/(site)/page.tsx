import { ContactCta } from "@/components/sections/home/contact-cta";
import { FeaturedGrid } from "@/components/sections/home/featured-grid";
import { HeroSlides } from "@/components/sections/home/hero-slides";
import { Intro } from "@/components/sections/home/intro";
import { ProcessSteps } from "@/components/sections/home/process-steps";
import { RecentWork } from "@/components/sections/home/recent-work";
import { Services } from "@/components/sections/home/services";
import { content } from "@/content";
import { SITE_IMAGES } from "@/content/site-images";
import { process } from "@/copy/home";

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
  const steps = process.steps.map((s) => ({
    ...s,
    photo:
      s.image.set === "studio"
        ? SITE_IMAGES.deliverables.studio[s.image.key]
        : SITE_IMAGES.deliverables.site[s.image.key],
  }));

  return (
    <>
      <HeroSlides slides={slides} />
      <Intro />
      <FeaturedGrid projects={home.featured} />
      <Services />
      <ProcessSteps steps={steps} />
      <RecentWork projects={home.recentWork} />
      <ContactCta contact={contact} />
    </>
  );
}
