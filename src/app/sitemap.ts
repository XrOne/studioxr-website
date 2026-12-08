import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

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
  { path: "/parcours/prepa-prod", changeFrequency: "monthly", priority: 0.8 },
  { path: "/parcours/tournage", changeFrequency: "monthly", priority: 0.8 },
  { path: "/parcours/post-prod", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mentions-legales", changeFrequency: "yearly", priority: 0.2 },
  { path: "/confidentialite", changeFrequency: "yearly", priority: 0.2 },
  { path: "/cgu", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
