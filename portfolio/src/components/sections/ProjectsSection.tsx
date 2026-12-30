"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Link as LinkIcon, MapPin, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import SkillBadge from "@/components/SkillBadge";
import GlowCard from "@/components/fx/GlowCard";
import Reveal from "@/components/fx/Reveal";
import SectionTitle from "@/components/fx/SectionTitle";
import { useSound } from "@/lib/sound";
import { useScrollLock } from "@/lib/useScrollLock";
import { usePresence } from "@/lib/usePresence";
import type { Lang, Dict, Project } from "@/types";

type Props = { lang: Lang; t: Dict; projects: Project[] };

const STACK_PREVIEW = 4;

const describe = (p: Project, lang: Lang) =>
  lang === "fr" ? p.descriptionFR ?? p.descriptionEN : p.descriptionEN ?? p.descriptionFR;

function ProjectLinks({ p, lang }: { p: Project; lang: Lang }) {
  const links = [
    { href: p.demo, label: "Demo", external: true },
    { href: p.repo, label: "Repo", external: true },
    { href: p.caseStudy, label: "Case Study", external: false },
  ].filter((l): l is { href: string; label: string; external: boolean } => Boolean(l.href));
  if (links.length > 0) {
    return (
      <div className="flex flex-wrap gap-3">
        {links.map((l) => (
          <a key={l.label} href={l.href} {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="inline-flex items-center rounded-lg bg-white/10 px-3 py-2 text-sm transition hover:bg-white/20">
            {l.label}
            {l.external ? <ExternalLink className="ml-1.5 h-3.5 w-3.5" /> : <LinkIcon className="ml-1.5 h-3.5 w-3.5" />}
          </a>
        ))}
      </div>
    );
  }
  if (!p.evidence) return null;
  return (
    <div className="flex items-center gap-2 text-xs text-white/70">
      <Badge variant="outline">
        {p.evidence === "private_repo" && (lang === "fr" ? "Repo privé" : "Private repo")}
        {p.evidence === "not_hosted" && (lang === "fr" ? "Non hébergé" : "Not hosted")}
        {p.evidence === "coming_soon" && (lang === "fr" ? "Captures à venir" : "Screenshots soon")}
      </Badge>
      <span>{lang === "fr" ? "Preuves disponibles sur demande." : "Evidence on request."}</span>
    </div>
  );
}

function ProjectCard({ p, lang, onOpen }: { p: Project; lang: Lang; onOpen: () => void }) {
  const stack = p.stack ?? [];
  const extra = stack.length - STACK_PREVIEW;
  return (
    <GlowCard tilt className="h-full">
      <button
        type="button"
        onClick={onOpen}
        className="flex h-full w-full flex-col p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-2xl"
        aria-haspopup="dialog"
        data-sound="open"
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold">{p.title}</h3>
          {p.timeframe && <Badge variant="secondary" className="shrink-0">{p.timeframe}</Badge>}
        </div>
        <p className="mt-3 line-clamp-3 text-sm text-white/70">{describe(p, lang)}</p>
        {stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {stack.slice(0, STACK_PREVIEW).map((s, i) => <SkillBadge key={i} item={s} />)}
            {extra > 0 && <span className="self-center text-xs text-white/50">+{extra}</span>}
          </div>
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm text-cyan-300/90">
          {lang === "fr" ? "Voir le détail" : "View details"} <ArrowUpRight className="h-4 w-4" />
        </span>
      </button>
    </GlowCard>
  );
}

type ModalProps = { p: Project; lang: Lang; leaving: boolean; onClose: () => void; onEscape: () => void };

function ProjectModal({ p, lang, leaving, onClose, onEscape }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(true);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onEscape(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onEscape]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${leaving ? "pointer-events-none opacity-0" : "animate-fade-in"}`}>
      <button type="button" data-sound="close" data-no-hover aria-label={lang === "fr" ? "Fermer" : "Close"} onClick={onClose} className="absolute inset-0 cursor-default bg-black/75 md:bg-black/70 md:backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className={`relative transition duration-200 ${leaving ? "translate-y-4 scale-[0.98]" : "animate-modal-in"} max-h-[85svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#0f1528] p-6 shadow-[0_0_60px_rgba(0,179,255,0.15)] md:p-8`}
      >
        <button ref={closeRef} type="button" data-sound="close" onClick={onClose} aria-label={lang === "fr" ? "Fermer" : "Close"}
          className="absolute right-4 top-4 rounded-lg p-2 text-white/60 transition hover:bg-white/10 hover:text-white">
          <X className="h-5 w-5" />
        </button>
        <div className="flex flex-wrap items-center gap-3 pr-10">
          <h3 id="project-modal-title" className="text-2xl font-bold">{p.title}</h3>
          {p.timeframe && <Badge variant="secondary">{p.timeframe}</Badge>}
        </div>
        {p.location && (
          <p className="mt-2 flex items-center gap-2 text-xs text-white/60"><MapPin className="h-3.5 w-3.5" /> {p.location}</p>
        )}
        <p className="mt-5 leading-relaxed text-white/80">{describe(p, lang)}</p>
        {p.shots && (
          <div className="mt-5 grid grid-cols-2 gap-2">
            {p.shots.map((s, i) => (
              <Image key={s.src} src={s.src} alt={lang === "fr" ? s.altFR : s.altEN} width={960} height={540}
                sizes={i === 0 ? "(min-width: 672px) 606px, 90vw" : "(min-width: 672px) 300px, 45vw"}
                className={`h-auto w-full rounded-lg ${i === 0 ? "col-span-2" : ""}`} />
            ))}
          </div>
        )}
        {p.stack && p.stack.length > 0 && (
          <>
            <h4 className="mt-6 text-xs font-semibold uppercase tracking-widest text-white/50">Stack</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map((s, i) => <SkillBadge key={i} item={s} />)}
            </div>
          </>
        )}
        <div className="mt-7"><ProjectLinks p={p} lang={lang} /></div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ lang, t, projects }: Props) {
  const [open, setOpen] = useState<Project | null>(null);
  const { shown, leaving } = usePresence(open);
  const { play } = useSound();
  const schoolProjects = projects.filter((p) => !p.personal);
  const personalProjects = projects.filter((p) => p.personal);

  const openProject = (p: Project) => setOpen(p);
  const close = useCallback(() => setOpen(null), []);
  // Escape has no click, so it plays its own sound
  const closeWithKey = useCallback(() => { play("close"); setOpen(null); }, [play]);

  const grid = (list: Project[]) => (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p, i) => (
        <Reveal key={p.title} delay={(i % 3) * 0.08}>
          <ProjectCard p={p} lang={lang} onOpen={() => openProject(p)} />
        </Reveal>
      ))}
    </div>
  );

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:py-24">
      <SectionTitle index={1}>{t.projectsTitle}</SectionTitle>
      {grid(schoolProjects)}

      {personalProjects.length > 0 && (
        <div className="mt-14">
          <Reveal>
            <h3 className="mb-6 text-xl font-bold md:text-2xl">
              {t.projectsPersonalTitle ?? (lang === "fr" ? "Projets personnels" : "Personal projects")}
            </h3>
          </Reveal>
          {grid(personalProjects)}
        </div>
      )}

      {shown && <ProjectModal key={shown.title} p={shown} lang={lang} leaving={leaving} onClose={close} onEscape={closeWithKey} />}
    </section>
  );
}
