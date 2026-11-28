import type { Metadata } from "next";
import { ProjectGroups } from "@/components/sections/projects/project-groups";
import { ProjectsHeader } from "@/components/sections/projects/page-header";
import { ContactCta } from "@/components/site/contact-cta";
import { content } from "@/content";
import { projectsPage } from "@/copy/projects";
import { groupByType } from "@/lib/projects";
import { pageMetadata } from "@/lib/site-meta";

export const metadata: Metadata = pageMetadata({
  title: projectsPage.title,
  description: projectsPage.intro,
  path: "/projects",
});

/** Projects (Figma Projects · Desktop · Design 186:12701, Mobile 186:13551). */
export default async function ProjectsPage() {
  "use cache";
  const [projects, contact] = await Promise.all([
    content.getProjects(),
    content.getContact(),
  ]);
  const groups = groupByType(projects);

  return (
    <>
      <ProjectsHeader groups={groups} />
      <ProjectGroups groups={groups} />
      <ContactCta contact={contact} variant="page" />
    </>
  );
}
