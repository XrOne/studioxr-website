/**
 * Point d'entrée utilisable dans les composants client (pas d'accès
 * serveur) : config + dictionnaires + helper pour useParams().
 */
import { DEFAULT_LOCALE, isLocale, type Locale } from "./config";

export * from "./index";

/** Paramètre [lang] lu via useParams() → Locale (français par défaut). */
export function asLocaleParam(value: string | string[] | undefined): Locale {
  const v = Array.isArray(value) ? value[0] : value;
  return isLocale(v) ? v : DEFAULT_LOCALE;
}
