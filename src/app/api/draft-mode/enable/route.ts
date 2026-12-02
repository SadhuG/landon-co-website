/**
 * Turns on draft mode for the dashboard's Preview (Presentation tool). The
 * dashboard sends a one-time secret, checked against Sanity with the viewer
 * token, so nobody else can switch the public site to drafts.
 */
import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/lib/client";
import { readToken } from "@/sanity/lib/token";

export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: readToken }),
});
