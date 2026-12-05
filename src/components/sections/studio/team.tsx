import Image from "next/image";
import { Container } from "@/components/site/container";
import { SectionHeader } from "@/components/site/section-header";
import type { Person } from "@/content";
import { studioPage } from "@/copy/studio";
import { objectPosition } from "@/lib/site-image";

const copy = studioPage.team;

/**
 * "The team" (Figma 186:12573 / 186:13417): section header, then the people
 * from the content layer, 4 across (302×380 portraits, 24 gutters, rows 56
 * apart); mobile 2 across (169×212, 12 gutters, rows 32 apart). Name in
 * Heading 3 12 below the portrait (mobile 12), role in Small Stone 12 below
 * (mobile 2).
 */
export function Team({ people }: { people: Person[] }) {
  return (
    <Container
      as="section"
      aria-labelledby="team-title"
      className="flex flex-col gap-12 pb-section-mobile lg:gap-title-gap lg:pb-section"
    >
      <SectionHeader
        title={<span id="team-title">{copy.title}</span>}
        summary={copy.summary}
      />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
        {people.map((person) => (
          <li key={person.name} className="flex flex-col gap-3">
            <div className="relative aspect-[169/212] w-full lg:aspect-[302/380] lg:max-h-[380px]">
              <Image
                src={person.portrait.src}
                alt={person.portrait.alt}
                fill
                sizes="(min-width: 1024px) 21vw, 44vw"
                className="object-cover"
                style={{ objectPosition: objectPosition(person.portrait) }}
              />
            </div>
            <div className="flex flex-col gap-0.5 lg:gap-3">
              <h3 className="text-m-h3 lg:text-h3">{person.name}</h3>
              <p className="text-small text-stone">{person.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}
