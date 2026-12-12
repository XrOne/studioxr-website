import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import Link from "next/link";
import { Fragment } from "react";
import { Offers, Steps } from "@/components/Offers";
import { localePath } from "@/i18n/config";
import { POST_PROD_COPY } from "@/i18n/content/parcours/postProd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: POST_PROD_COPY[locale].metaTitle,
    description: POST_PROD_COPY[locale].metaDescription,
    path: "/parcours/post-prod",
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const locale = asLocale((await params).lang);
  const t = POST_PROD_COPY[locale];
  const lp = (path: string) => localePath(locale, path);
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-14.jpg" alt="" /><div className="wrap">
        <p className="context">{t.context}</p><h1 tabIndex={-1}>{t.h1}</h1>
        <p className="intro">{t.intro}</p>
        <div className="lead-links"><Link className="button" href={lp("/brief")}>{t.ctaPrimary}</Link><Link href={lp("/manifeste")}>{t.ctaManifeste}</Link></div>
      </div></header>
      <Offers id="interventions" title={t.offersTitle} intro={t.offersIntro} offers={t.offers} locale={locale} />
      <Steps title={t.stepsTitle} steps={t.steps} />
      <section className="section"><div className="wrap">
        <h2>{t.lakeTitle}</h2><video className="film-inline" controls playsInline preload="none" poster="/films/extrait-14.jpg" src="/films/extrait-14.mp4" aria-label={t.lakeAria} />
      </div></section>
      <section id="provenance" className="section" aria-labelledby="provenance-titre"><div className="wrap">
        <div className="section-heading"><h2 id="provenance-titre" tabIndex={-1}>{t.provTitle}</h2><p>{t.provText}</p></div>
        <div className="stamp">
          <div><p className="context">{t.stampContext}</p><h3>SEQ 24 · PLAN 030</h3><p>{t.stampVersion}</p></div>
          <dl>{t.stampItems.map(([dt, dd]) => (<Fragment key={dt}><dt>{dt}</dt><dd>{dd}</dd></Fragment>))}</dl>
        </div>
      </div></section>
      <section className="section"><div className="wrap more"><h2>{t.otherSteps}</h2><div><Link className="button secondary" href={lp("/parcours/prepa-prod")}>{t.prepa}</Link><Link className="button secondary" href={lp("/parcours/tournage")}>{t.tournage}</Link></div></div></section>
    </article>
  );
}
