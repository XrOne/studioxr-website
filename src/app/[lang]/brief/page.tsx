import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BriefForm from "@/components/BriefForm";
import { fetchSanity } from "@/sanity/lib/fetch";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";
import { FALLBACK_SETTINGS } from "@/lib/content-fallback";
import { resolveBookingUrl } from "@/lib/booking";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: "Démarrer un projet",
    description:
      "Long métrage, série TV, plateforme : storyboard, tournage hybride, SFX, workflow IA. Décrivez votre projet en 2 minutes, proposition sous 48 h ou 30 minutes avec l'équipe Jenial.",
    path: "/brief",
  });
}

interface SanitySettings {
  contactEmail?: string;
  calendlyUrl?: string;
  linkedinUrl?: string;
}

const NEXT_STEPS = [
  ["48 h", "On lit votre brief et on vous envoie une première proposition : approche, budget, planning."],
  ["30 min", "Un appel pour affiner ensemble. On vous dit ce qu'on peut faire, et ce qu'on déconseille."],
  ["Go", "Vous validez, on lance l'étape 02 : la direction artistique."],
] as const;

export default async function BriefPage() {
  const settings = await fetchSanity<SanitySettings>({
    query: SETTINGS_QUERY,
    tags: ["settings"],
  });
  const contactEmail = settings?.contactEmail || FALLBACK_SETTINGS.contactEmail;
  const bookingUrl = resolveBookingUrl(settings?.calendlyUrl);

  return (
    <>
      <a href="#content" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="content" tabIndex={-1} style={{ background: "#fff" }}>
        <section style={{ padding: "96px 0 160px" }}>
          <div className="container-x brief-layout">
            <div>
              <div className="section-eyebrow">
                <span className="mono">ÉTAPE 01 · BRIEF</span>
              </div>
              <h1 className="display section-title" style={{ marginBottom: 24 }}>
                PARLEZ-NOUS
                <br />
                DE VOTRE <em style={{ fontStyle: "normal", color: "var(--corail)" }}>PROJET.</em>
              </h1>
              <p className="section-sub" style={{ marginBottom: 48 }}>
                Six questions, deux minutes. Pas besoin de savoir comment ça
                marche : c&apos;est notre travail.
              </p>
              <BriefForm contactEmail={contactEmail} bookingUrl={bookingUrl} />
            </div>

            <aside className="brief-aside" aria-labelledby="brief-next">
              <h2 id="brief-next" className="mono" style={{ color: "var(--anse)", marginBottom: 24 }}>
                ↳ ET ENSUITE ?
              </h2>
              <ol style={{ listStyle: "none" }}>
                {NEXT_STEPS.map(([k, v]) => (
                  <li key={k} className="brief-aside-step">
                    <span className="display" style={{ fontSize: 32, color: "var(--corail)" }}>
                      {k}
                    </span>
                    <p>{v}</p>
                  </li>
                ))}
              </ol>
              <div className="brief-aside-booking">
                <p style={{ marginBottom: 16 }}>
                  Plutôt en parler de vive voix ?
                </p>
                {bookingUrl ? (
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-btn"
                  >
                    Réserver 30 min
                  </a>
                ) : (
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent("Demande de rendez-vous")}`}
                    className="cta-btn"
                  >
                    Demander un appel
                  </a>
                )}
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer
        contactEmail={contactEmail}
        linkedinUrl={settings?.linkedinUrl}
        calendlyUrl={bookingUrl}
      />
    </>
  );
}
