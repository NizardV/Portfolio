import type { LegalDoc } from "@/types/legal";
import { notice } from "./notice";
import { privacy } from "./privacy";
import { terms } from "./terms";

/** Legal pages by URL slug (/legal/<slug>), in footer order. */
export const LEGAL_DOCS = {
  "mentions-legales": notice,
  confidentialite: privacy,
  cgu: terms,
} satisfies Record<string, LegalDoc>;

export type LegalSlug = keyof typeof LEGAL_DOCS;

export const LEGAL_SLUGS = Object.keys(LEGAL_DOCS) as LegalSlug[];

/** To change whenever the content of a legal page changes. */
export const LEGAL_UPDATED = "2027-01-02";

export const isLegalSlug = (slug: string): slug is LegalSlug => Object.hasOwn(LEGAL_DOCS, slug);
