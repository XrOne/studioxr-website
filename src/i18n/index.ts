import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/fr";
import fr from "./dictionaries/fr";
import en from "./dictionaries/en";
import es from "./dictionaries/es";
import ar from "./dictionaries/ar";

export type { Dictionary };
export * from "./config";

// Dictionnaires petits et statiques : import direct (utilisables côté
// serveur comme côté client, sans chargement asynchrone).
const DICTIONARIES: Record<Locale, Dictionary> = { fr, en, es, ar };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? fr;
}
