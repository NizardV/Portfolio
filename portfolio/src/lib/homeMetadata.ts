import type { Metadata } from "next";
import { HOME_PATHS } from "@/lib/lang";
import type { Lang } from "@/types";

const DESCRIPTIONS: Record<Lang, string> = {
  fr: "Nizard Verdenal, Concepteur Développeur en alternance à la CPAM de Côte-d'Or et étudiant en Mastère EADL au DIIAGE (Dijon).",
  en: "Nizard Verdenal, Software Designer & Developer in a work-study program at CPAM de Côte-d'Or and EADL Master's student at DIIAGE (Dijon, France).",
};

/** Tells search engines that "/" and "/en" are the same page in two languages. */
export const homeMetadata = (lang: Lang): Metadata => ({
  description: DESCRIPTIONS[lang],
  alternates: { canonical: HOME_PATHS[lang], languages: { ...HOME_PATHS, "x-default": HOME_PATHS.fr } },
});
