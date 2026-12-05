import Link from "next/link";
import { Fragment } from "react";
import type { LinkedTitle, TitlePart } from "@/copy/home";
import { cn } from "@/lib/utils";

/** Renders title text with Figma's per-breakpoint line breaks. */
export function TitleText({ parts }: { parts: TitlePart[] }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return <Fragment key={i}>{part}</Fragment>;
    if (part.br === "all") return <br key={i} />;
    // A break on one breakpoint is a space on the other.
    return (
      <Fragment key={i}>
        {" "}
        <br className={part.br === "lg" ? "max-lg:hidden" : "lg:hidden"} />
      </Fragment>
    );
  });
}

/** Splits the link's last word off, to keep it on one line with the arrow. */
function splitLastWord(parts: TitlePart[]) {
  const last = parts.at(-1);
  if (typeof last !== "string") return { head: parts, lastWord: "" };
  const i = last.lastIndexOf(" ") + 1;
  return {
    head: [...parts.slice(0, -1), last.slice(0, i)],
    lastWord: last.slice(i),
  };
}

/**
 * Homepage section title (Geist/Heading 1, Mobile/Heading 1) whose link
 * phrase is underlined (2 px at 8 px offset; mobile 1.5 at 5) and followed by
 * a small raised ↗, 2 px (mobile 1 px) below the top of its line.
 */
export function LinkedSectionTitle({
  title,
  as: Heading = "h2",
  className,
}: {
  title: LinkedTitle;
  as?: "h1" | "h2";
  className?: string;
}) {
  const { head: linkHead, lastWord } = splitLastWord(title.link);
  return (
    <Heading className={cn("text-m-h1 font-normal lg:text-h1", className)}>
      {title.before ? <TitleText parts={title.before} /> : null}
      <Link
        href={title.href}
        className="underline decoration-[1.5px] underline-offset-[5px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-laterite lg:decoration-2 lg:underline-offset-8"
      >
        <TitleText parts={linkHead} />
        {/* The last word and the arrow never split across lines, so the
            arrow can't end up alone on a line on narrow phones. */}
        <span className="whitespace-nowrap">
          {lastWord}
          {/* inline-block, so the link's underline doesn't run under the arrow */}
          <span
            aria-hidden="true"
            className="relative top-px ml-1 inline-block align-top text-arrow-m-h1 lg:top-[2px] lg:text-arrow-h1"
          >
            ↗
          </span>
        </span>
      </Link>
      <TitleText parts={title.after} />
    </Heading>
  );
}
