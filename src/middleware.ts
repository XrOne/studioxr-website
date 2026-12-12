import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";

/**
 * Routage des langues.
 * - /en/…, /es/…, /ar/…  → servis tels quels par app/[lang]/…
 * - /fr/…                → 308 vers l'URL sans préfixe (une seule URL par page)
 * - tout le reste (/, /manifeste…) → réécrit en interne vers /fr/… :
 *   les URL françaises déjà indexées ne changent pas.
 * Aucune redirection automatique selon la langue du navigateur : Google
 * doit pouvoir explorer chaque version, et le visiteur choisit dans le menu.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Ni l'API, ni le Studio Sanity, ni les fichiers statiques / générés.
  matcher: [
    "/((?!api|studio|_next|_vercel|opengraph-image|twitter-image|sitemap.xml|robots.txt|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
