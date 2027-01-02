import type { Lang } from "@/types";

export const SITE_URL = "https://nizard.dev";

/** Address of the home page in each language. */
export const HOME_PATHS: Record<Lang, string> = { fr: "/", en: "/en" };

/** Language of a page, from its path ("/en" or below is English). */
export const langFromPath = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? "en" : "fr");
