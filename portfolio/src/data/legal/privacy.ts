import type { LegalDoc } from "@/types/legal";

export const privacy: LegalDoc = {
  fr: {
    title: "Politique de confidentialité",
    description: "Données traitées par nizard.dev, durées de conservation et droits des visiteurs.",
    sections: [
      {
        title: "En bref",
        blocks: [
          [
            "Aucun cookie, aucune publicité, aucun suivi d'un site à l'autre.",
            "Vos coordonnées ne sont traitées que si vous utilisez le formulaire de contact ou écrivez par email.",
            "Vos données ne sont ni vendues, ni utilisées pour de la prospection.",
          ],
          "Responsable du traitement : Nizard Verdenal, [nizardverdenal.pro@gmail.com](mailto:nizardverdenal.pro@gmail.com).",
        ],
      },
      {
        title: "Formulaire de contact",
        blocks: [
          "Données : nom, adresse email, message (obligatoires pour pouvoir vous répondre) et sujet (facultatif).",
          "Finalité : lire votre message et y répondre. Base légale : l'intérêt légitime à répondre aux personnes qui me contactent (article 6.1.f du RGPD).",
          "Conservation : 12 mois au plus après le dernier échange dans ma boîte mail. Le service d'envoi Resend conserve de son côté les emails envoyés pendant 30 jours. Le site n'a pas de base de données : il n'enregistre pas votre message.",
        ],
      },
      {
        title: "Mesure de performance et journaux techniques",
        blocks: [
          "Vercel Speed Insights mesure la vitesse d'affichage des pages : page consultée, vitesse du réseau, navigateur, type d'appareil, système, pays, temps de chargement. Les mesures sont rattachées à un identifiant pseudonyme qui change chaque jour, sans permettre de vous identifier.",
          "Comme tout hébergeur, Vercel traite aussi des données de connexion (dont l'adresse IP) pour livrer le site et le protéger.",
          "Base légale : l'intérêt légitime à disposer d'un site rapide et sûr.",
        ],
      },
      {
        title: "Stockage dans votre navigateur",
        blocks: [
          "Le site ne dépose pas de cookie. Il enregistre seulement vos réglages (son, options des pages interactives) et votre progression dans ces pages (lieux déjà visités) dans le stockage local de votre navigateur. Rien de tout cela n'est envoyé au serveur.",
          "Ce stockage sert uniquement à faire fonctionner les pages que vous ouvrez : il ne nécessite pas de consentement, d'où l'absence de bandeau. Vous pouvez l'effacer depuis les réglages de votre navigateur.",
        ],
      },
      {
        title: "Destinataires et transferts hors de l'Union européenne",
        blocks: [
          "Les données ne sont accessibles qu'à moi et aux prestataires techniques suivants :",
          [
            "Vercel Inc. (États-Unis) : hébergement et mesure de performance. [Politique de confidentialité](https://vercel.com/legal/privacy-policy)",
            "Resend, Plus Five Five, Inc. (États-Unis) : envoi des messages du formulaire. [Politique de confidentialité](https://resend.com/legal/privacy-policy)",
            "Google (Gmail) : réception des messages. [Politique de confidentialité](https://policies.google.com/privacy)",
          ],
          "Des données peuvent donc être traitées aux États-Unis. Vercel et Resend déclarent adhérer au cadre de protection des données UE–États-Unis (Data Privacy Framework) et prévoient des clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        title: "Vos droits",
        blocks: [
          "Vous pouvez demander l'accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement, et vous opposer à ce traitement. Il suffit d'écrire à [nizardverdenal.pro@gmail.com](mailto:nizardverdenal.pro@gmail.com) ; une réponse est donnée sous un mois.",
          "Si la réponse ne vous convient pas, vous pouvez saisir la [CNIL](https://www.cnil.fr/fr/plaintes).",
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    description: "Data processed by nizard.dev, retention periods and visitors' rights.",
    sections: [
      {
        title: "In short",
        blocks: [
          [
            "No cookies, no ads, no tracking across websites.",
            "Your contact details are only processed if you use the contact form or send an email.",
            "Your data is never sold or used for marketing.",
          ],
          "Data controller: Nizard Verdenal, [nizardverdenal.pro@gmail.com](mailto:nizardverdenal.pro@gmail.com).",
        ],
      },
      {
        title: "Contact form",
        blocks: [
          "Data: name, email address, message (required to be able to reply) and subject (optional).",
          "Purpose: reading and answering your message. Legal basis: the legitimate interest in replying to people who contact me (article 6.1.f GDPR).",
          "Retention: up to 12 months after our last exchange in my mailbox. The sending service, Resend, keeps sent emails for 30 days. The site has no database and does not store your message.",
        ],
      },
      {
        title: "Performance measurement and technical logs",
        blocks: [
          "Vercel Speed Insights measures how fast pages load: page visited, network speed, browser, device type, operating system, country, loading times. Measurements are tied to a pseudonymous identifier that changes every day and does not allow you to be identified.",
          "Like any hosting provider, Vercel also processes connection data (including IP addresses) to deliver and protect the site.",
          "Legal basis: the legitimate interest in running a fast and secure site.",
        ],
      },
      {
        title: "Storage in your browser",
        blocks: [
          "The site sets no cookies. It only saves your settings (sound, options of the interactive pages) and your progress in those pages (places already visited) in your browser's local storage. None of it is sent to the server.",
          "This storage only makes the pages you open work, so it needs no consent, which is why there is no banner. You can clear it from your browser settings.",
        ],
      },
      {
        title: "Recipients and transfers outside the European Union",
        blocks: [
          "Your data is only accessible to me and to these technical providers:",
          [
            "Vercel Inc. (United States): hosting and performance measurement. [Privacy policy](https://vercel.com/legal/privacy-policy)",
            "Resend, Plus Five Five, Inc. (United States): sending the form's messages. [Privacy policy](https://resend.com/legal/privacy-policy)",
            "Google (Gmail): receiving the messages. [Privacy policy](https://policies.google.com/privacy)",
          ],
          "Data may therefore be processed in the United States. Vercel and Resend state that they comply with the EU-U.S. Data Privacy Framework and rely on the European Commission's standard contractual clauses.",
        ],
      },
      {
        title: "Your rights",
        blocks: [
          "You can request access to your data, its correction, its erasure or the restriction of its processing, and object to that processing. Just write to [nizardverdenal.pro@gmail.com](mailto:nizardverdenal.pro@gmail.com); you will get an answer within one month.",
          "If the answer does not satisfy you, you can lodge a complaint with the French authority, the [CNIL](https://www.cnil.fr/en).",
        ],
      },
    ],
  },
};
