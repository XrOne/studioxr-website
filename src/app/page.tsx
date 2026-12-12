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

import type { Metadata } from "next";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  organizationJsonLd,
  pageMetadata,
  serializeJsonLd,
} from "@/lib/seo";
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

export const metadata: Metadata = pageMetadata({
  description: DEFAULT_DESCRIPTION,
  path: "/",
  socialTitle: DEFAULT_TITLE,
});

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

export default async function HomePage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <a href="#content" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Marquee className="hero-band" />
        <ProductionStages />
        <GenreReel />
        <CasesStrip partners={partners} />
        <ManifesteTeaser />
        <Pillars />
        <Process />
        <ManifesteDifference />
        <Pionniers projects={legacyProjects} />
        <Logiciels />
        <Workflow />
        <CTAFinal
          contactEmail={settings.contactEmail}
          bookingUrl={bookingUrl}
        />
        <StartupSupport />
      </main>
      <Footer
        contactEmail={settings.contactEmail}
        linkedinUrl={settings.linkedinUrl}
        calendlyUrl={bookingUrl}
      />
    </>
  );
}
