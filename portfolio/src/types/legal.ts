import type { Lang } from "@/types";

/** Paragraph (string) or bullet list (string[]). Both accept `[label](href)` links. */
export type LegalBlock = string | string[];

export type LegalSection = { title: string; blocks: LegalBlock[] };

export type LegalContent = { title: string; description: string; sections: LegalSection[] };

export type LegalDoc = Record<Lang, LegalContent>;
