import Link from "next/link";
import Marquee from "./Marquee";

interface FooterProps {
  contactEmail?: string;
  linkedinUrl?: string;
  calendlyUrl?: string;
}

export default function Footer({
  contactEmail = "contact@jenial.fr",
  linkedinUrl,
  calendlyUrl,
}: FooterProps) {
  // Les liens sociaux ne sont rendus que si une vraie URL est configurée
  // (jamais "#"). Les pages absentes (Équipe, Journal) ne sont pas listées
  // tant qu'elles n'existent pas — pas de href="#" pour préserver la
  // confiance B2B.
  const hasLinkedin = !!linkedinUrl && linkedinUrl !== "#";
  const hasCalendly = !!calendlyUrl && calendlyUrl !== "#";
  return (
    <footer
      style={{
        background: "var(--abysse)",
        color: "rgba(248,251,252,0.65)",
        paddingTop: 64,
      }}
    >
      <div className="container-x">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 48,
            marginBottom: 48,
          }}
          className="footer-grid"
        >
          <div>
            <div
              className="display"
              style={{
                fontSize: 32,
                color: "var(--air)",
                letterSpacing: "0.04em",
              }}
            >
              <img src="/brand/jenial-logo-fond-sombre.svg" alt="Jenial" width={188} height={44} style={{ display: "block", height: 44, width: "auto" }} />
            </div>
            <p style={{ marginTop: 16, fontSize: 14, maxWidth: 320 }}>
              Studio GenAI cinéma. Workflows IA pour la prépa, le tournage
              et la post-prod. Du script au pixel, la vision reste humaine.
            </p>
          </div>
          <div>
            <h5
              className="display"
              style={{
                fontSize: 14,
                color: "var(--air)",
                marginBottom: 20,
                letterSpacing: "0.1em",
              }}
            >
              Studio
            </h5>
            <Link
              href="/manifeste"
              className="footer-link"
              style={footerLinkStyle}
            >
              Manifeste
            </Link>
            <Link
              href="/#pionniers"
              className="footer-link"
              style={footerLinkStyle}
            >
              Héritage XR-ONE
            </Link>
          </div>
          <div>
            <h5
              className="display"
              style={{
                fontSize: 14,
                color: "var(--air)",
                marginBottom: 20,
                letterSpacing: "0.1em",
              }}
            >
              Produits
            </h5>
            <a
              href="https://jenial.app"
              target="_blank"
              rel="noopener noreferrer"
              style={footerLinkStyle}
            >
              Jenial
            </a>
            <a
              href="https://jenial.app/cinemia"
              target="_blank"
              rel="noopener noreferrer"
              style={footerLinkStyle}
            >
              Cinemia
            </a>
            <Link
              href="/#pionniers"
              style={footerLinkStyle}
            >
              Pionniers (R&amp;D XR)
            </Link>
          </div>
          <div>
            <h5
              className="display"
              style={{
                fontSize: 14,
                color: "var(--air)",
                marginBottom: 20,
                letterSpacing: "0.1em",
              }}
            >
              Contact
            </h5>
            <a href={`mailto:${contactEmail}`} style={footerLinkStyle}>
              {contactEmail}
            </a>
            {hasLinkedin && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={footerLinkStyle}
              >
                LinkedIn
              </a>
            )}
            {hasCalendly && (
              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={footerLinkStyle}
              >
                Calendly
              </a>
            )}
          </div>
        </div>

        <div
          style={{
            padding: "24px 0",
            borderTop: "1px solid var(--line-dark)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 12,
          }}
        >
          <span
            className="display"
            style={{
              fontSize: 14,
              color: "var(--air)",
              letterSpacing: "0.06em",
            }}
          >
            © 2026 · STUDIO JENIAL · HÉRITAGE XR-ONE DEPUIS 2014
          </span>
          <div style={{ display: "flex", gap: 24 }}>
            <Link href="/mentions-legales" style={footerSmallStyle}>
              Mentions
            </Link>
            <Link href="/confidentialite" style={footerSmallStyle}>
              RGPD
            </Link>
            <Link href="/cgu" style={footerSmallStyle}>
              CGU
            </Link>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 48 }}>
        <Marquee
          items={[
            "Pionniers depuis 2014",
            "L'IA n'écrit pas l'histoire",
            "Le récit reste roi",
            "Plus juste. Plus humain.",
          ]}
        />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  );
}

const footerLinkStyle: React.CSSProperties = {
  display: "block",
  color: "rgba(248,251,252,0.6)",
  fontSize: 14,
  padding: "6px 0",
  transition: "color .2s",
};

const footerSmallStyle: React.CSSProperties = {
  color: "rgba(248,251,252,0.6)",
};
