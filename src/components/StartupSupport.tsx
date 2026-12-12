import React from "react";
import styles from "./StartupSupport.module.css";
import type { Locale } from "@/i18n/config";

const logos = [
  { name: "Runware", src: "runware.svg", href: "https://runware.ai/" },
  { name: "fal.ai", src: "fal.svg" },
  { name: "ElevenLabs Grants", src: "elevenlabs-grants.webp", href: "https://elevenlabs.io/startup-grants" },
  { name: "MongoDB", src: "mongodb.svg", registered: true },
] as const;

const COPY: Record<Locale, { eyebrow: string; title: string; newTab: string }> = {
  fr: { eyebrow: "Soutiens startup", title: "Du scénario à l’écran, changez d’échelle.", newTab: "nouvel onglet" },
  en: { eyebrow: "Startup support", title: "From script to screen. Think bigger.", newTab: "opens in a new tab" },
  es: { eyebrow: "Apoyo a startups", title: "Del guion a la pantalla, cambie de escala.", newTab: "nueva pestaña" },
  ar: { eyebrow: "دعم الشركات الناشئة", title: "من السيناريو إلى الشاشة، بحجم أكبر.", newTab: "تُفتح في علامة تبويب جديدة" },
};

export default function StartupSupport({ lang = "fr" }: { lang?: Locale }) {
  const t = COPY[lang];
  return (
    <section className={styles.section} aria-labelledby="startup-support-title" id="soutiens">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="startup-support-title">{t.title}</h2>
        <ul className={styles.grid}>
          {logos.map((entry) => {
            const logo = <>
              <img src={`/startup-support/${entry.src}`} alt={entry.name} width={156} height={38} loading="lazy" decoding="async" />
              {"registered" in entry && <sup className={styles.registered} aria-hidden="true">®</sup>}
            </>;
            return (
              <li key={entry.name}>
                {"href" in entry ? (
                  <a className={styles.logoBox} href={entry.href} target="_blank" rel="noopener"
                    aria-label={`${entry.name} (${t.newTab})`}>
                    {logo}
                  </a>
                ) : <span className={styles.logoBox}>{logo}</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
