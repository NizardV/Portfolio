import type { LegalDoc } from "@/types/legal";

export const terms: LegalDoc = {
  fr: {
    title: "Conditions générales d'utilisation",
    description: "Règles d'utilisation du site nizard.dev.",
    sections: [
      {
        title: "Objet",
        blocks: [
          "Ces conditions encadrent l'utilisation de nizard.dev, un portfolio personnel qui présente le parcours et les projets de Nizard Verdenal. Le site est gratuit, sans compte à créer et sans rien à vendre.",
        ],
      },
      {
        title: "Utilisation du site",
        blocks: [
          "Vous pouvez consulter le site librement. En l'utilisant, vous vous engagez à ne pas :",
          [
            "perturber son fonctionnement ou contourner ses protections ;",
            "envoyer par le formulaire du spam, des contenus illicites ou les données d'une autre personne sans son accord ;",
            "vous faire passer pour quelqu'un d'autre.",
          ],
          "Vous avez trouvé une faille de sécurité ? Merci de la signaler par email avant d'en parler publiquement.",
        ],
      },
      {
        title: "Réutilisation",
        blocks: [
          "Le code est réutilisable selon la licence MIT, pas les textes, le logo ni les visuels : voir les [mentions légales](/legal/mentions-legales).",
        ],
      },
      {
        title: "Pages interactives",
        blocks: [
          "Certaines pages contiennent de la 3D, des mouvements de caméra, des lumières qui clignotent et du son. Elles sont déconseillées aux personnes photosensibles ou sujettes au mal des transports.",
        ],
      },
      {
        title: "Disponibilité et responsabilité",
        blocks: [
          "Le site est fourni en l'état. Il peut être modifié, interrompu ou contenir des erreurs, malgré le soin apporté aux informations. Les sites externes vers lesquels il renvoie sont sous la responsabilité de leurs éditeurs.",
          "Rien dans ces conditions ne limite une responsabilité que la loi interdit de limiter.",
        ],
      },
      {
        title: "Données personnelles, évolution et droit applicable",
        blocks: [
          "Le traitement des données est décrit dans la [politique de confidentialité](/legal/confidentialite).",
          "Ces conditions peuvent évoluer : la version applicable est celle publiée sur cette page. Elles sont soumises au droit français.",
        ],
      },
    ],
  },
  en: {
    title: "Terms of use",
    description: "Rules for using nizard.dev.",
    sections: [
      {
        title: "Purpose",
        blocks: [
          "These terms cover the use of nizard.dev, a personal portfolio presenting Nizard Verdenal's background and projects. The site is free, with no account to create and nothing for sale.",
        ],
      },
      {
        title: "Using the site",
        blocks: [
          "You are free to browse the site. By using it, you agree not to:",
          [
            "disrupt it or bypass its protections;",
            "use the form to send spam, unlawful content or someone else's data without their consent;",
            "impersonate anyone.",
          ],
          "Found a security flaw? Please report it by email before discussing it publicly.",
        ],
      },
      {
        title: "Reuse",
        blocks: [
          "The code can be reused under the MIT licence; the texts, logo and visuals cannot: see the [legal notice](/legal/mentions-legales?lang=en).",
        ],
      },
      {
        title: "Interactive pages",
        blocks: [
          "Some pages contain 3D, camera movement, flickering lights and sound. They are not recommended for people who are photosensitive or prone to motion sickness.",
        ],
      },
      {
        title: "Availability and liability",
        blocks: [
          "The site is provided as is. It may change, be interrupted or contain mistakes, despite the care put into it. External sites it links to are the responsibility of their publishers.",
          "Nothing in these terms limits any liability that cannot be limited by law.",
        ],
      },
      {
        title: "Personal data, changes and governing law",
        blocks: [
          "Data processing is described in the [privacy policy](/legal/confidentialite?lang=en).",
          "These terms may change: the version that applies is the one published on this page. They are governed by French law. The French version prevails.",
        ],
      },
    ],
  },
};
