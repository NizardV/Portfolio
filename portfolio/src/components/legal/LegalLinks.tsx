import Link from "next/link";
import { LEGAL_DOCS, LEGAL_SLUGS, type LegalSlug } from "@/data/legal";
import type { Lang } from "@/types";

/** Legal pages have no client state: the language travels in the URL. */
export const legalHref = (slug: LegalSlug, lang: Lang) => `/legal/${slug}${lang === "en" ? "?lang=en" : ""}`;

/** Row of links to every legal page (site footer and legal pages). */
export default function LegalLinks({ lang, current }: { lang: Lang; current?: LegalSlug }) {
  return (
    <nav aria-label={lang === "fr" ? "Informations légales" : "Legal information"} className="flex flex-wrap items-center justify-center gap-x-5 text-xs text-white/60">
      {LEGAL_SLUGS.map((slug) => (
        <Link key={slug} href={legalHref(slug, lang)} aria-current={slug === current ? "page" : undefined} className="py-2 hover:text-white hover:underline aria-[current=page]:text-white">
          {LEGAL_DOCS[slug][lang].title}
        </Link>
      ))}
    </nav>
  );
}
