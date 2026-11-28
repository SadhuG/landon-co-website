import Link from "next/link";
import { Container } from "@/components/site/container";
import { legalCopy as copy, type LegalPage, type LegalRun } from "@/copy/legal";
import { cn } from "@/lib/utils";
import { LegalContents, LegalContentsMobile } from "./legal-contents";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite";

/**
 * Privacy / Terms tabs (Figma "Tabs"): Body, 32 apart, 8 px under the text;
 * the current page Ink with a 2 px Ink line, the other Stone.
 */
function LegalTabs({ current }: { current: LegalPage["href"] }) {
  return (
    <nav aria-label={copy.tabsLabel}>
      <ul className="flex items-start gap-8">
        {copy.tabs.map((tab) => {
          const on = tab.href === current;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "block pb-2 text-body transition-colors",
                  on
                    ? "border-b-2 border-ink text-ink"
                    : "text-stone hover:text-ink",
                  focus,
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Run({ run, email }: { run: LegalRun; email: string }) {
  if (typeof run === "string") return run;
  return (
    <a
      href={`mailto:${email}`}
      className={cn("underline decoration-1 underline-offset-[3px]", focus)}
    >
      {email}
    </a>
  );
}

/**
 * Terms of use and Privacy policy (Figma Legal · Terms 186:12289 / 186:13145,
 * Legal · Privacy 186:12342 / 186:13201).
 *
 * Header: tabs, Display title, date; desktop 96 above / 64 below, 40 apart;
 * mobile 32 / 48, 24 apart with the date 12 under the title.
 * Body: desktop sticky 280 px contents, 120 gap, 720 px text (sections 48
 * apart, Heading 3 + 16 + Body), 160 below; mobile contents list, 48, then the
 * text (sections 40 apart, Mobile/Heading 3 + 12 + Body), 64 below.
 */
export function LegalDocument({
  page,
  email,
}: {
  page: LegalPage;
  /** Studio email (contact details), linked in the Contact section. */
  email: string;
}) {
  return (
    <>
      <Container className="flex flex-col gap-6 pt-8 pb-12 lg:gap-10 lg:pt-24 lg:pb-16">
        <LegalTabs current={page.href} />
        <div className="flex flex-col gap-3 lg:gap-10">
          <h1 className="text-m-display lg:text-display">{page.title}</h1>
          <p className="text-small text-stone">{page.updated}</p>
        </div>
      </Container>
      <Container className="flex flex-col gap-12 pb-section-mobile lg:flex-row lg:items-start lg:gap-[120px] lg:pb-40">
        <div className="lg:hidden">
          <LegalContentsMobile sections={page.sections} />
        </div>
        <div className="hidden self-stretch lg:block lg:w-[280px] lg:shrink-0">
          <LegalContents sections={page.sections} />
        </div>
        <div className="flex flex-col gap-10 lg:max-w-[720px] lg:flex-1 lg:gap-12">
          {page.sections.map((s) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="flex scroll-mt-[calc(var(--spacing-nav-mobile)+24px)] flex-col gap-3 lg:scroll-mt-[calc(var(--spacing-nav)+48px)] lg:gap-4"
            >
              <h2 id={`${s.id}-title`} className="text-m-h3 lg:text-h3">
                {s.heading}
              </h2>
              <p className="text-body">
                {s.body.map((run, i) => (
                  <Run key={i} run={run} email={email} />
                ))}
              </p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
