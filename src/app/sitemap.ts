import type { MetadataRoute } from "next";
import { absoluteUrl, languageAlternates } from "@/lib/seo";
import { PUBLISHED_LOCALES, localePath } from "@/i18n/config";

type Entry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

// Pages publiques indexables. /studio et /api sont exclues (cf. robots.ts).
const ROUTES: Entry[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/brief", changeFrequency: "monthly", priority: 0.9 },
  { path: "/manifeste", changeFrequency: "monthly", priority: 0.8 },
  { path: "/droits", changeFrequency: "monthly", priority: 0.7 },
  { path: "/parcours/prepa-prod", changeFrequency: "monthly", priority: 0.8 },
  { path: "/parcours/tournage", changeFrequency: "monthly", priority: 0.8 },
  { path: "/parcours/post-prod", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mentions-legales", changeFrequency: "yearly", priority: 0.2 },
  { path: "/confidentialite", changeFrequency: "yearly", priority: 0.2 },
  { path: "/cgu", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  // Une entrée par page et par langue publiée, chacune avec ses hreflang.
  return ROUTES.flatMap(({ path, changeFrequency, priority }) => {
    const alternates = languageAlternates(path);
    const languages = alternates
      ? Object.fromEntries(
          Object.entries(alternates).map(([k, v]) => [k, absoluteUrl(v)]),
        )
      : undefined;
    return PUBLISHED_LOCALES.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified: now,
      changeFrequency,
      priority,
      ...(languages ? { alternates: { languages } } : {}),
    }));
  });
}
