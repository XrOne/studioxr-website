import type { Metadata } from "next";
import {
  DEFAULT_LOCALE,
  LOCALE_INFO,
  PUBLISHED_LOCALES,
  isLocale,
  isPublished,
  localePath,
  type Locale,
} from "@/i18n/config";

/**
 * Source unique pour tout ce qui touche au SEO (URL canonique, metadata
 * par page, données structurées). Utilisé par layout, pages, robots et
 * sitemap pour éviter les divergences.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://studio.jenial.fr"
).replace(/\/+$/, "");

export const SITE_NAME = "Jenial";

export const DEFAULT_TITLE = "Jenial — Studio IA pour le cinéma et les séries";

export const DEFAULT_DESCRIPTION =
  "Jenial accompagne les productions de films et de séries, de la prévisualisation à la postproduction. Présentez votre scénario ou une séquence à notre équipe.";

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
  /** Langue de la page (français par défaut, URL sans préfixe). */
  locale?: Locale;
}

/** Normalise le paramètre de route [lang] (valeur inconnue → français). */
export function asLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/**
 * Liens hreflang d'une page : une entrée par langue publiée + x-default
 * (français). Vide tant qu'une seule langue est publiée.
 */
export function languageAlternates(path: string): Record<string, string> | undefined {
  if (PUBLISHED_LOCALES.length < 2) return undefined;
  const map: Record<string, string> = {};
  for (const l of PUBLISHED_LOCALES) map[LOCALE_INFO[l].hreflang] = localePath(l, path);
  map["x-default"] = localePath(DEFAULT_LOCALE, path);
  return map;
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
  locale = DEFAULT_LOCALE,
}: PageMetadataInput): Metadata {
  const fullTitle =
    socialTitle ?? (title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE);
  const url = localePath(locale, path);
  const published = isPublished(locale);
  const languages = published ? languageAlternates(path) : undefined;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    // Langue pas encore traduite et relue : consultable, mais hors index.
    ...(published ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type: "website",
      locale: LOCALE_INFO[locale].ogLocale,
      ...(published
        ? {
            alternateLocale: PUBLISHED_LOCALES.filter((l) => l !== locale).map(
              (l) => LOCALE_INFO[l].ogLocale,
            ),
          }
        : {}),
      siteName: SITE_NAME,
      url,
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
    ["Moodboards et direction artistique", "prepa-prod"],
    ["Storyboards automatisés", "prepa-prod"],
    ["Animatics et prévisualisation", "prepa-prod"],
    ["Décors avant / après", "post-prod"],
    ["Plans vidéo générés par IA", "post-prod"],
    ["Cohérence personnages", "post-prod"],
    ["Lumière et météo", "tournage"],
    ["Uprez HDR 8 vers 32 bits", "post-prod"],
  ] as const;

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
          itemListElement: services.map(([name, stage]) => ({
            "@type": "Offer",
            url: absoluteUrl("/brief"),
            itemOffered: {
              "@type": "Service",
              name,
              url: absoluteUrl(`/parcours/${stage}`),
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
        inLanguage: PUBLISHED_LOCALES.map((locale) => LOCALE_INFO[locale].hreflang),
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** Sérialise du JSON-LD en échappant `<` pour éviter toute fermeture de <script>. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
