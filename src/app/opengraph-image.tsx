import { ImageResponse } from "next/og";

// Convention Next.js : ce fichier génère automatiquement le PNG OG du site.
// Next câble seul le <meta property="og:image"> dans le <head>, donc aucune
// référence explicite n'est nécessaire dans layout.tsx. X/Twitter retombe
// sur og:image en l'absence de twitter:image.

export const alt =
  "Studio Jenial — GenAI cinéma, du script au pixel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundImage: "linear-gradient(180deg, #0A1F2C 0%, #061421 100%)",
          padding: "100px 80px 60px",
          color: "#F8FBFC",
        }}
      >
        {/* Eyebrow : filet lagon + label en haut */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 100, height: 2, background: "#5EC8D6" }} />
          <div
            style={{
              fontSize: 22,
              color: "#5EC8D6",
              letterSpacing: 5,
              textTransform: "uppercase",
            }}
          >
            Studio Jenial
          </div>
        </div>

        {/* Wordmark : JEN[IA]L, IA en corail */}
        <div
          style={{
            marginTop: 90,
            fontSize: 220,
            letterSpacing: 4,
            display: "flex",
            lineHeight: 1,
          }}
        >
          <span>JEN</span>
          <span style={{ color: "#FF8A65" }}>IA</span>
          <span>L</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 28,
            fontSize: 44,
            color: "rgba(248, 251, 252, 0.78)",
          }}
        >
          GenAI cinéma — du script au pixel.
        </div>

        {/* Pousse la baseline en bas du cadre */}
        <div style={{ flex: 1 }} />

        {/* Filet bas */}
        <div
          style={{
            width: "100%",
            height: 1,
            background: "rgba(248, 251, 252, 0.16)",
          }}
        />

        {/* Meta bas-de-cadre */}
        <div
          style={{
            marginTop: 24,
            fontSize: 20,
            color: "rgba(248, 251, 252, 0.55)",
            letterSpacing: 5,
            textTransform: "uppercase",
          }}
        >
          studio.jenial.fr · de Cannes à Paris · 11 ans
        </div>
      </div>
    ),
    { ...size },
  );
}
