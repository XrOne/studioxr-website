import React from "react";
import styles from "./StartupSupport.module.css";

const logos = [
  { name: "Runware", src: "runware.svg", href: "https://runware.ai/" },
  { name: "fal.ai", src: "fal.svg" },
  { name: "ElevenLabs Grants", src: "elevenlabs-grants.webp", href: "https://elevenlabs.io/startup-grants" },
  { name: "MongoDB", src: "mongodb.svg", registered: true },
] as const;

export default function StartupSupport({ lang = "fr" }: { lang?: "en" | "fr" }) {
  const en = lang === "en";
  return (
    <section className={styles.section} aria-labelledby="startup-support-title" id="soutiens" lang={lang}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{en ? "Startup support" : "Soutiens startup"}</p>
        <h2 id="startup-support-title">{en ? "From script to screen. Think bigger." : "Du scénario à l’écran, changez d’échelle."}</h2>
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
                    aria-label={`${entry.name} (${en ? "opens in a new tab" : "nouvel onglet"})`}>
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
