import Image from "next/image";
import { Container } from "@/components/site/container";
import type { GalleryItem, Project } from "@/content";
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
 * Gallery (Figma 186:12654 / 186:13505), the same for every project: photo 1
 * full 1280×720, photos 2–3 a pair of 628×780, then photo 4 at 840×560 with
 * the client's words bottom-aligned beside it (360 wide). Mobile: one column,
 * 40 apart (350×220, 350×430 ×2, 350×234, then the words). Every project has
 * four gallery photos (tested in the content layer); the hero is not one.
 */
export function Gallery({ project }: { project: Project }) {
  const [full, left, right, last] = project.gallery;

  return (
    <Container
      as="section"
      className="flex flex-col gap-10 pb-section-mobile lg:gap-12 lg:pb-section"
    >
      <Figure
        item={full}
        frame="aspect-[350/220] lg:aspect-[1280/720] lg:max-h-[720px]"
        sizes="(min-width: 1024px) 89vw, 90vw"
      />
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-6">
        {[left, right].map((item) => (
          <Figure
            key={item.image.src}
            item={item}
            frame="aspect-[350/430] lg:aspect-[628/780] lg:max-h-[780px]"
            sizes="(min-width: 1024px) 44vw, 90vw"
            className="lg:flex-1"
          />
        ))}
      </div>
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20">
        <Figure
          item={last}
          frame="aspect-[350/234] lg:aspect-[840/560] lg:max-h-[560px]"
          sizes="(min-width: 1024px) 59vw, 90vw"
          className="lg:flex-1"
        />
        {project.quote ? (
          <ClientWords project={project} className="lg:w-[360px] lg:shrink-0" />
        ) : null}
      </div>
    </Container>
  );
}
