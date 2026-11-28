import type { ReactNode } from "react";
import { Container } from "./container";

/**
 * Page header with a title and an intro (Figma "Page header" on Services
 * 186:12894 / 186:13744 and Process 186:12750 / 186:13593): Display title,
 * 56 px (mobile 24) to a 620 px Body Large intro; anything passed as
 * children (jump links) sits bottom-right of the intro, below it on mobile.
 * Padding 96 / 96 (mobile 48 / 64).
 */
export function IntroPageHeader({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <Container className="flex flex-col gap-6 pt-12 pb-16 lg:gap-14 lg:pt-24 lg:pb-24">
      <h1 className="text-m-display lg:text-display">{title}</h1>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-20">
        <p className="text-body-lg lg:w-[620px] lg:shrink-0">{intro}</p>
        {children}
      </div>
    </Container>
  );
}
