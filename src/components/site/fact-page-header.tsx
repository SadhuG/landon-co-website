import type { FactRow } from "@/lib/studio-contact";
import { Container } from "./container";
import { FactList } from "./facts";

/**
 * Page header of Studio and Contact (Figma "Page header" 186:12537 /
 * 186:12471, mobile 186:13383 / 186:13319): Display title; then the Body
 * Large intro (720) and the facts table (480), 80 apart. Padding 96/96 with
 * a 56 gap; mobile 48/64, everything stacked 32 apart.
 */
export function FactPageHeader({
  title,
  intro,
  facts,
}: {
  title: string;
  intro: string;
  facts: FactRow[];
}) {
  return (
    <Container className="flex flex-col gap-8 pt-12 pb-16 lg:gap-14 lg:py-24">
      <h1 className="text-m-display lg:text-display">{title}</h1>
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
        <p className="min-w-0 text-body-lg lg:w-[720px]">{intro}</p>
        <FactList rows={facts} className="min-w-0 lg:ml-auto lg:w-[480px]" />
      </div>
    </Container>
  );
}
