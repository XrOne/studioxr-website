import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/Marquee";
import Header from "@/components/Header";
import CTAFinal from "@/components/CTAFinal";

import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { fetchSanity } from "@/sanity/lib/fetch";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import {
  FALLBACK_ENGAGEMENTS,
  type EngagementFallback,
} from "@/lib/content-fallback";
import { resolveBookingUrl } from "@/lib/booking";
import { localePath } from "@/i18n/config";
import { MANIFESTE_COPY, type Para } from "@/i18n/content/manifeste";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: MANIFESTE_COPY[locale].metaTitle,
    description: MANIFESTE_COPY[locale].metaDescription,
    path: "/manifeste",
  });
}

interface SanityManifestoVideo {
  isEnabled?: boolean;
  title?: string;
  source?: "sanityFile" | "externalUrl";
  fileUrl?: string;
  externalUrl?: string;
  poster?: SanityImageSource;
  fallbackImage?: SanityImageSource;
  mobileImage?: SanityImageSource;
  caption?: string;
}

interface SanitySettings {
  contactEmail?: string;
  calendlyUrl?: string;
  engagements?: { number?: string; title?: string; description?: string }[];
  manifestoVideo?: SanityManifestoVideo;
}

/** Paragraphe du manifeste : segments simples et passages en exergue. */
function Paragraph({ para }: { para: Para }) {
  return (
    <p style={para.quote ? quoteStyle : paragraphStyle}>
      {para.parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <strong key={i} style={strongStyle}>
            {part.b}
          </strong>
        )
      )}
    </p>
  );
}

