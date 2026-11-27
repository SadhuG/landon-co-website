import { ArrowLink } from "@/components/site/arrow-link";
import { Container } from "@/components/site/container";
import { SectionHeader } from "@/components/site/section-header";

/** Placeholder until phase 04 builds the homepage sections. */
export default function Home() {
  return (
    <Container className="flex flex-col gap-title-gap py-section-mobile lg:py-section">
      <SectionHeader
        as="h1"
        title={
          <>
            Homes, offices and cafés
            <br />
            we drew, built
            <br />
            and handed over.
          </>
        }
        summary="Site build in progress. The homepage sections arrive in the next phase."
      />
      <div>
        <ArrowLink kind="page" href="/projects">
          View all projects
        </ArrowLink>
      </div>
    </Container>
  );
}
