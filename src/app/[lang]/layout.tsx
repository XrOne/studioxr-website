import type { Metadata } from "next";
import {
  Anton,
  IBM_Plex_Sans_Arabic,
  Inter,
  JetBrains_Mono,
  Noto_Kufi_Arabic,
} from "next/font/google";
import "../globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains",
});

// Arabe : Inter et Anton n'ont pas de glyphes arabes. IBM Plex Sans Arabic
// (texte) et Noto Kufi Arabic (titres) ; preload désactivé pour que seules
// les pages /ar téléchargent ces fichiers.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  variable: "--font-arabic",
});

const kufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["600", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-arabic-display",
});

import { SITE_URL, SITE_NAME, asLocale } from "@/lib/seo";
import { LOCALES, LOCALE_INFO, getDictionary } from "@/i18n";
import LocaleDraftNotice from "@/components/LocaleDraftNotice";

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
      </body>
    </html>
  );
}