export default async function ManifestePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = asLocale((await params).lang);
  const t = MANIFESTE_COPY[locale];
  const settings = await fetchSanity<SanitySettings>({
    query: SETTINGS_QUERY,
    tags: ["settings"],
  });

  // Sanity est en français : les autres langues affichent leur traduction.
  const engagements: EngagementFallback[] = t.engagements
    ? t.engagements
    : settings?.engagements && settings.engagements.length > 0
      ? settings.engagements.map((e, i) => ({
          number: e.number || String(i + 1).padStart(2, "0"),
          title: e.title || "",
          description: e.description || "",
        }))
      : FALLBACK_ENGAGEMENTS;

  const contactEmail = settings?.contactEmail || "contact@jenial.fr";

  const manifestoVideo = settings?.manifestoVideo;
  const manifestoEnabled = manifestoVideo?.isEnabled === true;
  const manifestoVideoUrl =
    manifestoVideo?.source === "externalUrl"
      ? manifestoVideo.externalUrl
      : manifestoVideo?.fileUrl;
  const manifestoPosterUrl = manifestoVideo?.poster
    ? urlFor(manifestoVideo.poster).width(1600).url()
    : undefined;
  const manifestoFallbackImageUrl = manifestoVideo?.fallbackImage
    ? urlFor(manifestoVideo.fallbackImage).width(2000).url()
    : undefined;
  const manifestoMobileImageUrl = manifestoVideo?.mobileImage
    ? urlFor(manifestoVideo.mobileImage).width(1200).url()
    : undefined;
  // Média de fond du hero : priorité vidéo, sinon image de repli.
  const heroVideoUrl = manifestoEnabled ? manifestoVideoUrl : undefined;
  const heroImageUrl =
    manifestoEnabled && !heroVideoUrl ? manifestoFallbackImageUrl : undefined;
  // Image mobile dédiée : remplace la couche desktop sur smartphone (<768px).
  const heroMobileImageUrl = manifestoEnabled
    ? manifestoMobileImageUrl
    : undefined;

  return (
    <div style={{ background: "var(--abysse)", color: "var(--air)" }}>
      {/* Menu du site (17/12, Charly : remettre le menu sur le manifeste) */}
      <Header />

      <main id="content">
      {/* HERO — pattern affiche cinéma : image dominante, titre assumé.
          data-no-zoom : le fond du hero ne s'agrandit pas au clic (MediaLightbox). */}
      <section
        data-no-zoom
        style={{
          position: "relative",
          minHeight: "calc(100vh - 72px)",
          overflow: "hidden",
          color: "var(--air)",
        }}
      >
        {/* Retour à l'accueil, bien visible */}
        <Link
          href={localePath(locale, "/")}
          aria-label={t.homeAria}
          className="mono manifeste-back"
        >
          {t.back}
        </Link>
        {/* 1. BACKGROUND MEDIA Sanity-driven — couche desktop/tablette */}
        {heroVideoUrl ? (
          <video
            aria-hidden="true"
            className={
              heroMobileImageUrl
                ? "hero-bg-desktop hero-bg-desktop--hide"
                : "hero-bg-desktop"
            }
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={manifestoPosterUrl}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 40%",
              zIndex: 0,
            }}
          >
            <source src={heroVideoUrl} />
          </video>
        ) : heroImageUrl ? (
          <Image
            className={
              heroMobileImageUrl
                ? "hero-bg-desktop hero-bg-desktop--hide"
                : "hero-bg-desktop"
            }
            src={heroImageUrl}
            alt=""
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 40%",
              zIndex: 0,
            }}
          />
        ) : (
          /* Sans média Sanity : une image réelle de nos films, assombrie pour le titre */
          <>
            <Image
              src="/films/hero-v2.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "center 30%", zIndex: 0 }}
            />
            <div
              aria-hidden="true"
              style={{ position: "absolute", inset: 0, zIndex: 0, background: "rgba(10,31,44,0.55)" }}
            />
          </>
        )}

        {/* 1b. Couche mobile dédiée — affichée < 768px uniquement si configurée */}
        {heroMobileImageUrl && (
          <Image
            className="hero-bg-mobile"
            src={heroMobileImageUrl}
            alt=""
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center center",
              zIndex: 0,
            }}
          />
        )}

        {/* 2. OVERLAY — quasi-invisible, fondu uniquement tiers bas */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, transparent 0%, transparent 65%, rgba(10,31,44,0.20) 80%, rgba(10,31,44,0.55) 100%)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        {/* 3. TITRE — énorme, déborde, ancré bas */}
        <h1
          className="display hero-title"
          style={{
            position: "absolute",
            bottom: 80,
            left: 0,
            right: 0,
            padding: "0 24px",
            margin: 0,
            fontSize: "clamp(80px, 18vw, 280px)",
            lineHeight: 0.85,
            letterSpacing: "-0.02em",
            color: "var(--air)",
            whiteSpace: "nowrap",
            overflow: "visible",
            zIndex: 2,
          }}
        >
          {t.h1}
        </h1>

        {/* 4. BASELINE MONO — 3 cols sous fine ligne */}
        <div
          style={{
            position: "absolute",
            bottom: 24,
            left: 24,
            right: 24,
            zIndex: 2,
          }}
        >
          <div
            aria-hidden="true"
            style={{
              height: 1,
              background: "rgba(248,251,252,0.18)",
              marginBottom: 16,
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 24,
            }}
          >
            <span
              className="mono"
              style={{
                color: "rgba(248,251,252,0.9)",
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              {t.baselineLeft}
            </span>
            <span
              className="mono"
              aria-hidden="true"
              style={{
                color: "rgba(248,251,252,0.6)",
                fontSize: 14,
              }}
            >
              ↓
            </span>
            <span
              className="mono"
              style={{
                color: "rgba(248,251,252,0.9)",
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textAlign: "end",
              }}
            >
              {t.baselineRight}
            </span>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section
        style={{
          padding: "200px 0",
          textAlign: "center",
          borderBlock: "1px solid var(--line-dark)",
        }}
      >
        <div className="container-x">
          <h2
            className="display"
            style={{
              fontSize: "clamp(48px, 9vw, 140px)",
              color: "var(--air)",
              marginBottom: 48,
              lineHeight: 0.95,
            }}
          >
            {t.statement.l1}
            <br />
            {t.statement.l2}{" "}
            <em style={{ fontStyle: "normal", color: "var(--corail)" }}>
              {t.statement.accent}
            </em>
            <br />
            {t.statement.l3}
            <br />
            {t.statement.l4}
          </h2>
          {/* Image choisie par Charly (17/12) : aucune incrustation de texte,
              image entière (pas de recadrage) pour qu'aucune pancarte ne soit coupée. */}
          <figure className="manifeste-still">
            <picture>
              <source media="(max-width: 767px)" srcSet="/manifeste/manifeste-mai-68-super-8-900_v001.webp" type="image/webp" />
              <img
                src="/manifeste/manifeste-mai-68-super-8_v001.webp"
                alt={t.imageAlt}
                width={1672}
                height={941}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>
        </div>
      </section>

      {/* MANIFESTE BODY */}
      <section
        style={{
          padding: "160px 0",
          background: "var(--air)",
          color: "var(--fg)",
        }}
      >
        <div className="container-x">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr",
              gap: 96,
              alignItems: "start",
            }}
            className="manifeste-grid"
          >
            <h2
              className="display"
              style={{
                fontSize: "clamp(48px, 7vw, 96px)",
                color: "var(--fg)",
                position: "sticky",
                top: 120,
              }}
            >
              {t.believeA}
              <br />
              {t.believeB}
            </h2>
            <div className="manifeste-text">
              {t.body.map((para, k) => (
                <Paragraph key={k} para={para} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* POSITION */}
      <section
        style={{
          padding: "160px 0",
          background: "var(--abysse)",
          color: "var(--air)",
        }}
      >
        <div className="container-x">
          <div className="section-eyebrow dark">
            <span className="mono">{t.positionEyebrow}</span>
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(40px, 6vw, 80px)",
              maxWidth: 920,
              marginBottom: 32,
            }}
          >
            {t.positionA}
            <br />
            {t.positionB}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 1,
              background: "var(--line-dark)",
              marginTop: 64,
              border: "1px solid var(--line-dark)",
            }}
            className="position-grid"
          >
            <div style={posCol}>
              <h3
                className="display"
                style={{
                  fontSize: 32,
                  color: "var(--air)",
                  marginBottom: 32,
                  letterSpacing: "0.02em",
                }}
              >
                {t.changes.pre}{" "}
                <span style={{ color: "var(--anse)" }}>
                  {t.changes.accent}
                </span>{" "}
                {t.changes.post}
              </h3>
              <ul style={posListStyle}>
                {t.changes.items.map((line, i) => (
                  <li key={i} style={posListItemStyle}>
                    <span style={posIndexStyle} aria-hidden="true">
                      —
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={posCol}>
              <h3
                className="display"
                style={{
                  fontSize: 32,
                  color: "var(--air)",
                  marginBottom: 32,
                  letterSpacing: "0.02em",
                }}
              >
                {t.commits.pre}{" "}
                <span style={{ color: "var(--corail)" }}>{t.commits.accent}</span>{" "}
                {t.commits.post}
              </h3>
              <ul style={posListStyle}>
                {t.commits.items.map((line, i) => (
                  <li key={i} style={posListItemStyle}>
                    <span style={posIndexStyle} aria-hidden="true">
                      —
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section
        style={{
          padding: "160px 0",
          background: "var(--air)",
          color: "var(--fg)",
        }}
      >
        <div className="container-x">
          <div className="section-eyebrow">
            <span className="mono">{t.redEyebrow}</span>
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(40px, 6vw, 80px)",
              maxWidth: 920,
              color: "var(--fg)",
              marginBottom: 32,
            }}
          >
            {t.redA}
            <br />
            {t.redB}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
              gap: 1,
              background: "rgba(10,31,44,0.08)",
              border: "1px solid rgba(10,31,44,0.08)",
              marginTop: 64,
            }}
          >
            {engagements.map((e) => (
              <div
                key={e.number}
                style={{ padding: "48px 40px", background: "#fff" }}
              >
                <h4
                  className="display"
                  style={{
                    fontSize: 24,
                    marginBottom: 16,
                    letterSpacing: "0.02em",
                  }}
                >
                  {e.title}
                </h4>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: 15,
                    lineHeight: 1.55,
                  }}
                >
                  {e.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAFinal
        contactEmail={contactEmail}
        bookingUrl={resolveBookingUrl(settings?.calendlyUrl)}
        variant="dark"
        locale={locale}
      />

      <Marquee items={t.marquee} />
      </main>

      <style>{`
        /* Hero /manifeste — couche mobile dédiée (cf. champ Sanity mobileImage) */
        .hero-bg-mobile { display: none; }
        @media (max-width: 767px) {
          .hero-bg-mobile { display: block !important; }
          .hero-bg-desktop--hide { display: none !important; }
          /* Si pas d'image mobile dédiée : crop plus sûr du visuel desktop */
          .hero-bg-desktop { object-position: center 35% !important; }
          .hero-title {
            font-size: clamp(64px, 22vw, 112px) !important;
            bottom: 64px !important;
            padding: 0 16px !important;
          }
        }
        .manifeste-back {
          position: absolute; top: 24px; inset-inline-start: 24px; z-index: 3;
          display: inline-block; padding: 10px 16px; font-size: 12px; letter-spacing: .08em;
          text-transform: uppercase; color: var(--air); background: rgba(10,31,44,0.6);
          border: 1px solid rgba(248,251,252,0.35); backdrop-filter: blur(6px);
        }
        .manifeste-back:hover { background: var(--corail); color: var(--abysse); border-color: var(--corail); }
        .manifeste-still { margin: 64px auto 0; max-width: 1200px; }
        .manifeste-still img { display: block; width: 100%; height: auto; }
        @media (max-width: 767px) {
          .manifeste-still { margin-top: 40px; }
        }
        @media (max-width: 768px) {
          .manifeste-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .manifeste-grid h2.display { position: static !important; }
          .position-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const paragraphStyle: React.CSSProperties = {
  fontSize: 20,
  lineHeight: 1.55,
  marginBottom: 32,
  color: "var(--fg)",
};

const strongStyle: React.CSSProperties = {
  fontFamily: "var(--font-anton), Anton, sans-serif",
  fontWeight: 400,
  letterSpacing: "0.02em",
  textTransform: "uppercase",
  color: "var(--lagon)",
  fontSize: "1.1em",
};

const quoteStyle: React.CSSProperties = {
  fontFamily: "var(--font-anton), Anton, sans-serif",
  fontSize: 36,
  textTransform: "uppercase",
  letterSpacing: "0.02em",
  color: "var(--lagon)",
  lineHeight: 1.1,
  margin: "48px 0",
  paddingInlineStart: 24,
  borderInlineStart: "3px solid var(--corail)",
};

const posCol: React.CSSProperties = {
  padding: "48px 40px",
  background: "var(--abysse)",
};

const posListStyle: React.CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: 0,
};

const posListItemStyle: React.CSSProperties = {
  padding: "20px 0",
  borderTop: "1px solid rgba(94,200,214,0.12)",
  fontSize: 16,
  lineHeight: 1.5,
  display: "flex",
  gap: 16,
};

const posIndexStyle: React.CSSProperties = {
  fontFamily: "var(--font-jetbrains), JetBrains Mono, monospace",
  fontSize: 13,
  color: "var(--anse)",
  minWidth: 36,
  paddingTop: 2,
};
