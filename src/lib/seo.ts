import type { Metadata } from "next";

/**
 * Source unique pour tout ce qui touche au SEO (URL canonique, metadata
 * par page, données structurées). Utilisé par layout, pages, robots et
 * sitemap pour éviter les divergences.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://studio.jenial.fr"
).replace(/\/+$/, "");

export const SITE_NAME = "Jenial";

export const DEFAULT_TITLE = "Jenial — Du script au pixel.";

export const DEFAULT_DESCRIPTION =
  "Studio GenAI cinéma. Workflows IA pour la prépa, le tournage et la post-prod. Onze ans à diriger les outils. Du script au pixel, la vision reste humaine.";

export const DEFAULT_CONTACT_EMAIL = "contact@jenial.fr";

/**
 * Vignette de partage : src/app/opengraph-image.jpg (logo à la loutre,
 * générée par /mnt/project-files/brand/scripts/make_brand_assets.cjs).
 * Déclarée explicitement car une page qui définit son propre `openGraph`
 * n'hérite plus de l'image du layout racine.
 */
const OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Logo Jenial, la loutre : du script au pixel, pour le cinéma, les séries et les plateformes",
};

/** URL absolue à partir d'un chemin ("/manifeste" → "https://…/manifeste"). */
export function absoluteUrl(path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? SITE_URL : `${SITE_URL}${clean}`;
}

interface PageMetadataInput {
  /** Titre court de la page (le template ajoute « · Jenial »). */
  title?: string;
  description: string;
  /** Chemin de la page, ex. "/manifeste". Sert au canonical et à og:url. */
  path: string;
  /** Titre complet pour Open Graph / X si différent du <title>. */
  socialTitle?: string;
}

/**
 * Metadata par page : canonical propre à la page + Open Graph / X cohérents.
 * L'image OG pointe vers src/app/opengraph-image.jpg.
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
}: PageMetadataInput): Metadata {
  const fullTitle =
    socialTitle ?? (title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

interface OrganizationJsonLdInput {
  contactEmail?: string;
  linkedinUrl?: string;
}

/**
 * Données structurées schema.org (Organization + WebSite + services).
 * Uniquement des informations publiques déjà présentes sur le site
 * (mentions légales, capacités).
 */
export function organizationJsonLd({
  contactEmail = DEFAULT_CONTACT_EMAIL,
  linkedinUrl,
}: OrganizationJsonLdInput = {}) {
  const orgId = `${SITE_URL}/#organization`;
  const services = [
    "Moodboards et direction artistique",
    "Storyboards automatisés",
    "Animatics et prévisualisation",
    "Décors avant / après",
    "Plans vidéo générés par IA",
    "Cohérence personnages",
    "Lumière et météo",
    "Uprez HDR 8 vers 32 bits",
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        alternateName: "Studio Jenial",
        legalName: "XR-ONE SAS",
        url: SITE_URL,
        logo: absoluteUrl("/brand/icon-512.png"),
        image: absoluteUrl("/opengraph-image.jpg"),
        description: DEFAULT_DESCRIPTION,
        email: contactEmail,
        foundingDate: "2014",
        address: {
          "@type": "PostalAddress",
          streetAddress: "11 rue de Lourmel",
          postalCode: "75015",
          addressLocality: "Paris",
          addressCountry: "FR",
        },
        areaServed: { "@type": "Country", name: "France" },
        knowsAbout: [
          "IA générative cinéma",
          "Prévisualisation",
          "Production hybride",
          "Post-production",
          "Étalonnage HDR",
        ],
        ...(linkedinUrl ? { sameAs: [linkedinUrl] } : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services Jenial",
          itemListElement: services.map((name) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name,
              provider: { "@id": orgId },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "fr-FR",
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** Sérialise du JSON-LD en échappant `<` pour éviter toute fermeture de <script>. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
