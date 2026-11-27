import Image from "next/image";
import { Container } from "@/components/site/container";
import type { GalleryItem, Project } from "@/content";
import { galleryRows } from "@/lib/projects";
import { objectPosition } from "@/lib/site-image";
import { cn } from "@/lib/utils";

function Figure({
  item,
  frame,
  sizes,
  className,
}: {
  item: GalleryItem;
  /** Photo frame aspect classes (mobile, then lg:). */
  frame: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className={cn("relative w-full bg-limewash", frame)}>
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: objectPosition(item.image) }}
        />
      </div>
      {item.caption ? (
        <figcaption className="text-small text-stone">
          {item.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function ClientWords({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col gap-4", className)}>
      <blockquote className="text-m-h3 lg:text-h3">
        <p>“{project.quote}”</p>
      </blockquote>
      <figcaption className="text-small text-stone">
        {project.client}
      </figcaption>
    </figure>
  );
}

/**
 * Gallery (Figma 186:12654 / 186:13505) laid out by `galleryRows`: a full
 * 1280×720 photo, a pair of 628×780, then an 840×560 photo with the client's
 * words bottom-aligned beside it (360 wide). Mobile: one column, 40 apart.
 * Projects with fewer photos drop rows instead of leaving empty slots; when
 * no photo is left for the client's words, they sit alone under the story
 * text column.
 */
export function Gallery({ project }: { project: Project }) {
  const rows = galleryRows(project);
  const hasQuote = Boolean(project.quote);
  if (!hasQuote && rows.every((r) => r.kind === "quote")) return null;

  return (
    <Container
      as="section"
      className="flex flex-col gap-10 pb-section-mobile lg:gap-12 lg:pb-section"
    >
      {rows.map((row, r) => {
        switch (row.kind) {
          case "full":
            return (
              <Figure
                key={r}
                item={row.items[0]}
                frame="aspect-[350/220] lg:aspect-[1280/720]"
                sizes="(min-width: 1024px) 89vw, 90vw"
              />
            );
          case "pair":
            return (
              <div
                key={r}
                className="flex flex-col gap-10 lg:flex-row lg:gap-6"
              >
                {row.items.map((item) => (
                  <Figure
                    key={item.image.src}
                    item={item}
                    frame="aspect-[350/430] lg:aspect-[628/780]"
                    sizes="(min-width: 1024px) 44vw, 90vw"
                    className="lg:flex-1"
                  />
                ))}
              </div>
            );
          case "note":
            return (
              <div
                key={r}
                className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20"
              >
                <Figure
                  item={row.items[0]}
                  frame="aspect-[350/234] lg:aspect-[840/560]"
                  sizes="(min-width: 1024px) 59vw, 90vw"
                  className="lg:flex-1"
                />
                {hasQuote ? (
                  <ClientWords
                    project={project}
                    className="lg:w-[360px] lg:shrink-0"
                  />
                ) : null}
              </div>
            );
          case "quote":
            return hasQuote ? (
              <ClientWords
                key={r}
                project={project}
                className="lg:ml-[480px] lg:w-[360px]"
              />
            ) : null;
        }
      })}
    </Container>
  );
}
