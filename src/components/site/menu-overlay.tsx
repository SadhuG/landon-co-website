"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { brand, menuLinks, startProject } from "@/copy/shell";
import { mailHref, telHref } from "@/lib/contact-links";
import { ButtonLink } from "./button-link";
import { Logo } from "./logo";

const iconButton =
  "flex size-11 cursor-pointer items-center justify-center text-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-laterite";

/**
 * Mobile menu (Figma "Mobile / Menu" 163:5353): full-screen Paper overlay,
 * 64 px top bar, Mobile/Heading 1 rows with ink-15 lines, Start a project
 * and contact lines at the bottom. Built on the shadcn Sheet (Base UI
 * dialog), which traps focus and closes on Escape.
 */
export function MenuOverlay({
  email,
  phone,
}: {
  email: string;
  phone: string;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className={`${iconButton} transition-[background-color] duration-300 ease-out group-data-over-photo/nav:bg-paper/50 group-data-over-photo/nav:backdrop-blur-[20px] motion-reduce:transition-none lg:hidden`}
        aria-label="Open menu"
      >
        <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
          <path
            d="M11 18H33M11 25H33"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="h-dvh gap-0 overflow-y-auto border-0 bg-paper text-ink shadow-none data-[side=top]:h-dvh lg:hidden"
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <div className="flex h-16 shrink-0 items-center justify-between pr-3 pl-page-x-mobile">
          <Link href="/" aria-label={`${brand.name} home`} onClick={close}>
            <Logo className="h-6" />
          </Link>
          <SheetClose className={iconButton} aria-label="Close menu">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M0.75 0.75L15.25 15.25M15.25 0.75L0.75 15.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </SheetClose>
        </div>

        <nav aria-label="Menu" className="px-page-x-mobile pt-6">
          <ul>
            {menuLinks.map((link) => (
              <li key={link.href} className="border-b border-ink-15">
                <Link
                  href={link.href}
                  onClick={close}
                  className="block py-4 text-m-h1"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-3 px-page-x-mobile pt-12 pb-8">
          <ButtonLink
            href={startProject.href}
            variant="secondary"
            className="w-full"
            onClick={close}
          >
            {startProject.label}
          </ButtonLink>
          <p className="flex flex-col text-small text-stone">
            <a href={mailHref(email)}>{email}</a>
            <a href={telHref(phone)}>{phone}</a>
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
