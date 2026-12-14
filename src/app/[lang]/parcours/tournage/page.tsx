import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import WeatherComparison from "@/components/WeatherComparison";
import Link from "next/link";
import { Offers } from "@/components/Offers";
import { localePath } from "@/i18n/config";
import { TOURNAGE_COPY } from "@/i18n/content/parcours/tournage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: TOURNAGE_COPY[locale].metaTitle,
    description: TOURNAGE_COPY[locale].metaDescription,
    path: "/parcours/tournage",
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const t = TOURNAGE_COPY[locale];
  const lp = (path: string) => localePath(locale, path);
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-18.jpg" alt="" /><div className="wrap">
        <p className="context">{t.context}</p><h1 tabIndex={-1}>{t.h1}</h1>
        <p className="intro">{t.intro}</p>
        <div className="lead-links"><Link className="button" href={lp("/brief")}>{t.ctaPrimary}</Link><Link href={lp("/parcours/tournage#methode")}>{t.ctaMethod}</Link></div>
      </div></header>
      {/* Même plan, autre météo : l'effet le plus parlant de la page, juste sous l'en-tête (demande de Charly). */}
      <section id="meteo" className="section weather-section"><div className="wrap">
        <div className="section-heading"><h2>{t.weatherTitle}</h2><p>{t.weatherText}</p></div><WeatherComparison />
      </div></section>
      <Offers id="interventions" title={t.offersTitle} intro={t.offersIntro} offers={t.offers} locale={locale} />
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>{t.examplesTitle}</h2></div>
        <div className="examples">
          {t.cases.map((c) => (
            <article className="case" key={c.title}><div className="body"><p className="context">{t.caseContext}</p><h3>{c.title}</h3><dl><dt>{t.caseFrom}</dt><dd>{c.from}</dd><dt>{t.caseDeliver}</dt><dd>{c.deliver}</dd></dl></div></article>
          ))}
        </div>
      </div></section>
      <section className="method">
        <div className="wrap">
          <div className="section-heading"><h2>{t.methodTitle}</h2><p>{t.methodText}</p></div>
          <ol className="stages">
            {t.stages.map(([title, text]) => (<li key={title}><strong>{title}</strong>{text}</li>))}
          </ol>
          <p className="lead-links"><Link href={lp("/parcours/tournage#methode")}>{t.linkMethod}</Link><Link href={lp("/parcours/post-prod#provenance")}>{t.linkProvenance}</Link><Link href={lp("/manifeste")}>{t.linkManifeste}</Link></p>
        </div>
      </section>
      <section id="methode" className="section" aria-labelledby="methode-titre"><div className="wrap">
        <div className="section-heading">
          <p className="context">{t.methodContext}</p><h2 id="methode-titre" tabIndex={-1}>{t.methodH2}</h2>
          <p className="intro">{t.methodIntro}</p>
        </div>
        <div className="examples">
          {t.panels.map(([title, text]) => (<div className="panel" key={title}><h3>{title}</h3><p>{text}</p></div>))}
        </div>
      </div></section>
      <section className="section"><div className="wrap more"><h2>{t.otherSteps}</h2><div><Link className="button secondary" href={lp("/parcours/prepa-prod")}>{t.prepa}</Link><Link className="button secondary" href={lp("/parcours/post-prod")}>{t.postProd}</Link></div></div></section>
    </article>
  );
}
