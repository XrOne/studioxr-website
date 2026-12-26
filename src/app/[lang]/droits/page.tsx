import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, asLocale } from "@/lib/seo";
import { localePath } from "@/i18n/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * /droits — Droits et garanties.
 * Ne contient QUE des engagements déjà publiés (manifeste, lignes rouges)
 * ou confirmés par Charly. Toute nouvelle garantie (cession, assurance,
 * règlement européen sur l'IA) doit être validée avant d'être ajoutée ici.
 * Texte en français dans toutes les langues pour l'instant (comme les
 * pages légales), traduction à faire une fois le texte validé.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: "Droits et garanties",
    description:
      "Vos rushes restent à vous, chaque plan IA est tracé et déclaré. Les engagements de Studio Jenial sur les droits, pour les productions de films et de séries.",
    path: "/droits",
  });
}

const GARANTIES: { q: string; titre: string; texte: string }[] = [
  {
    q: "Nos rushes et nos documents ?",
    titre: "Ils restent à vous.",
    texte:
      "Aucun modèle n'est entraîné sur vos rushes sans votre accord écrit, et seulement pour votre film.",
  },
  {
    q: "Les visages des comédiens ?",
    titre: "Pas de deepfake.",
    texte:
      "Aucun visage généré pour incarner une personne réelle sans son accord écrit.",
  },
  {
    q: "Comment savoir d'où vient un plan ?",
    titre: "Chaque plan est tracé.",
    texte:
      "On documente les modèles, les prompts et les versions de chaque plan. Vous savez d'où vient chaque pixel.",
  },
  {
    q: "Faut-il déclarer les plans IA ?",
    titre: "On les déclare.",
    texte:
      "Si un plan est fait avec l'IA, on l'indique. Vos crédits restent honnêtes.",
  },
  {
    q: "Risque de copier un artiste ?",
    titre: "Pas de style volé.",
    texte:
      "Pas de prompt qui imite un artiste vivant identifiable. Le style se construit avec vous, il ne se copie pas.",
  },
  {
    q: "Et si un plan doit être tourné ?",
    titre: "On vous le dit.",
    texte:
      "Si un plan exige un vrai tournage, c'est un vrai tournage. L'IA complète le réel, elle ne le remplace pas.",
  },
];

export default async function DroitsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = asLocale((await params).lang);
  const lp = (p: string) => localePath(locale, p);

  return (
    <>
      <a href="#content" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="content" tabIndex={-1} style={{ background: "var(--air)" }}>
        <section style={{ padding: "120px 0 56px" }}>
          <div className="container-x" style={{ maxWidth: 960 }}>
            <span className="mono" style={{ color: "var(--lagon-text)" }}>
              <span aria-hidden="true">↳ </span>DROITS ET GARANTIES
            </span>
            <h1
              className="display"
              style={{
                fontSize: "clamp(48px, 7vw, 88px)",
                lineHeight: 0.95,
                margin: "16px 0 32px",
                color: "var(--fg)",
              }}
            >
              VOS PLANS.
              <br />
              VOS DROITS.
            </h1>
            <p style={leadStyle}>
              Le studio IA des productions de films et de séries. On complète
              votre tournage, on ne le remplace pas.
            </p>
          </div>
        </section>

        <section style={{ padding: "0 0 56px" }}>
          <div className="container-x" style={{ maxWidth: 960 }}>
            <h2 style={h2Style}>Né sur une série hybride.</h2>
            <p style={proseStyle}>
              Avant Jenial, notre fondateur a fabriqué des plans IA pour une
              série TV en tournage hybride. Il y a vu ce qui manquait au
              pipeline. Jenial a été créé pour ça : une méthode et des outils
              construits pour les vraies contraintes d&apos;une production.
            </p>
          </div>
        </section>

        <section style={{ padding: "0 0 96px" }}>
          <div className="container-x" style={{ maxWidth: 960 }}>
            <h2 style={h2Style}>Ce qu&apos;on garantit.</h2>
            <ul style={gridStyle}>
              {GARANTIES.map((g) => (
                <li key={g.titre} style={cardStyle}>
                  <span className="mono" style={questionStyle}>
                    {g.q}
                  </span>
                  <strong style={cardTitleStyle}>{g.titre}</strong>
                  <span style={cardTextStyle}>{g.texte}</span>
                </li>
              ))}
            </ul>
            <p style={{ ...proseStyle, marginTop: 40 }}>
              Une question sur les droits de votre projet ?{" "}
              <Link href={lp("/brief")} style={linkStyle}>
                Parlons-en dans votre brief
              </Link>
              . Nos principes complets sont dans le{" "}
              <Link href={lp("/manifeste")} style={linkStyle}>
                manifeste
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

const leadStyle: React.CSSProperties = {
  fontSize: "clamp(20px, 2.4vw, 28px)",
  lineHeight: 1.35,
  color: "var(--fg)",
  maxWidth: 720,
  margin: 0,
};

const proseStyle: React.CSSProperties = {
  fontSize: 17,
  lineHeight: 1.65,
  color: "var(--fg)",
  maxWidth: 720,
  margin: 0,
};

const h2Style: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 600,
  letterSpacing: "0.02em",
  margin: "0 0 16px",
  color: "var(--fg)",
};

const gridStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: 16,
};

const cardStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 8,
  padding: "24px 22px",
  border: "1px solid rgba(10,31,44,0.12)",
  borderRadius: 12,
  background: "#fff",
};

const questionStyle: React.CSSProperties = {
  fontSize: 12,
  color: "var(--lagon-text)",
};

const cardTitleStyle: React.CSSProperties = {
  fontSize: 20,
  color: "var(--fg)",
};

const cardTextStyle: React.CSSProperties = {
  fontSize: 15,
  lineHeight: 1.55,
  color: "var(--fg)",
};

const linkStyle: React.CSSProperties = {
  color: "var(--lagon-text)",
  textDecoration: "underline",
};
