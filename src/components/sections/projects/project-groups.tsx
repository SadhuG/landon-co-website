import { Container } from "@/components/site/container";
import { ProjectCard } from "@/components/site/project-card";
import { SectionHeader } from "@/components/site/section-header";
import { projectsPage as copy } from "@/copy/projects";
import { cardSpans, groupByType } from "@/lib/projects";
import { cn } from "@/lib/utils";

const SPAN = { 1: "", 2: "lg:col-span-2", 3: "lg:col-span-3" } as const;
const SIZES = { 1: "29vw", 2: "59vw", 3: "89vw" } as const;

/**
 * Projects grouped by type (Figma "Groups by type" 186:12713): section
 * header, then a 3-column grid whose first card is wide (`cardSpans`),
 * 24 px gutters, rows 64 apart, 420 px photos. Mobile: one column, 260 px
 * photos, cards 72 apart. Each group is a jump-link target.
 */
export function ProjectGroups({
  groups,
}: {
  groups: ReturnType<typeof groupByType>;
}) {
  return (
    <div className="flex flex-col lg:gap-section lg:pt-12 lg:pb-section">
      {groups.map(({ type, projects }, g) => {
        const spans = cardSpans(projects.length);
        return (
          <Container
            as="section"
            key={type}
            id={type}
            aria-labelledby={`${type}-title`}
            className="flex scroll-mt-nav-mobile flex-col gap-12 py-section-mobile lg:scroll-mt-nav lg:gap-title-gap lg:py-0"
          >
            <SectionHeader
              title={
                <span id={`${type}-title`}>{copy.groups[type].title}</span>
              }
              summary={copy.groups[type].summary}
            />
            <div className="flex flex-col gap-18 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-16">
              {projects.map((project, i) => {
                const span = spans[i] as 1 | 2 | 3;
                return (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    viewLabel={copy.viewProject}
                    sizes={{ desktop: SIZES[span], mobile: "90vw" }}
                    className={cn(SPAN[span])}
                    imageClassName="h-[260px] lg:h-[420px]"
                    preload={g === 0 && i === 0}
                  />
                );
              })}
            </div>
          </Container>
        );
      })}
    </div>
  );
}
