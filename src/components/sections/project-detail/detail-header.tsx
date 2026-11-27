import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/site/arrow-link";
import { Container } from "@/components/site/container";
import type { Project } from "@/content";
import { projectDetail as copy } from "@/copy/projects";
import { projectCodeLine } from "@/lib/project-code";
import { serviceLinks } from "@/lib/projects";
import { objectPosition } from "@/lib/site-image";

function Fact({
  label,
  children,
  center,
}: {
  label: string;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={
        "flex gap-4 border-t border-ink-15 py-3 lg:gap-6 " +
        (center ? "items-center" : "items-start")
      }
    >
      <dt className="w-28 shrink-0 text-small text-stone lg:w-30">{label}</dt>
      <dd className="min-w-0 flex-1 text-small">{children}</dd>
    </div>
  );
}

/**
 * Project detail header (Figma "Page header" 186:12626 / 186:13478): back
 * link, then code line, Display name and one-liner on the left (800) and the
 * facts table on the right (400), bottom-aligned; mobile stacks them. Each
 * service links to its section on the Services page (Figma: Turn-key ↗).
 * The full-bleed hero photo follows (1440×760, mobile 390×300).
 */
export function DetailHeader({ project }: { project: Project }) {
  const services = serviceLinks(project.services);
  return (
    <>
      <Container className="flex flex-col gap-8 pt-6 pb-12 lg:gap-12 lg:pt-12 lg:pb-20">
        <div className="flex">
          <Link
            href={copy.back.href}
            className="text-small whitespace-pre underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
          >
            <span aria-hidden="true">{copy.back.arrow} </span> {copy.back.label}
          </Link>
        </div>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:gap-20">
          <div className="flex min-w-0 flex-col gap-4 lg:w-[800px] lg:gap-5">
            <p className="font-mono text-label text-laterite">
              {projectCodeLine(project)}
            </p>
            <h1 className="text-m-display lg:text-display">{project.name}</h1>
            <p className="text-body-lg">{project.oneLiner}</p>
          </div>
          <dl className="w-full lg:ml-auto lg:w-[400px] lg:shrink-0">
            <Fact label={copy.facts.location}>{project.location}</Fact>
            <Fact label={copy.facts.year}>{project.year}</Fact>
            <Fact label={copy.facts.size}>{project.size}</Fact>
            <Fact label={copy.facts.services} center>
              <span className="flex flex-wrap gap-x-4">
                {services.map((s) => (
                  <ArrowLink key={s.label} kind="page" href={s.href}>
                    {s.label}
                  </ArrowLink>
                ))}
              </span>
            </Fact>
          </dl>
        </div>
      </Container>
      <div className="relative h-[300px] w-full lg:h-[760px]">
        <Image
          src={project.mainImage.src}
          alt={project.mainImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: objectPosition(project.mainImage) }}
        />
      </div>
    </>
  );
}
