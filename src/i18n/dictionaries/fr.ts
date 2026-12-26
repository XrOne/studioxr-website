/**
 * Dictionnaire source (français). Toutes les autres langues doivent avoir
 * exactement les mêmes clés : TypeScript refuse le build sinon.
 *
 * Phase 1 : chrome du site (menu, pied de page, SEO par défaut).
 * Les textes des pages seront extraits ici une fois la refonte de l'accueil
 * fusionnée (PR 32), pour ne pas traduire des textes périmés.
 */
const fr = {
  seo: {
    title: "Jenial — Du script au pixel.",
    description:
      "Studio GenAI cinéma. Workflows IA pour la prépa, le tournage et la post-prod. Onze ans à diriger les outils. Du script au pixel, la vision reste humaine.",
  },
  a11y: {
    skipToContent: "Aller au contenu",
    mainNav: "Principale",
    home: "Jenial — accueil",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  nav: {
    studio: "Studio",
    parcours: "Parcours",
    process: "Process",
    etudes: "Études",
    logiciels: "Logiciels",
    manifeste: "Manifeste",
    brief: "Brief",
    briefAria: "Démarrer un brief de projet",
  },
  language: {
    label: "Langue",
    choose: "Choisir la langue",
    draftNotice: "",
  },
  footer: {
    tagline:
      "Studio GenAI cinéma. Workflows IA pour la prépa, le tournage et la post-prod. Du script au pixel, la vision reste humaine.",
    studio: "Studio",
    manifeste: "Manifeste",
    heritage: "Héritage XR-ONE",
    rights: "Droits et garanties",
    products: "Produits",
    pionniers: "Pionniers (R&D XR)",
    contact: "Contact",
    copyright: "© 2026 · STUDIO JENIAL · HÉRITAGE XR-ONE DEPUIS 2014",
    legal: "Mentions",
    privacy: "RGPD",
    terms: "CGU",
    marquee: [
      "Pionniers depuis 2014",
      "L'IA n'écrit pas l'histoire",
      "Le récit reste roi",
      "Plus juste. Plus humain.",
    ],
  },
  parcours: {
    footerStages: "Parcours de production",
    footerManifeste: "Manifeste",
    footerContact: "Contact",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof fr>;

export default fr satisfies Dictionary;
