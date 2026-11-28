import { Container } from "@/components/site/container";
import { compare, type Service, type ServiceId } from "@/copy/services";

function Dot() {
  return (
    <span aria-hidden="true" className="block size-2.5 rounded-full bg-ink" />
  );
}

function Cell({ included }: { included: boolean }) {
  return included ? (
    <>
      <Dot />
      <span className="sr-only">{compare.included}</span>
    </>
  ) : (
    <>
      <span aria-hidden="true" className="text-stone">
        {compare.dash}
      </span>
      <span className="sr-only">{compare.notIncluded}</span>
    </>
  );
}

/**
 * "Which one fits?" (Figma Compare 186:13022 / 186:13879), on a Limewash band.
 * Desktop: Heading 2
 * (680) + 80 + Stone Body summary (520), 64 to a table: 400 px row labels and
 * four 220 px service columns, service names (Heading 3) link to their
 * section; rows 20 px padding with an Ink 15% line on top, Ink dot = included,
 * Stone dash = not. Mobile: section header, then one block per service
 * listing only what it includes.
 */
export function Compare({ services }: { services: Service[] }) {
  const includes = (row: (typeof compare.rows)[number], id: ServiceId) =>
    (row.includes as readonly ServiceId[]).includes(id);

  return (
    <section aria-labelledby="compare-title" className="bg-limewash">
      <Container className="flex flex-col gap-12 py-section-mobile lg:gap-title-gap lg:py-section">
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-20">
          <h2 id="compare-title" className="text-m-h1 lg:w-[680px] lg:text-h2">
            {compare.title}
          </h2>
          <p className="text-body-lg text-stone lg:w-[520px] lg:text-body">
            {compare.summary}
          </p>
        </div>

        {/* The table needs Figma's 1280 px row (400 + 4 × 220, kept as shares so
            it fits 1120 at 1280); narrower desktops use the per-service list. */}
        <table className="hidden w-full table-fixed border-separate border-spacing-0 xl:table">
          <colgroup>
            <col className="w-[31.25%]" />
            {services.map((s) => (
              <col key={s.id} className="w-[17.1875%]" />
            ))}
          </colgroup>
          <thead>
            <tr>
              <td className="pb-4" />
              {services.map((s) => (
                <th
                  key={s.id}
                  scope="col"
                  className="pb-4 text-left align-top text-h3"
                >
                  <a
                    href={`#${s.id}`}
                    className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
                  >
                    {s.title}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compare.rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="border-t border-ink-15 py-5 text-left align-top text-body font-normal"
                >
                  {row.label}
                </th>
                {services.map((s) => (
                  <td
                    key={s.id}
                    className="border-t border-ink-15 py-5 align-middle text-body"
                  >
                    <Cell included={includes(row, s.id)} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <ul className="xl:hidden">
          {services.map((s) => (
            <li key={s.id} className="border-t border-ink-15 pt-5 pb-6">
              <h3 className="text-m-h3">{s.title}</h3>
              <ul className="mt-3 flex flex-col gap-1.5">
                {compare.rows
                  .filter((row) => includes(row, s.id))
                  .map((row) => (
                    <li key={row.label} className="flex items-center gap-3">
                      <Dot />
                      <span className="text-body">{row.label}</span>
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
