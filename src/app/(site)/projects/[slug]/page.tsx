import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailHeader } from "@/components/sections/project-detail/detail-header";
import { Drawings } from "@/components/sections/project-detail/drawings";
import { Gallery } from "@/components/sections/project-detail/gallery";
import { MoreProjects } from "@/components/sections/project-detail/more-projects";
import { Story } from "@/components/sections/project-detail/story";
import { ContactCta } from "@/components/site/contact-cta";
import { content } from "@/content";
import { moreProjects } from "@/lib/projects";
import { pageMetadata, projectOgImage } from "@/lib/site-meta";

/**
 * Allowed to wait for its content instead of showing a generic shell first.
 * Every live project is prerendered, so visitors never wait; this only
 * matters when Next rebuilds a project page after a publish (the Sanity
 * webhook drops saved pages at once). Without it, Next first tries to build
 * a shell that doesn't know which project it is, which fails.
 */
export const instant = false;

/** Every live project is prerendered; anything else is a 404. */
export async function generateStaticParams() {
  const projects = await content.getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

async function getPageData(slug: string) {
  "use cache";
  const project = await content.getProject(slug);
  if (!project) return null;
  const [projects, home, contact] = await Promise.all([
    content.getProjects(),
    content.getHomepage(),
    content.getContact(),
  ]);
  const onHomepage = home.featured.map((p) => p.slug);
  return {
    project,
    more: moreProjects(projects, project, onHomepage),
    contact,
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPageData(slug);
  if (!data) return {};
  const { project } = data;
  return pageMetadata({
    title: project.name,
    description: project.oneLiner,
    path: `/projects/${project.slug}`,
    image: projectOgImage(project.slug, project.mainImage),
    imageAlt: project.mainImage.alt,
  });
}

/** Project detail (Figma Project detail · Desktop · Design 186:12625, Mobile 186:13477). */
export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const data = await getPageData(slug);
  if (!data) notFound();
  const { project, more, contact } = data;

  return (
    <>
      <DetailHeader project={project} />
      <Story project={project} />
      <Gallery project={project} />
      {project.drawings.length > 0 ? (
        <Drawings drawings={project.drawings} />
      ) : null}
      <MoreProjects type={project.type} projects={more} />
      <ContactCta contact={contact} />
    </>
  );
}
