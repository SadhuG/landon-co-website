import { localSource } from "./local-source";
import type { ContentSource } from "./types";

export type * from "./types";

/** The one place pages read content from. Local files now; Sanity in phase 13. */
export const content: ContentSource = localSource;
