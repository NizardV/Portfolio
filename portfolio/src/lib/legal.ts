import type { LegalSection } from "@/types/legal";

/** Splits a legal page's text into sections of paragraphs and bullet lists. */
export function parseLegal(body: string): LegalSection[] {
  return body.trim().split(/^## /m).filter(Boolean).map((section) => {
    const [title, ...blocks] = section.trim().split(/\n{2,}/);
    return {
      title,
      blocks: blocks.map((block) => (block.startsWith("- ") ? block.slice(2).split("\n- ") : block)),
    };
  });
}
