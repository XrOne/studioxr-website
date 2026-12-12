import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Studio · Sanity",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/**
 * Le Studio Sanity a son propre layout racine (html/body), séparé du site
 * multilingue (app/[lang]/layout.tsx) : pas de Header/Footer marketing,
 * styles gérés par sanity/next-sanity.
 */
export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
