import Header from "@/components/Header";
import Link from "next/link";
import "@/components/production.css";
import { asLocale } from "@/lib/seo";
import { getDictionary, localePath } from "@/i18n";

export default async function ProductionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const locale = asLocale((await params).lang);
  const t = getDictionary(locale);
  const lp = (path: string) => localePath(locale, path);
  return (
    <>
      <a className="skip-link" href="#content">{t.a11y.skipToContent}</a>
      <Header />
      <main className="production phase-page" id="content" tabIndex={-1}>{children}</main>
      <footer className="phase-footer"><Link href={lp("/#capacities")}>{t.parcours.footerStages}</Link><Link href={lp("/manifeste")}>{t.parcours.footerManifeste}</Link><Link href={lp("/#cta-final")}>{t.parcours.footerContact}</Link></footer>
    </>
  );
}
