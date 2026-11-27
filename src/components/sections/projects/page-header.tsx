import { Container } from "@/components/site/container";
import { projectsPage as copy } from "@/copy/projects";
import { groupByType } from "@/lib/projects";

/**
 * Projects page header (Figma 186:12702 / 186:13552): Display title, then the
 * Body Large intro with the group jump links (↓) bottom-right; mobile stacks
 * them 24 apart.
 */
export function ProjectsHeader({
  groups,
}: {
  groups: ReturnType<typeof groupByType>;
}) {
  return (
    <Container className="flex flex-col gap-6 pt-12 pb-16 lg:gap-14 lg:pt-24 lg:pb-12">
      <h1 className="text-m-display lg:text-display">{copy.title}</h1>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
        <p className="text-body-lg lg:w-[620px]">{copy.intro}</p>
        <nav aria-label={copy.title} className="flex gap-8 lg:pb-2">
          {groups.map(({ type }) => (
            <a
              key={type}
              href={`#${type}`}
              className="flex gap-1.5 text-body underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
            >
              {copy.groups[type].title}
              <span aria-hidden="true">{copy.jumpArrow}</span>
            </a>
          ))}
        </nav>
      </div>
    </Container>
  );
}
