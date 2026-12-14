"use client";

import { Dialog } from "@base-ui/react/dialog";
import { useEffect, useRef, useState } from "react";
import {
  fictionalContact as copy,
  type FictionalContactKind,
} from "@/copy/fictional-email";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button-link";

/** Email, phone and WhatsApp links: everything that would reach a person. */
const CONTACT_LINK =
  'a[href^="mailto:"], a[href^="tel:"], a[href^="https://wa.me/"]';

type Contact = { kind: FictionalContactKind; value: string };

/** What the pop-up names: the address, or the number as shown on the page. */
export function readContact(link: HTMLAnchorElement): Contact {
  const href = link.getAttribute("href") ?? "";
  if (href.startsWith("mailto:")) {
    return {
      kind: "email",
      value: decodeURIComponent(href.slice(7).split("?")[0]),
    };
  }
  const shown = link.textContent?.trim() ?? "";
  if (/\d{6,}/.test(shown.replace(/\D/g, "")))
    return { kind: "phone", value: shown };
  // A label like "WhatsApp": spell the number out, Indian mobiles as
  // +91 98220 77001 to match how the site writes them.
  const digits = href.replace(/\D/g, "");
  const value = /^91\d{10}$/.test(digits)
    ? `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`
    : `+${digits}`;
  return { kind: "phone", value };
}

/**
 * Catches every email, phone and WhatsApp link on the page (footer, contact
 * blocks, Studio, mobile menu, legal pages) and shows a note that the
 * address or number is fictional instead of opening a mail app, dialler or
 * WhatsApp. One listener covers them all, so the links stay plain anchors.
 *
 * Figma "Fictional contact pop-up": Paper panel, 520 wide with 40 padding
 * (mobile: 20 from the screen edges, 24 padding), Ink 40% scrim; Label in
 * Laterite, Heading 3 (Mobile/Heading 3), Body in Stone with the value in
 * Ink, Primary "Got it". Escape and a click outside close it too; focus
 * goes back to the link that opened it.
 */
export function FictionalEmailDialog() {
  const [contact, setContact] = useState<Contact | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      const link = (event.target as Element | null)?.closest?.(CONTACT_LINK);
      if (!(link instanceof HTMLAnchorElement)) return;
      event.preventDefault();
      opener.current = link;
      setContact(readContact(link));
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Keep the last text while the pop-up fades out.
  const [shown, setShown] = useState<Contact | null>(null);
  if (contact && contact !== shown) setShown(contact);
  const text = copy[shown?.kind ?? "email"];

  return (
    <Dialog.Root
      open={contact !== null}
      onOpenChange={(open) => {
        if (!open) setContact(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[60] bg-ink/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          finalFocus={opener}
          className="fixed top-1/2 left-1/2 z-[60] flex w-[calc(100%-40px)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-6 bg-paper p-6 text-ink transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none lg:gap-8 lg:p-10"
        >
          <div className="flex flex-col gap-3">
            <p className="font-mono text-label text-laterite uppercase">
              {copy.label}
            </p>
            <Dialog.Title className="text-m-h3 lg:text-h3">
              {text.title}
            </Dialog.Title>
          </div>
          <Dialog.Description className="text-body text-stone">
            {text.before}{" "}
            <span className="whitespace-nowrap text-ink">{shown?.value}</span>{" "}
            {text.after}
          </Dialog.Description>
          <Dialog.Close
            className={cn(
              buttonStyles.base,
              buttonStyles.primary,
              "cursor-pointer",
            )}
          >
            {copy.close}
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
