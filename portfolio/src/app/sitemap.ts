import type { MetadataRoute } from "next";
import { legalHref } from "@/components/legal/LegalLinks";
import { LEGAL_SLUGS, LEGAL_UPDATED } from "@/data/legal";
import { HOME_PATHS, SITE_URL } from "@/lib/lang";
import type { Lang } from "@/types";

/** One entry per language, each listing its translations. */
function bothLanguages(path: (lang: Lang) => string, lastModified?: string): MetadataRoute.Sitemap {
  const languages = { fr: SITE_URL + path("fr"), en: SITE_URL + path("en") };
  return Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...bothLanguages((lang) => HOME_PATHS[lang]),
    ...LEGAL_SLUGS.flatMap((slug) => bothLanguages((lang) => legalHref(slug, lang), LEGAL_UPDATED)),
  ];
}
