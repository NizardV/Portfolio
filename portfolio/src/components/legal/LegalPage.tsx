import Image from "next/image";
import Link from "next/link";
import LegalLinks, { legalHref } from "@/components/legal/LegalLinks";
import RichText from "@/components/legal/RichText";
import { LEGAL_DOCS, LEGAL_UPDATED, type LegalSlug } from "@/data/legal";
import { HOME_PATHS } from "@/lib/lang";
import { parseLegal } from "@/lib/legal";
import type { Lang } from "@/types";
import type { LegalBlock } from "@/types/legal";

const LANGS: readonly Lang[] = ["fr", "en"];

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p><RichText text={block} /></p>;
  return (
    <ul className="list-disc space-y-2 pl-5">
      {block.map((item) => <li key={item}><RichText text={item} /></li>)}
    </ul>
  );
}

export default function LegalPage({ slug, lang }: { slug: LegalSlug; lang: Lang }) {
  const { title, body } = LEGAL_DOCS[slug][lang];
  const fr = lang === "fr";
  const updated = new Date(LEGAL_UPDATED).toLocaleDateString(fr ? "fr-FR" : "en-GB", { dateStyle: "long", timeZone: "UTC" });

  return (
    <div lang={lang} className="min-h-screen bg-[#0b1020] text-white">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-6">
        <Link href={HOME_PATHS[lang]} className="inline-flex items-center gap-3 py-1 text-sm text-white/80 hover:text-white">
          <Image src="/brand/nv-icon.png" alt="" width={32} height={32} />
          {fr ? "← Retour au portfolio" : "← Back to the portfolio"}
        </Link>
        <nav aria-label={fr ? "Langue" : "Language"} className="flex gap-1 text-xs">
          {LANGS.map((l) => (
            <Link key={l} href={legalHref(slug, l)} hrefLang={l} aria-current={l === lang ? "true" : undefined}
              className="rounded-lg px-3 py-2 text-white/60 hover:text-white aria-[current=true]:bg-white/10 aria-[current=true]:text-white">
              {l.toUpperCase()}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6">
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-white/60">
          {fr ? "Dernière mise à jour : " : "Last updated: "}
          <time dateTime={LEGAL_UPDATED}>{updated}</time>
        </p>
        <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan-400/50 via-fuchsia-500/30 to-transparent" />
        {parseLegal(body).map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-white/75">
              {section.blocks.map((block) => <Block key={String(block)} block={block} />)}
            </div>
          </section>
        ))}
      </main>

      <footer className="border-t border-white/10 px-4 py-6">
        <LegalLinks lang={lang} current={slug} />
      </footer>
    </div>
  );
}
