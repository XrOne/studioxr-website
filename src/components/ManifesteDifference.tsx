/**
 * Bloc "manifeste de la différence" — interlude après le Process.
 * Positionne XR-ONE comme studio + editor (rare dans l'audiovisuel).
 * Volontairement minimaliste : une punchline en grosse typo Anton, fond Abysse.
 */
import type { Locale } from "@/i18n/config";

const COPY: Record<Locale, { label: string; eyebrow: string; l1: string; l2: string; body: string }> = {
  fr: {
    label: "Notre différence", eyebrow: "↳ NOTRE DIFFÉRENCE",
    l1: "ON NE SE CONTENTE PAS DE LIVRER.", l2: "ON CONÇOIT LES OUTILS QUI LIVRENT.",
    body: "Studio de prestation et éditeur d'outils IA. Les deux à la fois. C'est cette double casquette qui fait que vos productions ne dépendent pas du roadmap d'un éditeur tiers.",
  },
  en: {
    label: "What sets us apart", eyebrow: "↳ WHAT SETS US APART",
    l1: "WE DON'T JUST DELIVER.", l2: "WE BUILD THE TOOLS THAT DELIVER.",
    body: "A production studio and an AI software maker, both at once. That double role means your productions never depend on a third-party vendor's roadmap.",
  },
  es: {
    label: "Nuestra diferencia", eyebrow: "↳ NUESTRA DIFERENCIA",
    l1: "NO NOS LIMITAMOS A ENTREGAR.", l2: "DISEÑAMOS LAS HERRAMIENTAS QUE ENTREGAN.",
    body: "Estudio de servicios y desarrollador de herramientas de IA, las dos cosas a la vez. Gracias a ese doble papel, sus producciones no dependen de la hoja de ruta de un proveedor externo.",
  },
  ar: {
    label: "ما يميّزنا", eyebrow: "↳ ما يميّزنا",
    l1: "لا نكتفي بالتسليم.", l2: "بل نصمّم الأدوات التي تُسلِّم.",
    body: "استوديو خدمات ومطوّر لأدوات الذكاء الاصطناعي في آنٍ واحد. هذا الدور المزدوج يجعل إنتاجاتكم مستقلّة عن خطط أيّ مطوّر خارجي.",
  },
};

export default function ManifesteDifference({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section
      aria-label={t.label}
      style={{
        padding: "112px 0",
        background: "var(--abysse)",
        color: "var(--air)",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(700px circle at 30% 50%, rgba(14,124,155,0.32), transparent 60%), radial-gradient(500px circle at 75% 50%, rgba(255,138,101,0.14), transparent 60%)",
        }}
      />
      <div
        className="container-x"
        style={{ position: "relative", zIndex: 1 }}
      >
        <span
          className="mono"
          style={{
            color: "var(--anse)",
            marginBottom: 24,
            display: "inline-block",
          }}
        >
          {t.eyebrow}
        </span>
        <h2
          className="display"
          style={{
            fontSize: "clamp(40px, 7.5vw, 116px)",
            color: "var(--air)",
            lineHeight: 0.96,
            maxWidth: 1080,
            margin: "0 auto",
          }}
        >
          {t.l1}
          <br />
          <span style={{ color: "var(--corail)" }}>
            {t.l2}
          </span>
        </h2>
        <p
          style={{
            fontSize: 17.5,
            color: "rgba(248,251,252,0.72)",
            maxWidth: 720,
            margin: "32px auto 0",
            lineHeight: 1.55,
          }}
        >
          {t.body}
        </p>
      </div>
    </section>
  );
}
