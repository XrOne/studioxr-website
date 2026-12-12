import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Link from "next/link";
import Realisations from "@/components/Realisations";
import { Offers } from "@/components/Offers";
import { localePath } from "@/i18n/config";
import { PREPA_PROD_COPY } from "@/i18n/content/parcours/prepaProd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: PREPA_PROD_COPY[locale].metaTitle,
    description: PREPA_PROD_COPY[locale].metaDescription,
    path: "/parcours/prepa-prod",
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const t = PREPA_PROD_COPY[locale];
  const lp = (path: string) => localePath(locale, path);
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-03.jpg" alt="" /><div className="wrap">
        <p className="context">{t.context}</p>
        <h1 tabIndex={-1}>{t.h1}</h1>
        <p className="intro">{t.intro}</p>
        <div className="lead-links"><Link className="button" href={lp("/brief")}>{t.ctaPrimary}</Link><a href="#realisations">{t.ctaRealisations}</a></div>
      </div></header>
      <Realisations />
      <Offers id="prepa-services" title={t.offersTitle} intro={t.offersIntro} offers={t.offers} locale={locale} />
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>{t.confTitle}</h2><p>{t.confText} <a href={`https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=${t.eurLexLocale}`}>{t.confLink}</a>.</p></div>
        <Link className="button secondary" href={lp("/manifeste")}>{t.confCta}</Link>
      </div></section>
      <section className="section"><div className="wrap more"><h2>{t.otherSteps}</h2><div><Link className="button secondary" href={lp("/parcours/tournage")}>{t.tournage}</Link><Link className="button secondary" href={lp("/parcours/post-prod")}>{t.postProd}</Link></div></div></section>
    </article>
  );
}
