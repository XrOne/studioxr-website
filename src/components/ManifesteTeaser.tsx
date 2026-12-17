import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";

const COPY: Record<Locale, { eyebrow: string; l1: string; l2: string; em: string; l3: string; body: string; cta: string }> = {
  fr: {
    eyebrow: "NOTRE POSITION", l1: "L'IA NE REMPLACE PAS", l2: "LA ", em: "VISION.", l3: "ELLE L'ACCÉLÈRE.",
    body: "Elle ne réduit pas l'ambition artistique. Elle accélère sa mise en œuvre. Onze ans à manipuler les outils. À en connaître les forces, les angles morts, les bons et mauvais usages. Pour ne jamais laisser la machine décider à la place du réalisateur, du scénariste, des chefs de poste.",
    cta: "Lire notre manifeste →",
  },
  en: {
    eyebrow: "OUR STANCE", l1: "AI DOESN'T REPLACE", l2: "THE ", em: "VISION.", l3: "IT SPEEDS IT UP.",
    body: "It doesn't shrink artistic ambition. It speeds up how it gets made. Eleven years working with these tools. Knowing their strengths, their blind spots, their good and bad uses. So the machine never decides in place of the director, the screenwriter or the heads of department.",
    cta: "Read our manifesto →",
  },
  es: {
    eyebrow: "NUESTRA POSTURA", l1: "LA IA NO SUSTITUYE", l2: "LA ", em: "VISIÓN.", l3: "LA ACELERA.",
    body: "No reduce la ambición artística. Acelera su puesta en práctica. Once años trabajando con estas herramientas. Conociendo sus fortalezas, sus puntos ciegos, sus buenos y malos usos. Para que la máquina nunca decida en lugar del director, del guionista o de los jefes de equipo.",
    cta: "Leer nuestro manifiesto →",
  },
  ar: {
    eyebrow: "موقفنا", l1: "الذكاء الاصطناعي لا يحلّ محلّ", l2: "", em: "الرؤية.", l3: "بل يُسرّعها.",
    body: "لا يقلّص الطموح الفني، بل يُسرّع تحقيقه. أحد عشر عامًا ونحن نعمل بهذه الأدوات. نعرف نقاط قوّتها وحدودها، واستخداماتها الصائبة والخاطئة. كي لا تقرّر الآلة أبدًا مكان المخرج أو كاتب السيناريو أو رؤساء الأقسام.",
    cta: "قراءة بياننا ←",
  },
};

export default function ManifesteTeaser({ locale = "fr" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section
      style={{
        padding: "160px 0",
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
            "radial-gradient(800px circle at 30% 50%, rgba(14,124,155,0.4), transparent 60%), radial-gradient(600px circle at 70% 50%, rgba(94,200,214,0.2), transparent 60%)",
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
            fontSize: "clamp(48px, 9vw, 140px)",
            color: "var(--air)",
            marginBottom: 24,
          }}
        >
          {t.l1}
          <br />
          {t.l2}
          <em
            style={{ fontStyle: "normal", color: "var(--corail)" }}
          >
            {t.em}
          </em>
          <br />
          {t.l3}
        </h2>
        <p
          style={{
            fontSize: 21,
            color: "rgba(248,251,252,0.75)",
            maxWidth: 680,
            margin: "0 auto 40px",
          }}
        >
          {t.body}
        </p>
        <Link href={localePath(locale, "/manifeste")} className="cta-btn cta-btn-lg">
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
