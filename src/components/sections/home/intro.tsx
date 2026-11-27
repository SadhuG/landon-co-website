import { Container } from "@/components/site/container";
import { LinkedSectionTitle } from "@/components/site/linked-title";
import { intro } from "@/copy/home";

/**
 * Intro (Figma "Intro para" v1 · Heading + sub | paragraph): title in the
 * left half, Body Large paragraph in the right half. Mobile stacks them
 * 24 px apart with Body text.
 */
export function Intro() {
  return (
    <Container
      as="section"
      className="flex flex-col gap-6 py-section-home-mobile lg:flex-row lg:gap-0 lg:py-section-home"
    >
      <LinkedSectionTitle title={intro.title} className="lg:w-1/2" />
      <p className="text-body lg:w-1/2 lg:text-body-lg">{intro.body}</p>
    </Container>
  );
}
