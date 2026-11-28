import { servicesPage as copy, type Service } from "@/copy/services";

/**
 * "Architecture ↓ Interior ↓ …" under the Services intro (Figma Jump links
 * 186:12898 / 186:13747): Small, two spaces before ↓, 32 apart (mobile 20,
 * wrapping with 12 between lines). Prototype: SCROLL_TO the service.
 */
export function ServiceJumpLinks({ services }: { services: Service[] }) {
  return (
    <nav aria-label={copy.title}>
      <ul className="flex flex-wrap gap-x-5 gap-y-3 text-small lg:justify-end lg:gap-x-8">
        {services.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="whitespace-pre underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
            >
              {s.title}
              <span aria-hidden="true">{`  ${copy.jumpArrow}`}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
