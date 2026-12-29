import type { LegalDoc } from "@/types/legal";

export const notice: LegalDoc = {
  fr: {
    title: "Mentions légales",
    description: "Éditeur, hébergeur et propriété intellectuelle du site nizard.dev.",
    sections: [
      {
        title: "Éditeur du site",
        blocks: [
          "Le site nizard.dev est un portfolio personnel, édité à titre non professionnel par Nizard Verdenal, qui en est aussi le directeur de la publication.",
          "Contact : [nizardverdenal.pro@gmail.com](mailto:nizardverdenal.pro@gmail.com).",
          "Comme le permet l'article 1-1, II de la loi n° 2004-575 du 21 juin 2004 (LCEN) aux particuliers, l'adresse personnelle de l'éditeur n'est pas publiée.",
        ],
      },
      {
        title: "Hébergeur",
        blocks: [
          "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. Site : [vercel.com](https://vercel.com). Contact : [privacy@vercel.com](mailto:privacy@vercel.com).",
        ],
      },
      {
        title: "Propriété intellectuelle",
        blocks: [
          "Le code source du site est public et distribué sous [licence MIT](https://github.com/NizardV/Portfolio/blob/main/LICENSE).",
          "Cette licence ne couvre pas les textes, le logo, l'identité visuelle, les images et les modèles 3D : ils restent la propriété de leurs auteurs, tous droits réservés, sauf mention contraire. Le détail est dans le fichier [LICENSE-CONTENT](https://github.com/NizardV/Portfolio/blob/main/LICENSE-CONTENT.md).",
          "Les projets d'école ont été réalisés en équipe : leurs droits appartiennent à leurs auteurs respectifs. Les noms et logos d'entreprises, d'écoles et de technologies appartiennent à leurs propriétaires et sont cités à titre d'information.",
        ],
      },
      {
        title: "Signaler un contenu",
        blocks: [
          "Pour signaler une erreur ou un contenu qui porte atteinte à vos droits, écrivez à l'adresse ci-dessus en précisant la page concernée.",
        ],
      },
    ],
  },
  en: {
    title: "Legal notice",
    description: "Publisher, hosting provider and intellectual property of nizard.dev.",
    sections: [
      {
        title: "Publisher",
        blocks: [
          "nizard.dev is a personal portfolio, published on a non-professional basis by Nizard Verdenal, who is also its publication director.",
          "Contact: [nizardverdenal.pro@gmail.com](mailto:nizardverdenal.pro@gmail.com).",
          "As article 1-1, II of French law no. 2004-575 of 21 June 2004 (LCEN) allows for private individuals, the publisher's home address is not published.",
        ],
      },
      {
        title: "Hosting provider",
        blocks: [
          "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States. Website: [vercel.com](https://vercel.com). Contact: [privacy@vercel.com](mailto:privacy@vercel.com).",
        ],
      },
      {
        title: "Intellectual property",
        blocks: [
          "The source code is public and released under the [MIT licence](https://github.com/NizardV/Portfolio/blob/main/LICENSE).",
          "That licence does not cover the texts, logo, visual identity, images and 3D models: they remain the property of their authors, all rights reserved, unless stated otherwise. See [LICENSE-CONTENT](https://github.com/NizardV/Portfolio/blob/main/LICENSE-CONTENT.md) for details.",
          "School projects were built as a team and belong to their respective authors. Company, school and technology names and logos belong to their owners and are mentioned for information only.",
        ],
      },
      {
        title: "Reporting content",
        blocks: [
          "To report a mistake or content that infringes your rights, write to the address above and mention the page concerned.",
        ],
      },
    ],
  },
};
