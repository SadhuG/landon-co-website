import Link from "next/link";
import { content } from "@/content";
import { brand, navLinks, startProject } from "@/copy/shell";
import { ButtonLink } from "./button-link";
import { Logo } from "./logo";
import { MenuOverlay } from "./menu-overlay";

/**
 * Fixed nav on every page (Figma Nav 15:945, Mobile / Nav 52:4949).
 * Desktop 64 px: 80 px sides, links gap 40, Accent (Laterite) "Start a project ↗".
 * Mobile 65 px: logo 24 px tall, 44 px menu button. 1 px ink-15 line below.
 */
export async function Nav() {
  "use cache";
  const contact = await content.getContact();

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-nav-mobile border-b border-ink-15 bg-paper lg:h-nav">
      <div className="mx-auto flex h-full w-full max-w-page items-center justify-between pr-3 pl-page-x-mobile lg:px-page-x">
        <Link
          href="/"
          aria-label={`${brand.name} home`}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-laterite"
        >
          <Logo className="h-6" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-10 text-small">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-small text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href={startProject.href} variant="accent">
            {startProject.label}
            <span aria-hidden="true">↗</span>
          </ButtonLink>
        </nav>

        <MenuOverlay email={contact.email} phone={contact.phone} />
      </div>
    </header>
  );
}
