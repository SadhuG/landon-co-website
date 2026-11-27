import { Container } from "@/components/site/container";
import { LinkedSectionTitle } from "@/components/site/linked-title";
import { ProjectCard } from "@/components/site/project-card";
import type { Project } from "@/content";
import { featured } from "@/copy/home";
import { cn } from "@/lib/utils";

/**
 * Featured projects (Figma Projects v2 · 2×3 grid): two rows of a wide
 * (737) and a narrow (519) card, 24 px apart, the wide one swapping sides;
 * photos 420 tall. Mobile: one column, 260 px photos, 72 px apart.
 */
export function FeaturedGrid({ projects }: { projects: Project[] }) {
  const rows = [projects.slice(0, 2), projects.slice(2, 4)].filter(
    (r) => r.length,
  );
  return (
    <Container
      as="section"
      className="flex flex-col gap-title-gap-home-mobile py-section-home-mobile lg:gap-title-gap-home lg:py-section-home"
    >
      <LinkedSectionTitle title={featured.title} />
      <div className="flex flex-col gap-18 lg:gap-12">
        {rows.map((row, r) => (
          <div
            key={r}
            className={cn(
              "flex flex-col gap-18 lg:grid lg:gap-6",
              r % 2 === 0
                ? "lg:grid-cols-[737fr_519fr]"
                : "lg:grid-cols-[519fr_737fr]",
            )}
          >
            {row.map((project, i) => {
              const wide = (r + i) % 2 === 0;
              return (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  viewLabel={featured.viewProject}
                  crop={featured.crops[project.slug]}
                  sizes={{
                    desktop: wide ? "52vw" : "37vw",
                    mobile: "90vw",
                  }}
                  imageClassName="h-[260px] lg:h-[420px]"
                />
              );
            })}
          </div>
        ))}
      </div>
    </Container>
  );
}
