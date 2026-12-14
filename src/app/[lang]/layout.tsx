import type { Metadata } from "next";
import localFont from "next/font/local";
import "../globals.css";

// Polices hébergées dans le site (src/app/fonts/README.md) : le build ne
// télécharge rien chez Google Fonts. Graisses écrites en toutes lettres
// (next/font refuse les expressions).
const anton = localFont({
  src: [{ path: "../fonts/anton-latin-400.woff2", weight: "400", style: "normal" }],
  display: "swap",
  variable: "--font-anton",
});

const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-var.woff2", weight: "300", style: "normal" },
    { path: "../fonts/inter-latin-var.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-var.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-latin-var.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-latin-var.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = localFont({
  src: [
    { path: "../fonts/jetbrains-mono-latin-var.woff2", weight: "400", style: "normal" },
    { path: "../fonts/jetbrains-mono-latin-var.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-jetbrains",
});

// Arabe : Inter et Anton n'ont pas de glyphes arabes. IBM Plex Sans Arabic
// (texte) et Noto Kufi Arabic (titres), sous-ensemble arabe ; preload
// désactivé pour que seules les pages /ar téléchargent ces fichiers.
const plexArabic = localFont({
  src: [
    { path: "../fonts/ibm-plex-sans-arabic-arabic-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/ibm-plex-sans-arabic-arabic-700.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-arabic",
});

const kufiArabic = localFont({
  src: [
    { path: "../fonts/noto-kufi-arabic-arabic-var.woff2", weight: "600", style: "normal" },
    { path: "../fonts/noto-kufi-arabic-arabic-var.woff2", weight: "700", style: "normal" },
    { path: "../fonts/noto-kufi-arabic-arabic-var.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-arabic-display",
});

import { SITE_URL, SITE_NAME, asLocale } from "@/lib/seo";
import { LOCALES, LOCALE_INFO, getDictionary } from "@/i18n";
import LocaleDraftNotice from "@/components/LocaleDraftNotice";
import MediaLightbox from "@/components/MediaLightbox";

// Les 4 langues sont pré-générées ; toute autre valeur de [lang] → 404.
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}
export const dynamicParams = false;

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

// L'image OG/Twitter est générée par src/app/opengraph-image.tsx
// (convention Next.js). Le <meta property="og:image"> est câblé
// automatiquement, et X retombe sur og:image faute de twitter:image.

export async function generateMetadata({
  params,
}: Omit<LayoutProps, "children">): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  const { seo } = getDictionary(locale);
  const DEFAULT_TITLE = seo.title;
  const DEFAULT_DESCRIPTION = seo.description;
  return {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s · Jenial",
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "GenAI cinéma",
    "IA cinéma",
    "production augmentée",
    "prépa prod",
    "production hybride",
    "post prod",
    "étalonnage HDR",
    "Jenial",
    "Cinemia",
    "studio audiovisuel",
  ],
  authors: [{ name: SITE_NAME }],
  // Pas de canonical global : chaque page déclare le sien (via pageMetadata),
  // sinon toutes les pages hériteraient du canonical de l'accueil.
  openGraph: {
    type: "website",
    locale: LOCALE_INFO[locale].ogLocale,
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
  };
}

/**
 * Arabe : la police latine reste en tête (logo JENIAL, noms de marque,
 * chiffres) et les lettres arabes passent à la police arabe. On retire le
 * « fallback » métrique de next/font (Arial, qui a des glyphes arabes et
 * les capterait avant la police arabe).
 */
function arabicFontStack(): React.CSSProperties {
  const first = (family: string) => family.split(",")[0].trim();
  return {
    ["--font-anton" as string]: `${first(anton.style.fontFamily)}, ${kufiArabic.style.fontFamily}`,
    ["--font-inter" as string]: `${first(inter.style.fontFamily)}, ${plexArabic.style.fontFamily}`,
    // Étiquettes « mono » : chiffres et latin en JetBrains, l'arabe en Plex.
    ["--font-jetbrains" as string]: `${first(jetbrains.style.fontFamily)}, ${plexArabic.style.fontFamily}`,
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const locale = asLocale((await params).lang);
  const info = LOCALE_INFO[locale];
  const fonts = [anton, inter, jetbrains].map((f) => f.variable).join(" ");
  return (
    <html
      lang={info.hreflang}
      dir={info.dir}
      className={fonts}
      style={locale === "ar" ? arabicFontStack() : undefined}
    >
      <body>
        <LocaleDraftNotice locale={locale} />
        {children}
        {/* Agrandissement au clic des clips et des vignettes, pour tout le site. */}
        <MediaLightbox locale={locale} />
      </body>
    </html>
  );
}
