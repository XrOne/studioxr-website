import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BriefForm from "@/components/BriefForm";
import { fetchSanity } from "@/sanity/lib/fetch";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";
import { FALLBACK_SETTINGS } from "@/lib/content-fallback";
import { resolveBookingUrl } from "@/lib/booking";
import { getDictionary } from "@/i18n";
import { BRIEF_PAGE_COPY } from "@/i18n/content/brief";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: BRIEF_PAGE_COPY[locale].title,
    description: BRIEF_PAGE_COPY[locale].description,
    path: "/brief",
  });
}

interface SanitySettings {
  contactEmail?: string;
  calendlyUrl?: string;
  linkedinUrl?: string;
}

export default async function BriefPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = asLocale((await params).lang);
  const t = BRIEF_PAGE_COPY[locale];
  const dict = getDictionary(locale);
  const settings = await fetchSanity<SanitySettings>({
    query: SETTINGS_QUERY,
    tags: ["settings"],
  });
  const contactEmail = settings?.contactEmail || FALLBACK_SETTINGS.contactEmail;
  const bookingUrl = resolveBookingUrl(settings?.calendlyUrl);

  return (
    <>
      <a href="#content" className="skip-link">
        {dict.a11y.skipToContent}
      </a>
      <Header />
      <main id="content" tabIndex={-1} style={{ background: "#fff" }}>
        <section style={{ padding: "96px 0 160px" }}>
          <div className="container-x brief-layout">
            <div>
              <div className="section-eyebrow">
                <span className="mono">{t.eyebrow}</span>
              </div>
              <h1 className="display section-title" style={{ marginBottom: 24 }}>
                {t.h1a}
                <br />
                {t.h1b} <em style={{ fontStyle: "normal", color: "var(--corail)" }}>{t.h1accent}</em>
              </h1>
              <p className="section-sub" style={{ marginBottom: 48 }}>
                {t.sub}
              </p>
              <BriefForm contactEmail={contactEmail} bookingUrl={bookingUrl} />
            </div>

            <aside className="brief-aside" aria-labelledby="brief-next">
              <h2 id="brief-next" className="mono" style={{ color: "var(--anse)", marginBottom: 24 }}>
                {t.nextTitle}
              </h2>
              <ol style={{ listStyle: "none" }}>
                {t.steps.map(([k, v]) => (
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
                  {t.talk}
                </p>
                {bookingUrl ? (
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-btn"
                  >
                    {t.book}
                  </a>
                ) : (
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(t.requestCallSubject)}`}
                    className="cta-btn"
                  >
                    {t.requestCall}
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
