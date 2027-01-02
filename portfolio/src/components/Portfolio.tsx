"use client";
import React, { useState, useEffect } from "react";
import { motion, MotionConfig } from "framer-motion";
import { Menu, X, Mail, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LangToggle from "@/components/LangToggle";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";
import { DICT } from "@/lib/dict";
import { HOME_PATHS, langFromPath } from "@/lib/lang";
import { projects } from "@/data/projects";
import { REMANENCE_URL } from "@/lib/remanence";
import { useKonami } from "@/lib/useKonami";
import EggHint from "@/components/EggHint";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import LegalLinks from "@/components/legal/LegalLinks";
import CursorGlow from "@/components/fx/CursorGlow";
import { SoundProvider, useSound } from "@/lib/sound";
import { useIdleHeader } from "@/lib/useIdleHeader";
import type { Lang } from "@/types";

const SECTION_IDS = ["about", "projects", "experience", "education", "contact"] as const;
type SectionId = (typeof SECTION_IDS)[number];

const openRemanence = () => window.location.assign(REMANENCE_URL);

function SoundToggle({ lang }: { lang: Lang }) {
  const { enabled, toggle } = useSound();
  const label = enabled ? (lang === "fr" ? "Couper le son" : "Mute sounds") : (lang === "fr" ? "Activer le son" : "Enable sounds");
  return (
    <button type="button" onClick={toggle} data-sound="off" aria-pressed={enabled} aria-label={label} title={label}
      className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white">
      {enabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}

export default function Portfolio() {
  return (
    <SoundProvider>
      <PortfolioPage />
    </SoundProvider>
  );
}

function PortfolioPage() {
  // The address holds the language ("/" or "/en"), so the page can be shared in either one.
  const lang = langFromPath(usePathname());
  // replaceState: switches without reloading or scrolling (Next keeps usePathname in sync).
  const setLang = (next: Lang) => window.history.replaceState(null, "", HOME_PATHS[next] + window.location.hash);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<SectionId>("about");
  const { visible: showHeader, show: showHeaderNow, headerProps } = useIdleHeader(30_000, isMenuOpen);
  const t = DICT[lang];

  // Easter egg: the Konami code opens Remanence.
  useKonami(openRemanence);

  // Touch alternative: tap the header logo 5 times within 3s.
  // Counted on pointerdown: Safari can merge quick taps into a double-tap and drop the clicks.
  const logoTaps = React.useRef<number[]>([]);
  const eggOpenedAt = React.useRef(0);
  const onLogoPointerDown = () => {
    const now = Date.now();
    logoTaps.current = [...logoTaps.current.filter((t) => now - t < 3000), now];
    if (logoTaps.current.length >= 5) {
      logoTaps.current = [];
      eggOpenedAt.current = now;
      openRemanence();
    }
  };
  const onLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // the click that follows the 5th tap must not send the logo's own link to "/"
    if (Date.now() - eggOpenedAt.current < 1000) e.preventDefault();
  };

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  // Lets end-to-end tests know when the page is interactive.
  useEffect(() => { document.documentElement.dataset.hydrated = "true"; }, []);

  // Mobile menu: close on Escape or as soon as the page scrolls (it would float over the content otherwise).
  useEffect(() => {
    if (!isMenuOpen) return;
    const startY = window.scrollY;
    const onScroll = () => { if (Math.abs(window.scrollY - startY) > 40) setIsMenuOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setIsMenuOpen(false); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, [isMenuOpen]);

  const HEADER_OFFSET = 100;

  const scrollToId = <T extends HTMLElement>(e: React.MouseEvent<T>, id: string) => {
    e.preventDefault();
    showHeaderNow();
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET;
    window.scrollTo({ top: y, behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  useEffect(() => {
    const sections = SECTION_IDS.flatMap((id) => { const el = document.getElementById(id); return el ? [el] : []; });
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActiveId(visible[0].target.id as SectionId);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <CursorGlow />
    <div className="min-h-screen relative overflow-hidden bg-[#0b1020] text-white bg-[radial-gradient(circle_at_top_right,rgba(0,179,255,0.05),transparent_60%)]">
      <div className="pointer-events-none absolute inset-0 opacity-10 [background:repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0_1px,transparent_1px_48px),repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0_1px,transparent_1px_48px)]" />
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full blur-3xl bg-[radial-gradient(closest-side,rgba(0,179,255,0.35),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl bg-[radial-gradient(closest-side,rgba(168,85,247,0.25),transparent_70%)]" />

      {/* Mobile menu backdrop: dims the page, tap to close. Outside the header,
          whose transform would otherwise make it the containing block. */}
      {/* Always mounted and toggled with CSS: nothing can get stuck half-closed. */}
      <button
        type="button"
        aria-label={lang === "fr" ? "Fermer le menu" : "Close menu"}
        aria-hidden={!isMenuOpen}
        tabIndex={-1}
        data-sound="close"
        data-no-hover
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 z-30 cursor-default bg-black/60 transition-[opacity,visibility] duration-200 md:hidden ${isMenuOpen ? "visible opacity-100" : "invisible opacity-0"}`}
      />

      <header {...headerProps} className={`pointer-events-none fixed top-0 left-0 right-0 z-40 transition-transform duration-500 ${showHeader ? "translate-y-0" : "-translate-y-full"}`}>
        {/* The header box itself lets taps through; only the bar and the open menu catch them. */}
        <div className="pointer-events-auto mx-auto max-w-6xl px-6">
          <div className="h-14 mt-2 mb-2 rounded-2xl border border-white/10 bg-[#0a1020] md:bg-[linear-gradient(180deg,rgba(10,16,32,0.85),rgba(10,16,32,0.65))] md:backdrop-blur-xl shadow-[0_6px_20px_rgba(0,0,0,0.35)] flex items-center justify-between px-4">
            <Link href={HOME_PATHS[lang]} onPointerDown={onLogoPointerDown} onClick={onLogoClick} className="group flex items-center gap-3 shrink-0" aria-label="Accueil">
              <div className="relative h-8 w-8 md:h-9 md:w-9">
                <Image src="/brand/nv-icon.png" alt="NV" fill priority sizes="(min-width: 768px) 36px, 32px" className="egg-logo object-contain transition-transform group-hover:scale-110" />
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1 text-sm relative">
              {SECTION_IDS.map((id) => {
                const isActive = activeId === id;
                return (
                  <button
                    type="button"
                    key={id}
                    onClick={(e) => scrollToId<HTMLButtonElement>(e, id)}
                    className={`relative px-3 py-2 rounded-lg transition hover:bg-white/5 focus:outline-none ${isActive ? "text-white" : "text-white/80"}`}
                  >
                    {t.nav[id]}
                    {isActive && (
                      <motion.span
                        layoutId="nv-underline"
                        className="absolute left-2 right-2 -bottom-[2px] h-[2px] bg-gradient-to-r from-cyan-400 to-fuchsia-500 rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <SoundToggle lang={lang} />
              <div className="hidden md:block">
                <LangToggle lang={lang} onChange={setLang} />
              </div>
              <button
                type="button"
                onClick={() => setIsMenuOpen((v) => !v)}
                data-sound={isMenuOpen ? "close" : "open"}
                className="md:hidden p-2 rounded-md hover:bg-white/10 focus:outline-none text-white"
                aria-label={isMenuOpen ? (lang === "fr" ? "Fermer le menu" : "Close menu") : (lang === "fr" ? "Ouvrir le menu" : "Open menu")}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <nav
              id="mobile-menu"
              aria-hidden={!isMenuOpen}
              inert={!isMenuOpen}
              className={`transition-[opacity,transform,visibility] duration-200 ${isMenuOpen ? "pointer-events-auto visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"} md:hidden absolute inset-x-3 top-full rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b1020] via-[#12192f] to-[#1c1230] shadow-[0_0_25px_rgba(0,0,0,0.5)] flex flex-col text-center py-4 space-y-1 overflow-hidden`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,179,255,0.25),transparent_70%)] opacity-40 pointer-events-none" />
              {SECTION_IDS.map((id) => (
                <a key={id} href={`#${id}`} onClick={(e) => scrollToId(e, id)} className="relative block py-3 text-base font-medium text-white/90 hover:text-white transition-colors duration-200 hover:bg-white/10 rounded-lg mx-4">
                  {t.nav[id]}
                </a>
              ))}
              <div className="mx-10 border-t border-white/10 my-2" />
              <div className="flex justify-center pt-1">
                <LangToggle lang={lang} onChange={setLang} />
              </div>
        </nav>
      </header>

      <main className="pt-16">
        <HeroSection lang={lang} t={t} scrollToId={scrollToId} />
        <ProjectsSection lang={lang} t={t} projects={projects} />
        <ExperienceSection lang={lang} t={t} />
        <EducationSection lang={lang} t={t} />
        <ContactSection lang={lang} t={t} />

        <footer className="border-t border-white/10 mt-12">
          <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image src="/brand/nv-logo-footer.png" alt="nizard.dev" width={300} height={90} sizes="(max-width: 640px) 180px, 240px" className="object-contain h-6 sm:h-7 md:h-8 w-auto shrink-0" priority />
              <p className="text-white/70 text-sm hidden sm:block" suppressHydrationWarning>© {new Date().getFullYear()} - Nizard Verdenal.</p>
              <EggHint />
            </div>
            <nav className="flex flex-wrap items-center justify-center sm:justify-end gap-4 text-sm">
              <a href="mailto:nizardverdenal.pro@gmail.com" className="inline-flex items-center hover:underline">
                <Mail className="w-4 h-4 mr-1" /> Email
              </a>
              <a href="https://github.com/NizardV" target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:underline">
                <GithubIcon className="w-4 h-4 mr-1" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/nizard-verdenal" target="_blank" rel="noopener noreferrer" className="inline-flex items-center hover:underline">
                <LinkedinIcon className="w-4 h-4 mr-1" /> LinkedIn
              </a>
            </nav>
          </div>
          <div className="px-4 pb-6">
            <LegalLinks lang={lang} />
          </div>
        </footer>
      </main>
    </div>
    </MotionConfig>
  );
}
