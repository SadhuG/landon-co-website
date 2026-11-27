import { cn } from "@/lib/utils";
import { ArrowLink } from "./arrow-link";

export type LineColumnItem = {
  /** Step number, Geist/Label Stone ("01"). */
  number?: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
};

/**
 * Row of short text columns with an ink-15 line on the left of each (Figma
 * Studio "How we work" 186:12560, Contact "What happens next" 186:12507):
 * desktop three equal columns, text inset 32 each side, each line as tall as
 * its own text; mobile stacked, inset 20. Inside: number, Heading 3 title,
 * Body Stone text and an optional ↗ link, 12 apart.
 */
export function LineColumns({
  items,
  className,
}: {
  items: LineColumnItem[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "flex flex-col lg:grid lg:grid-cols-3 lg:items-start lg:gap-0",
        className,
      )}
    >
      {items.map((item) => (
        <li
          key={item.title}
          className="flex flex-col items-start gap-3 border-l border-ink-15 pl-5 lg:px-8"
        >
          {item.number ? (
            <p className="font-mono text-label text-stone">{item.number}</p>
          ) : null}
          <h3 className="text-m-h3 lg:text-h3">{item.title}</h3>
          <p className="text-body text-stone">{item.text}</p>
          {item.link ? (
            <ArrowLink kind="page" href={item.link.href}>
              {item.link.label}
            </ArrowLink>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
