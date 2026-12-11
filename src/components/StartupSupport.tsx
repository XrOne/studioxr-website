import React from "react";
import styles from "./StartupSupport.module.css";

const programs = [
  { name: "Runware", program: "Runware Startup Program", href: "https://runware.ai/", logo: "runware.svg" },
  { name: "ElevenLabs", program: "ElevenLabs Startup Grants", href: "https://elevenlabs.io/startup-grants", logo: "elevenlabs-grants.webp" },
  { name: "Google Cloud", program: "Google for Startups Cloud Program", href: "https://cloud.google.com/startup" },
  { name: "NVIDIA", program: "NVIDIA Inception", href: "https://www.nvidia.com/en-us/startups/" },
  { name: "MongoDB", program: "MongoDB for Startups", href: "https://www.mongodb.com/startups" },
] as const;

export default function StartupSupport({ lang = "fr" }: { lang?: "en" | "fr" }) {
  const en = lang === "en";
  return (
    <section className={styles.section} aria-labelledby="startup-support-title" id="soutiens">
      <div className={styles.inner}>
        <h2 id="startup-support-title">{en ? "Startup support" : "Programmes de soutien"}</h2>
        <p>{en ? "Programs supporting the development of the Jenial suite." : "Les programmes qui soutiennent le développement de la suite Jenial."}</p>
        <ul className={styles.grid}>
          {programs.map((entry) => (
            <li key={entry.name}>
              <a className={styles.card} href={entry.href}>
                {"logo" in entry ? (
                  <span className={styles.logoBox}>
                    <img src={`/startup-support/${entry.logo}`} alt="" width={140} height={32} loading="lazy" decoding="async" />
                  </span>
                ) : <span className={styles.name}>{entry.name}</span>}
                <span className={styles.program}>{entry.program}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
