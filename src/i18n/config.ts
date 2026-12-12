/**
 * Langues du site. Le français reste à la racine (aucun préfixe) pour ne pas
 * toucher aux URL déjà indexées ; les autres langues vivent sous /en, /es, /ar.
 *
 * Ajouter une langue : l'ajouter ici + un dictionnaire dans ./dictionaries.
 */

export const LOCALES = ["fr", "en", "es", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";

/**
 * Langues dont les textes sont traduits et relus. Seules celles-ci sont
 * indexées (hreflang, sitemap) et proposées dans le sélecteur en production.
 * Les autres restent consultables (aperçus Vercel) mais en noindex.
 *
 * Surcharge possible sans code : NEXT_PUBLIC_PUBLISHED_LOCALES="fr,en,es".
 */
const PUBLISHED_DEFAULT: Locale[] = ["fr", "en", "es"];

export const PUBLISHED_LOCALES: Locale[] = (() => {
  const raw = process.env.NEXT_PUBLIC_PUBLISHED_LOCALES;
  if (!raw) return PUBLISHED_DEFAULT;
  const list = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s): s is Locale => isLocale(s));
  return list.includes(DEFAULT_LOCALE) ? list : [DEFAULT_LOCALE, ...list];
})();

export interface LocaleInfo {
  /** Nom de la langue dans la langue elle-même (affiché dans le sélecteur). */
  label: string;
  /** Code court affiché dans le menu. */
  short: string;
  /** Valeur hreflang / attribut lang. */
  hreflang: string;
  /** Locale Open Graph. */
  ogLocale: string;
  dir: "ltr" | "rtl";
}

export const LOCALE_INFO: Record<Locale, LocaleInfo> = {
  fr: { label: "Français", short: "FR", hreflang: "fr", ogLocale: "fr_FR", dir: "ltr" },
  en: { label: "English", short: "EN", hreflang: "en", ogLocale: "en_US", dir: "ltr" },
  es: { label: "Español", short: "ES", hreflang: "es", ogLocale: "es_ES", dir: "ltr" },
  // Arabe standard moderne (fuṣḥā) : lisible au Golfe comme au Maroc.
  ar: { label: "العربية", short: "AR", hreflang: "ar", ogLocale: "ar_AR", dir: "rtl" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

export function isPublished(locale: Locale): boolean {
  return PUBLISHED_LOCALES.includes(locale);
}

/**
 * Chemin public d'une page dans une langue.
 * localePath("en", "/manifeste") → "/en/manifeste" ; localePath("fr", "/") → "/".
 * Garde les ancres et query : localePath("ar", "/#process") → "/ar#process".
 */
export function localePath(locale: Locale, path = "/"): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  if (clean === "/") return `/${locale}`;
  if (clean.startsWith("/#") || clean.startsWith("/?")) return `/${locale}${clean.slice(1)}`;
  return `/${locale}${clean}`;
}

/**
 * Retire le préfixe de langue d'un chemin public.
 * "/en/manifeste" → { locale: "en", path: "/manifeste" } ; "/brief" → { fr, "/brief" }.
 */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const seg = pathname.split("/")[1];
  if (isLocale(seg) && seg !== DEFAULT_LOCALE) {
    const rest = pathname.slice(seg.length + 1);
    return { locale: seg, path: rest === "" ? "/" : rest };
  }
  return { locale: DEFAULT_LOCALE, path: pathname || "/" };
}
