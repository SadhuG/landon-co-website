import { ArrowLink } from "@/components/site/arrow-link";
import { Container } from "@/components/site/container";
import { ProjectCard } from "@/components/site/project-card";
import { SectionHeader } from "@/components/site/section-header";
import type { Project, ProjectType } from "@/content";
import { projectDetail as copy, projectsPage } from "@/copy/projects";

/**
 * "More residential" / "More commercial" (Figma 186:12686 / 186:13536): the
 * Projects-page group header with "All projects ↗" in the summary's place,
 * then one row of three narrow cards (mobile stacked, 72 apart).
 */
export function MoreProjects({
  type,
  projects,
}: {
  type: ProjectType;
  projects: Project[];
}) {
  if (projects.length === 0) return null;
  return (
    <Container
      as="section"
      className="flex flex-col gap-12 py-section-mobile lg:gap-title-gap lg:py-section"
    >
      <SectionHeader
        title={copy.more[type]}
        action={
          <ArrowLink kind="page" href={copy.allProjects.href}>
            {copy.allProjects.label}
          </ArrowLink>
        }
      />
      <div className="flex flex-col gap-18 lg:grid lg:grid-cols-3 lg:gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            viewLabel={projectsPage.viewProject}
            sizes={{ desktop: "29vw", mobile: "90vw" }}
            imageClassName="h-[260px] lg:h-[420px]"
          />
        ))}
      </div>
    </Container>
  );
}
