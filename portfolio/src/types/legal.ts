import type { Lang } from "@/types";

/** Paragraph (string) or bullet list (string[]). Both accept `[label](href)` links. */
export type LegalBlock = string | string[];

export type LegalSection = { title: string; blocks: LegalBlock[] };

/** `body` is plain text: `## ` section titles, `- ` bullets, blank lines between blocks (see lib/legal.ts). */
export type LegalContent = { title: string; description: string; body: string };

export type LegalDoc = Record<Lang, LegalContent>;
