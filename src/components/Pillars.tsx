import { localePath, type Locale } from "@/i18n/config";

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

const BASE = [
  { href: "/parcours/prepa-prod", image: "/methode/01-brief-western_v002.jpg", loop: { name: "01-brief-western_v002", webm: true } },
  { href: "/parcours/tournage", image: "/methode/05-post-prod-action_v001.jpg", loop: { name: "05-post-prod-action_v001", webm: true } },
  { href: "/parcours/post-prod", image: "/methode/02-direction-hollywood-nb_v001.jpg", loop: { name: "02-direction-hollywood-nb_v001", webm: true } },
] as const;

type PillarCopy = Pick<Pillar, "verb" | "benefit" | "bullets"> & { alt: string };

const COPY: Record<Locale, { title: [string, string, string]; pillars: [PillarCopy, PillarCopy, PillarCopy] }> = {
  fr: {
    title: ["ANTICIPER.", "AJOUTER.", "AFFINER."],
    pillars: [
      { verb: "Anticiper", benefit: "Voir le film avant de le tourner.", bullets: ["Storyboard et animatique", "Tests de décors sur vos repérages"], alt: "Western : la cavalerie charge dans la rue, les deux tireurs se jettent sur le côté" },
      { verb: "Ajouter", benefit: "Les plans impossibles ou manquants, sans retourner.", bullets: ["Foules, SFX, météo", "Le plan qui manque au montage"], alt: "Action : un homme saute de voiture en voiture dans un embouteillage, poursuivi par des chiens-loups" },
      { verb: "Affiner", benefit: "Sauver une prise et finir le film.", bullets: ["Image et son réparés", "Étalonnage, upscale, HDR"], alt: "Film d'époque en noir et blanc : sur un plateau des années 40, un projecteur tombe pendant la scène" },
    ],
  },
  en: {
    title: ["ANTICIPATE.", "ADD.", "REFINE."],
    pillars: [
      { verb: "Anticipate", benefit: "See the film before you shoot it.", bullets: ["Storyboard and animatic", "Set tests on your location scouts"], alt: "Western: the cavalry charges down the street, the two gunmen dive aside" },
      { verb: "Add", benefit: "Impossible or missing shots, without a reshoot.", bullets: ["Crowds, SFX, weather", "The shot missing from the edit"], alt: "Action: a man leaps from car to car in a traffic jam, chased by wolfdogs" },
      { verb: "Refine", benefit: "Save a take and finish the film.", bullets: ["Picture and sound repaired", "Color grading, upscale, HDR"], alt: "Black-and-white period film: on a 1940s set, a spotlight falls during the take" },
    ],
  },
  es: {
    title: ["ANTICIPAR.", "AÑADIR.", "AFINAR."],
    pillars: [
      { verb: "Anticipar", benefit: "Ver la película antes de rodarla.", bullets: ["Storyboard y animática", "Pruebas de decorado en sus localizaciones"], alt: "Wéstern: la caballería carga por la calle, los dos pistoleros se lanzan a un lado" },
      { verb: "Añadir", benefit: "Los planos imposibles o que faltan, sin volver a rodar.", bullets: ["Multitudes, SFX, clima", "El plano que falta en el montaje"], alt: "Acción: un hombre salta de coche en coche en un atasco, perseguido por perros lobo" },
      { verb: "Afinar", benefit: "Salvar una toma y terminar la película.", bullets: ["Imagen y sonido reparados", "Etalonaje, upscale, HDR"], alt: "Película de época en blanco y negro: en un plató de los años 40, un foco cae en plena escena" },
    ],
  },
  ar: {
    title: ["استباق.", "إضافة.", "صقل."],
    pillars: [
      { verb: "استباق", benefit: "مشاهدة الفيلم قبل تصويره.", bullets: ["ستوري بورد وأنيماتيك", "اختبارات الديكور في مواقع التصوير"], alt: "ويسترن: الخيّالة تندفع في الشارع والمسلّحان يقفزان جانبًا" },
      { verb: "إضافة", benefit: "اللقطات المستحيلة أو الناقصة، دون إعادة التصوير.", bullets: ["المجاميع والمؤثرات الخاصة والطقس", "اللقطة الناقصة في المونتاج"], alt: "أكشن: رجل يقفز من سيارة إلى أخرى في زحمة السير وتطارده كلاب ذئبية" },
      { verb: "صقل", benefit: "إنقاذ لقطة وإنهاء الفيلم.", bullets: ["إصلاح الصورة والصوت", "تصحيح الألوان، رفع الدقة، HDR"], alt: "فيلم تاريخي بالأبيض والأسود: في موقع تصوير من الأربعينيات يسقط كشّاف أثناء المشهد" },
    ],
  },
};

export default function Pillars({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  const PILLARS: Pillar[] = BASE.map((b, i) => ({
    ...t.pillars[i],
    href: localePath(locale, b.href),
    image: { src: b.image, alt: t.pillars[i].alt },
    loop: b.loop,
  }));
  return (
    <section style={{ padding: "120px 0", background: "#fff" }}>
      <div className="container-x">
        <h2 className="display section-title">
          {t.title[0]}
          <br />
          {t.title[1]}
          <br />
          {t.title[2]}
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
                      paddingBlock: 8,
                      paddingInlineStart: 20,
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
                        insetInlineStart: 0,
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
