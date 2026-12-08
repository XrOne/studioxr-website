interface Pillar {
  /** Le verbe : c'est le titre de la colonne. */
  verb: string;
  /** Une ligne de bénéfice, sans jargon. */
  benefit: string;
  /** Deux exemples concrets au maximum. */
  bullets: [string, string];
  href: string;
  /** Visuel réel tiré de nos projets (public/realisations, public/films). */
  image: { src: string; alt: string };
}

const PILLARS: Pillar[] = [
  {
    verb: "Anticiper",
    benefit: "Voir le film avant de le tourner.",
    bullets: ["Storyboard et animatique", "Essais de décors sur vos repérages"],
    href: "/parcours/prepa-prod",
    image: { src: "/realisations/perroquet-storyboard.jpg", alt: "Planche de storyboard au crayon : un garçon et un perroquet dans un salon" },
  },
  {
    verb: "Ajouter",
    benefit: "Les plans impossibles ou manquants, sans retourner.",
    bullets: ["Foules, effets, météo", "Le plan qui manque au montage"],
    href: "/parcours/tournage",
    image: { src: "/realisations/ajouter-explosion.jpg", alt: "Un homme court devant une explosion, plan généré pour une séquence d’action" },
  },
  {
    verb: "Affiner",
    benefit: "Sauver une prise et finir le film.",
    bullets: ["Image et son réparés", "Musique et versions étrangères"],
    href: "/parcours/post-prod",
    image: { src: "/realisations/affiner-reverbere.jpg", alt: "Rue de nuit sous un réverbère, plan sombre étalonné" },
  },
];

export default function Pillars() {
  return (
    <section style={{ padding: "120px 0", background: "#fff" }}>
      <div className="container-x">
        <h2 className="display section-title">
          ANTICIPER.
          <br />
          AJOUTER.
          <br />
          AFFINER.
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 1,
            background: "var(--line)",
            border: "1px solid var(--line)",
          }}
        >
          {PILLARS.map((p) => (
            <a
              key={p.verb}
              href={p.href}
              style={{
                display: "block",
                padding: "0 0 36px",
                background: "#fff",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              <img
                src={p.image.src}
                alt={p.image.alt}
                loading="lazy"
                width={960}
                height={540}
                style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", marginBottom: 28 }}
              />
              <div style={{ padding: "0 36px" }}>
              <h3
                className="display"
                style={{ fontSize: 40, marginBottom: 12, letterSpacing: "0.02em" }}
              >
                {p.verb}
              </h3>
              <p
                style={{
                  color: "var(--fg)",
                  fontSize: 17,
                  marginBottom: 20,
                  lineHeight: 1.5,
                }}
              >
                {p.benefit}
              </p>
              <ul style={{ listStyle: "none", margin: 0 }}>
                {p.bullets.map((b) => (
                  <li
                    key={b}
                    style={{
                      padding: "8px 0 8px 20px",
                      fontSize: 14.5,
                      color: "var(--muted)",
                      borderTop: "1px solid var(--line)",
                      position: "relative",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 8,
                        color: "var(--corail)",
                        fontWeight: "bold",
                      }}
                    >
                      +
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
