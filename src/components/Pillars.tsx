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
  /** Boucle muette (public/methode/<nom>.{webm,mp4}), l'image sert d'affiche. */
  loop: { name: string; webm: boolean };
}

const PILLARS: Pillar[] = [
  {
    verb: "Anticiper",
    benefit: "Voir le film avant de le tourner.",
    bullets: ["Storyboard et animatique", "Essais de décors sur vos repérages"],
    href: "/parcours/prepa-prod",
    image: { src: "/methode/01-brief-western_v002.jpg", alt: "Western : la cavalerie charge dans la rue, les deux tireurs se jettent sur le côté" },
    loop: { name: "01-brief-western_v002", webm: true },
  },
  {
    verb: "Ajouter",
    benefit: "Les plans impossibles ou manquants, sans retourner.",
    bullets: ["Foules, effets, météo", "Le plan qui manque au montage"],
    href: "/parcours/tournage",
    image: { src: "/methode/05-post-prod-action_v001.jpg", alt: "Action : un homme saute de voiture en voiture dans un embouteillage, poursuivi par des chiens-loups" },
    loop: { name: "05-post-prod-action_v001", webm: true },
  },
  {
    verb: "Affiner",
    benefit: "Sauver une prise et finir le film.",
    bullets: ["Image et son réparés", "Musique et versions étrangères"],
    href: "/parcours/post-prod",
    image: { src: "/methode/02-direction-hollywood-nb_v001.jpg", alt: "Film d'époque en noir et blanc : sur un plateau des années 40, un projecteur tombe pendant la scène" },
    loop: { name: "02-direction-hollywood-nb_v001", webm: true },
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
              <video
                poster={p.image.src}
                aria-label={p.image.alt}
                muted
                loop
                autoPlay
                playsInline
                preload="none"
                width={960}
                height={540}
                style={{ display: "block", width: "100%", aspectRatio: "16 / 9", objectFit: "cover", marginBottom: 28, background: "var(--abysse)" }}
              >
                {p.loop.webm && <source src={`/methode/${p.loop.name}.webm`} type="video/webm" />}
                <source src={`/methode/${p.loop.name}.mp4`} type="video/mp4" />
              </video>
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
