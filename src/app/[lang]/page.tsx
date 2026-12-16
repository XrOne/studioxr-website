import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CasesStrip from "@/components/CasesStrip";
import ManifesteTeaser from "@/components/ManifesteTeaser";
import ProductionStages from "@/components/ProductionStages";
import GenreReel from "@/components/GenreReel";
import Pillars from "@/components/Pillars";
import Process from "@/components/Process";
import ManifesteDifference from "@/components/ManifesteDifference";
import Pionniers from "@/components/Pionniers";
import Logiciels from "@/components/Logiciels";
import Workflow from "@/components/Workflow";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import StartupSupport from "@/components/StartupSupport";
import IntroGoutte from "@/components/IntroGoutte";

import type { Metadata } from "next";
import {
  organizationJsonLd,
  pageMetadata,
  serializeJsonLd,
  asLocale,
} from "@/lib/seo";
import { getDictionary } from "@/i18n";
import { localizeLegacyProjects } from "@/i18n/content/legacyProjects";
import { fetchSanity } from "@/sanity/lib/fetch";
import {
  ALL_LEGACY_PROJECTS_QUERY,
  ALL_PARTNERS_QUERY,
  SETTINGS_QUERY,
} from "@/sanity/lib/queries";

import {
  FALLBACK_LEGACY_PROJECTS,
  FALLBACK_PARTNERS,
  FALLBACK_SETTINGS,
  type LegacyProjectFallback,
  type PartnerFallback,
  type SettingsFallback,
} from "@/lib/content-fallback";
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
    description: getDictionary(locale).seo.description,
    path: "/",
    socialTitle: getDictionary(locale).seo.title,
  });
}

interface SanityPartner {
  _id: string;
  name: string;
  order?: number;
}

interface SanityLegacyProject {
  _id: string;
  title: string;
  year?: string;
  format?: string;
  role?: string;
  claim?: string;
  youtubeId?: string;
  order?: number;
}

interface SanitySettings {
  siteTitle?: string;
  tagline?: string;
  contactEmail?: string;
  calendlyUrl?: string;
  linkedinUrl?: string;
}

export default async function HomePage({
  params,
}: {
  params?: Promise<{ lang: string }>;
}) {
  const locale = asLocale(params ? (await params).lang : undefined);
  const [
    legacyProjectsRes,
    partnersRes,
    settingsRes,
  ] = await Promise.all([
    fetchSanity<SanityLegacyProject[]>({
      query: ALL_LEGACY_PROJECTS_QUERY,
      tags: ["legacyProject"],
    }),
    fetchSanity<SanityPartner[]>({
      query: ALL_PARTNERS_QUERY,
      tags: ["partner"],
    }),
    fetchSanity<SanitySettings>({
      query: SETTINGS_QUERY,
      tags: ["settings"],
    }),
  ]);

  const legacyProjects: LegacyProjectFallback[] =
    legacyProjectsRes && legacyProjectsRes.length > 0
      ? legacyProjectsRes.map((lp, i) => ({
          _id: lp._id,
          title: lp.title,
          year: lp.year || "",
          format: lp.format || "",
          role: lp.role || "",
          claim: lp.claim || "",
          youtubeId: lp.youtubeId || "",
          order: lp.order ?? i,
        }))
      : FALLBACK_LEGACY_PROJECTS;

  const partners: PartnerFallback[] =
    partnersRes && partnersRes.length > 0
      ? partnersRes.map((p, i) => ({
          _id: p._id,
          name: p.name,
          order: p.order ?? i,
        }))
      : FALLBACK_PARTNERS;

  const settings: SettingsFallback = settingsRes
    ? {
        siteTitle: settingsRes.siteTitle || FALLBACK_SETTINGS.siteTitle,
        tagline: settingsRes.tagline || FALLBACK_SETTINGS.tagline,
        contactEmail:
          settingsRes.contactEmail || FALLBACK_SETTINGS.contactEmail,
        calendlyUrl: settingsRes.calendlyUrl,
        linkedinUrl: settingsRes.linkedinUrl,
        engagements: FALLBACK_SETTINGS.engagements,
      }
    : FALLBACK_SETTINGS;

  const jsonLd = organizationJsonLd({
    contactEmail: settings.contactEmail,
    linkedinUrl: settings.linkedinUrl,
  });
  const bookingUrl = resolveBookingUrl(settings.calendlyUrl);

  return (
    <>
      {/* Ouverture « goutte » (v003, validée par Charly le 16/12) : se passe toute seule si animations réduites, ancre, page défilée ou sans WebGL. */}
      <IntroGoutte />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <a href="#content" className="skip-link">
        {getDictionary(locale).a11y.skipToContent}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Marquee className="hero-band" locale={locale} />
        <ProductionStages locale={locale} />
        <GenreReel />
        <CasesStrip partners={partners} locale={locale} />
        <ManifesteTeaser locale={locale} />
        <Pillars locale={locale} />
        <Process locale={locale} />
        <ManifesteDifference locale={locale} />
        <Pionniers projects={localizeLegacyProjects(legacyProjects, locale)} locale={locale} />
        <Logiciels locale={locale} />
        <Workflow locale={locale} />
        <CTAFinal
          contactEmail={settings.contactEmail}
          bookingUrl={bookingUrl}
          locale={locale}
        />
        <StartupSupport lang={locale} />
      </main>
      <Footer
        contactEmail={settings.contactEmail}
        linkedinUrl={settings.linkedinUrl}
        calendlyUrl={bookingUrl}
      />
    </>
  );
}
