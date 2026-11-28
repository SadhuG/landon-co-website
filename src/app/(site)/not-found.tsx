import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/sections/not-found/not-found-message";
import { brand } from "@/copy/shell";
import { notFoundCopy } from "@/copy/not-found";

export const metadata: Metadata = {
  title: `${notFoundCopy.metaTitle} · ${brand.name}`,
};

/** 404 inside the site layout: pages that call notFound(). */
export default function NotFound() {
  return <NotFoundMessage />;
}
