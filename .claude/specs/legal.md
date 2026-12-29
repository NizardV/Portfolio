# Spec — pages légales et licence

- Pages : `/legal/mentions-legales`, `/legal/confidentialite`, `/legal/cgu` (anglais avec `?lang=en`), rendues côté serveur.
  Textes dans `src/data/legal/`, liens dans le footer et sous le formulaire de contact.
- Licence : MIT pour le code (`LICENSE`), contenu exclu (`LICENSE-CONTENT.md`).
- Éditeur non professionnel : adresse non publiée (LCEN, art. 1-1, II). À revoir si le site devient professionnel
  (freelance, vente) : identité complète obligatoire.

## À mettre à jour dans la même PR (avec `LEGAL_UPDATED`)
- nouveau prestataire qui reçoit des données (analytics, email, base de données…) ou changement d'hébergeur ;
- nouvelle donnée collectée, nouveau cookie (→ consentement à étudier) ou nouvel usage du `localStorage` ;
- changement de durée de conservation (12 mois annoncés pour les messages reçus : à supprimer à la main dans la boîte mail).

Tests : `e2e/legal.shared.spec.ts` (tous appareils), dont « aucun cookie déposé ».
