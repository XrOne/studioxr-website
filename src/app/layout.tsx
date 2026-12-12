import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Polices hébergées dans le site : sous-ensemble latin, fichiers identiques à
// ceux que servait Google Fonts (voir src/app/fonts/README.md). Le build ne
// télécharge plus rien chez Google, il ne peut donc plus échouer quand Google
// Fonts répond mal (cause des builds Vercel en échec). Les graisses sont
// déclarées une par une, comme le faisait Google, pour garder le même rendu.
const anton = localFont({
  src: [{ path: "./fonts/anton-latin-400.woff2", weight: "400", style: "normal" }],
  display: "swap",
  variable: "--font-anton",
});

// next/font exige des valeurs écrites en toutes lettres (pas de .map ni de constante).
const inter = localFont({
  src: [
    { path: "./fonts/inter-latin-var.woff2", weight: "300", style: "normal" },
    { path: "./fonts/inter-latin-var.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-latin-var.woff2", weight: "500", style: "normal" },
    { path: "./fonts/inter-latin-var.woff2", weight: "600", style: "normal" },
    { path: "./fonts/inter-latin-var.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});

const jetbrains = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin-var.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin-var.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-jetbrains",
});

import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION } from "@/lib/seo";

// L'image OG/Twitter est générée par src/app/opengraph-image.tsx
// (convention Next.js). Le <meta property="og:image"> est câblé
// automatiquement, et X retombe sur og:image faute de twitter:image.

export const metadata: Metadata = {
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
    locale: "fr_FR",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${anton.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
