import { Container } from "@/components/site/container";
import type { Project } from "@/content";
import { projectDetail as copy } from "@/copy/projects";

function Row({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h2 className="text-m-h2 lg:w-[400px] lg:shrink-0 lg:text-h2">{title}</h2>
      <p className="text-body-lg lg:flex-1">{text}</p>
    </>
  );
}

/**
 * The brief / What we did (Figma "Story" 186:12647): Heading 2 left (400),
 * Body Large right (800), an ink-15 line between the two; mobile stacks the
 * heading over its text.
 */
export function Story({ project }: { project: Project }) {
  return (
    <Container
      as="section"
      className="flex flex-col gap-6 py-section-mobile lg:gap-8 lg:py-section"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:gap-20">
        <Row title={copy.brief} text={project.brief} />
      </div>
      <div className="flex flex-col gap-4 border-t border-ink-15 pt-6 lg:flex-row lg:gap-20 lg:pt-8">
        <Row title={copy.whatWeDid} text={project.whatWeDid} />
      </div>
    </Container>
  );
}
