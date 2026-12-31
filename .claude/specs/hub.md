# Spec — accès à Remanence (Easter Egg, ancien `/hub`)

Le hub 3D est devenu **Remanence** le 2026-12-30 : `https://remanence.nizard.dev`, repo `NizardV/remanence`.
`/hub` et ses sous-pages y redirigent (`next.config.ts`, adresse dans `src/lib/remanence.ts`).

## Accès
- Clavier : code Konami ↑↑↓↓←→←→BA n'importe où sur l'accueil (`lib/useKonami.ts`).
- Tactile : 5 taps sur le logo NV en moins de 3 s (`Portfolio.tsx`, `onLogoPointerDown` : compté au pointerdown, Safari peut fusionner des taps rapides).
- Indice : `components/EggHint.tsx` (footer) + `.egg-logo` (globals.css). Statique et discret sous reduced-motion.

## Ancien code
Retiré du repo le 2026-12-31 (three.js compris). Dernière version : commit `3ded1c7`. Travaux jamais mis en ligne (Lobby,
lieux habillés sous Blender) : branches `claude/hub-*`, PR #65, #71 à #77, #79 et #81 à #85 (fermées).
