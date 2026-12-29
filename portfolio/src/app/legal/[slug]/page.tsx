import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/legal/LegalPage";
import { LEGAL_DOCS, isLegalSlug } from "@/data/legal";
import type { Lang } from "@/types";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
};

async function resolve({ params, searchParams }: Props) {
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();
  const lang: Lang = (await searchParams).lang === "en" ? "en" : "fr";
  return { slug, lang };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, lang } = await resolve(props);
  const { title, description } = LEGAL_DOCS[slug][lang];
  return { title: `${title} - Nizard Verdenal`, description };
}

export default async function Page(props: Props) {
  return <LegalPage {...await resolve(props)} />;
}
