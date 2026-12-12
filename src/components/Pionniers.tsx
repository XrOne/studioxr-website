import Image from "next/image";
import type { LegacyProjectFallback } from "@/lib/content-fallback";
import type { Locale } from "@/i18n/config";

interface PionniersProps {
  projects: LegacyProjectFallback[];
  locale?: Locale;
}

const COPY: Record<Locale, {
  eyebrow: string; t1: string; t2: string; t3: string; sub: string;
  watch: string; watchAria: (title: string) => string; thumb: (title: string) => string;
}> = {
  fr: {
    eyebrow: "PIONNIERS", t1: "DEPUIS 2014,", t2: "ON SIGNE", t3: "DES PREMIÈRES.",
    sub: "Premier court-métrage français en VR 360° stéréo. Premier contest karaoké VR à Laval Virtual. Aujourd'hui, prépa et plans IA insérés dans les rushes. La techno change, l'envie d'en être les premiers reste.",
    watch: "Voir la vidéo →", watchAria: (t) => `Voir ${t} (ouvre dans un nouvel onglet)`, thumb: (t) => `Vignette de la vidéo ${t}`,
  },
  en: {
    eyebrow: "PIONEERS", t1: "SINCE 2014,", t2: "WE'VE BEEN", t3: "DOING IT FIRST.",
    sub: "The first French stereoscopic 360° VR short film. The first VR karaoke contest at Laval Virtual. Today, AI prep and AI shots cut into the rushes. The tech changes; the drive to be first stays.",
    watch: "Watch the video →", watchAria: (t) => `Watch ${t} (opens in a new tab)`, thumb: (t) => `Thumbnail of the video ${t}`,
  },
  es: {
    eyebrow: "PIONEROS", t1: "DESDE 2014,", t2: "FIRMAMOS", t3: "PRIMICIAS.",
    sub: "El primer cortometraje francés en VR 360° estereoscópica. El primer concurso de karaoke en VR en Laval Virtual. Hoy, preproducción y planos de IA insertados en el material rodado. La tecnología cambia; las ganas de ser los primeros siguen ahí.",
    watch: "Ver el vídeo →", watchAria: (t) => `Ver ${t} (se abre en una pestaña nueva)`, thumb: (t) => `Miniatura del vídeo ${t}`,
  },
  ar: {
    eyebrow: "الروّاد", t1: "منذ 2014،", t2: "ونحن", t3: "السبّاقون.",
    sub: "أول فيلم قصير فرنسي بالواقع الافتراضي 360° المجسّم. أول مسابقة كاريوكي بالواقع الافتراضي في Laval Virtual. واليوم، تحضير ولقطات بالذكاء الاصطناعي تُدمج في المادة المصوّرة. تتغيّر التقنية، ويبقى الشغف بأن نكون الأوائل.",
    watch: "مشاهدة الفيديو ←", watchAria: (t) => `مشاهدة ${t} (تُفتح في علامة تبويب جديدة)`, thumb: (t) => `صورة مصغّرة لفيديو ${t}`,
  },
};

/**
 * Section "Pionniers" — preuves d'ADN XR/VR (2015-2021).
 * Storytelling : "Depuis 2014, XR-ONE signe des premières dans les médias innovants."
 * Copy à affiner via Sanity (ce composant n'utilise que les fallbacks pour le moment).
 */
export default function Pionniers({ projects, locale = "fr" }: PionniersProps) {
  const t = COPY[locale];
  return (
    <section
      id="pionniers"
      style={{
        padding: "160px 0",
        background: "var(--sable)",
        color: "var(--abysse)",
      }}
    >
      <div className="container-x">
        <div className="section-eyebrow">
          <span className="mono">{t.eyebrow}</span>
        </div>
        <h2 className="display section-title">
          {t.t1}
          <br />
          {t.t2}
          <br />
          {t.t3}
        </h2>
        <p
          className="section-sub"
          style={{ color: "var(--abysse)", opacity: 0.75 }}
        >
          {t.sub}
        </p>

        <ul
          style={{
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
            marginTop: 64,
          }}
        >
          {projects.map((p) => {
            const youtubeUrl = p.youtubeId
              ? `https://www.youtube.com/watch?v=${p.youtubeId}`
              : "https://mizik.tech";
            const thumbUrl = p.youtubeId
              ? `https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`
              : null;
            return (
              <li
                key={p._id}
                style={{
                  background: "rgba(255,255,255,0.55)",
                  border: "1px solid rgba(10,31,44,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 9",
                    background: thumbUrl
                      ? "var(--abysse)"
                      : "linear-gradient(135deg, var(--lagon) 0%, var(--abysse) 100%)",
                    overflow: "hidden",
                  }}
                >
                  {thumbUrl ? (
                    <Image
                      src={thumbUrl}
                      alt={t.thumb(p.title)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: "cover" }}
                      unoptimized
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "grid",
                        placeItems: "center",
                        color: "var(--anse)",
                        fontFamily:
                          "var(--font-anton), Anton, sans-serif",
                        fontSize: 64,
                        letterSpacing: "0.04em",
                      }}
                    >
                      VR
                    </div>
                  )}
                </div>
                <div style={{ padding: "28px 28px 32px" }}>
                  <span
                    className="mono"
                    style={{
                      color: "var(--lagon-text)",
                      display: "inline-block",
                      marginBottom: 12,
                    }}
                  >
                    {p.year} · {p.format}
                  </span>
                  <h3
                    className="display"
                    style={{
                      fontSize: 28,
                      marginBottom: 12,
                      letterSpacing: "0.02em",
                      color: "var(--abysse)",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14.5,
                      color: "var(--muted)",
                      lineHeight: 1.55,
                      marginBottom: 16,
                    }}
                  >
                    {p.claim}
                  </p>
                  <p
                    style={{
                      fontSize: 12.5,
                      color: "var(--muted)",
                      marginBottom: 20,
                      fontStyle: "italic",
                    }}
                  >
                    {p.role}
                  </p>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.watchAria(p.title)}
                    style={{
                      color: "var(--lagon-text)",
                      fontFamily:
                        "var(--font-jetbrains), JetBrains Mono, monospace",
                      fontSize: 13,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    {p.youtubeId ? t.watch : "mizik.tech →"}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
