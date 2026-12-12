import type { MetadataRoute } from "next";

/**
 * Manifeste web : nom et icône (la loutre seule, sur le fond du logo) quand
 * le site est ajouté à l'écran d'accueil. Icônes générées par
 * /mnt/project-files/brand/scripts/make_brand_assets.cjs.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jenial, studio GenAI cinéma",
    short_name: "Jenial",
    start_url: "/",
    display: "browser",
    background_color: "#062430",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
