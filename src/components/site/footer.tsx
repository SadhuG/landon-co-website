import Link from "next/link";
import { content } from "@/content";
import {
  brand,
  footerColumns,
  footerContact,
  legalLinks,
  type ShellLink,
} from "@/copy/shell";
import { mailHref, telHref, whatsappHref } from "@/lib/contact-links";
import { Logo } from "./logo";
import { SmartLink } from "./smart-link";

const linkStyle =
  "text-small text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite";

function FooterColumn({ title, links }: { title: string; links: ShellLink[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="text-small text-stone">{title}</h2>
      <ul className="flex flex-col gap-2.5 text-small">
        {links.map((link) => (
          <li key={link.label}>
            <SmartLink href={link.href} className={linkStyle}>
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Footer (Figma "Footer / Version=v2 · Big name over image" 15:1680 and
 * "Mobile / Footer" 52:5274). Desktop: brand fills the row, then four 160 px
 * columns, 80 px gaps, 96/64 padding; legal row 20 px padding. From lg up the
 * columns and the legal row span the same 2.5% side margins as the big name
 * (36 px at 1440), in cqw of the footer like the name. The whole footer
 * content stops at 1920 (--container-page) and centres on wider screens.
 * Contact links come from content.getContact().
 */
export async function Footer() {
  "use cache";
  const contact = await content.getContact();

  const contactLinks: ShellLink[] = [
    { label: footerContact.call, href: telHref(contact.phone) },
    { label: footerContact.whatsapp, href: whatsappHref(contact.whatsapp) },
    { label: footerContact.mail, href: mailHref(contact.email) },
    { label: footerContact.instagram, href: footerContact.instagramHref },
  ];

  return (
    <footer className="bg-paper text-ink">
      {/* Everything, the big name included, stops at 1920 and centres on
          wider screens; the cqw sizes below are % of this column. */}
      <div className="@container mx-auto max-w-page">
        <div className="w-full">
          <div className="flex flex-col gap-12 px-page-x-mobile pt-16 pb-12 lg:px-[2.5cqw] xl:grid xl:grid-cols-[minmax(0,1fr)_repeat(4,160px)] xl:gap-20 xl:pt-24 xl:pb-16">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                aria-label={`${brand.name} home`}
                className="self-start"
              >
                <Logo className="h-8" />
              </Link>
              <p className="text-small text-stone">{brand.tagline}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 xl:contents">
              {footerColumns.map((column) => (
                <FooterColumn key={column.title} {...column} />
              ))}
              <FooterColumn title={footerContact.title} links={contactLinks} />
            </div>
          </div>
        </div>

        {/* Figma Footer v2 (2026-12-03): the letters' ink spans the footer with
          2.5% margins (36 px at 1440). Sized in cqw (% of the footer, which
          excludes the scrollbar, unlike vw) and tuned in the browser, where
          Geist sets these glyphs ~0.4% wider than Figma. The margin subtracts
          the L's left side bearing so the ink, not the text box, starts on
          the 2.5% line. */}
        <div aria-hidden="true" className="@container overflow-hidden">
          <p className="ml-[calc(2.5cqw-0.087em)] text-[15.093cqw] leading-none tracking-[-0.04em] whitespace-nowrap select-none">
            {brand.bigName}
          </p>
        </div>

        <div className="w-full">
          <div className="flex items-start justify-between px-page-x-mobile pt-4 pb-6 text-small text-stone lg:px-[2.5cqw] lg:py-5">
            <p>{brand.copyright}</p>
            <ul className="flex gap-6 text-small">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-laterite"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
