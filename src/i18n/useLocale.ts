"use client";

import { useParams } from "next/navigation";
import { asLocaleParam, type Locale } from "./client";

/** Langue de la page courante, dans un composant client. */
export function useLocale(): Locale {
  return asLocaleParam(useParams<{ lang?: string }>()?.lang);
}
