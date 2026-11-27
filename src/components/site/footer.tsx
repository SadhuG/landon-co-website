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
 * "Mobile / Footer" 52:5274). Desktop: brand 320 + four 160 px columns,
 * 80 px gaps, 96/64 padding; big name 204 px; legal row 20 px padding.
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
      <div className="mx-auto w-full max-w-page">
        <div className="flex flex-col gap-12 px-page-x-mobile pt-16 pb-12 lg:px-page-x xl:grid xl:grid-cols-[minmax(0,320px)_repeat(4,160px)] xl:gap-20 xl:pt-24 xl:pb-16">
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

        {/* Sized from Figma: 204 px in 1440 (55.8 in 390), 61.9 px left inset.
            Tracking is -4.18% instead of Figma's -4%: browser Geist sets these
            glyphs 4 px wider, and this puts the full stop back on the 80 px margin. */}
        <p
          aria-hidden="true"
          className="pl-[3.8119vw] text-[14.3077vw] leading-none tracking-[-0.0418em] whitespace-nowrap select-none lg:pl-[min(4.2986vw,61.9px)] lg:text-[min(14.1667vw,204px)]"
        >
          {brand.bigName}
        </p>

        <div className="flex items-start justify-between px-page-x-mobile pt-4 pb-6 text-small text-stone lg:px-page-x lg:py-5">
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
    </footer>
  );
}
