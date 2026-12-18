import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import Header from "@/components/Header";
import CTAFinal from "@/components/CTAFinal";

import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { fetchSanity } from "@/sanity/lib/fetch";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";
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


  return (
    <div style={{ background: "var(--abysse)", color: "var(--air)" }}>
      {/* Menu du site (17/12, Charly : remettre le menu sur le manifeste) */}
      <Header />

      <main id="content">
      {/* HERO (17/12, Charly) : l'image Super 8 du manifeste remplace l'ancien
          fond. Affichée entière, sans recadrage ni texte posé dessus, pour
          qu'aucune pancarte ne soit masquée en bureau comme en mobile ; le
          titre est dans l'image ; seul le retour et la baseline sont visibles dessous.
          data-no-zoom : l'image ne s'agrandit pas au clic (MediaLightbox). */}
      <section data-no-zoom style={{ color: "var(--air)" }}>
        <h1 className="sr-only">{t.h1}</h1>
        <figure className="manifeste-hero-img">
          <picture>
            <source media="(max-width: 767px)" srcSet="/manifeste/manifeste-mai-68-super-8-900_v002.webp" type="image/webp" />
            <img
              src="/manifeste/manifeste-mai-68-super-8-4k_v003.webp"
              alt={t.imageAlt}
              width={3840}
              height={2160}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </figure>
        <div className="container-x manifeste-hero-band">
          <Link href={localePath(locale, "/")} aria-label={t.homeAria} className="mono manifeste-back">
            {t.back}
          </Link>
          <div className="manifeste-baseline mono">
            <span>{t.baselineLeft}</span>
            <span aria-hidden="true">↓</span>
            <span>{t.baselineRight}</span>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section
        style={{
          padding: "clamp(24px, 3vw, 44px) 0 clamp(56px, 8vw, 120px)",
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
        .manifeste-hero-img { margin: 0; background: #000; }
        .manifeste-hero-img img { display: block; width: 100%; height: auto; max-height: calc(100vh - 72px); object-fit: contain; margin: 0 auto; }
        .manifeste-hero-band {
          display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center;
          gap: 24px; padding-top: 12px; padding-bottom: 12px;
        }
        .manifeste-baseline {
          display: grid; grid-template-columns: 1fr auto 1fr; gap: 24px; align-items: center;
          font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: rgba(248,251,252,0.9);
        }
        .manifeste-baseline span:last-child { text-align: end; }
        .manifeste-back {
          display: inline-block; padding: 10px 16px; font-size: 12px; letter-spacing: .08em;
          text-transform: uppercase; color: var(--air); background: rgba(10,31,44,0.6);
          border: 1px solid rgba(248,251,252,0.35); backdrop-filter: blur(6px);
        }
        .manifeste-back:hover { background: var(--corail); color: var(--abysse); border-color: var(--corail); }
        @media (max-width: 768px) {
          .manifeste-hero-band { grid-template-columns: 1fr; gap: 10px; }
          .manifeste-back { justify-self: start; }
          .manifeste-baseline { gap: 10px; }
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
