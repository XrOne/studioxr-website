import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";

const COPY: Record<Locale, {
  eyebrow: string; l1: string; l2: string; em: string; body: string;
  send: string; book: string; call: string; subject: string;
}> = {
  fr: {
    eyebrow: "↳ ON COMMENCE QUAND ?", l1: "UN PROJET ?", l2: "UN ", em: "BRIEF.",
    body: "Décrivez votre projet en 2 minutes, ou réservez 30 minutes pour cadrer ensemble. Sans engagement. On vous dit ce qu'on peut faire — et ce qu'on refuse.",
    send: "Envoyer mon brief", book: "Réserver 30 min", call: "Demander un appel", subject: "Demande de rendez-vous",
  },
  en: {
    eyebrow: "↳ WHEN DO WE START?", l1: "A PROJECT?", l2: "A ", em: "BRIEF.",
    body: "Describe your project in 2 minutes, or book 30 minutes to scope it together. No commitment. We'll tell you what we can do — and what we'd turn down.",
    send: "Send my brief", book: "Book 30 min", call: "Request a call", subject: "Meeting request",
  },
  es: {
    eyebrow: "↳ ¿CUÁNDO EMPEZAMOS?", l1: "¿UN PROYECTO?", l2: "UN ", em: "BRIEF.",
    body: "Describa su proyecto en 2 minutos, o reserve 30 minutos para definirlo juntos. Sin compromiso. Le diremos lo que podemos hacer — y lo que no haríamos.",
    send: "Enviar mi brief", book: "Reservar 30 min", call: "Pedir una llamada", subject: "Solicitud de reunión",
  },
  ar: {
    eyebrow: "↳ متى نبدأ؟", l1: "لديكم مشروع؟", l2: "أرسلوا ", em: "الموجز.",
    body: "صِفوا مشروعكم في دقيقتين، أو احجزوا 30 دقيقة لتحديد إطاره معًا. دون أي التزام. نقول لكم ما يمكننا فعله، وما نرفضه.",
    send: "إرسال الموجز", book: "حجز 30 دقيقة", call: "طلب مكالمة", subject: "طلب موعد",
  },
};

interface CTAFinalProps {
  contactEmail?: string;
  /** URL de prise de RDV (Calendly…). Absente → lien e-mail. */
  bookingUrl?: string;
  variant?: "light" | "dark";
  locale?: Locale;
}

export default function CTAFinal({
  contactEmail = "contact@jenial.app",
  bookingUrl,
  variant = "light",
  locale = "fr",
}: CTAFinalProps) {
  const t = COPY[locale];
  const dark = variant === "dark";
  return (
    <section
      id="cta-final"
      style={{
        padding: "200px 0",
        textAlign: "center",
        background: dark
          ? "var(--abysse)"
          : "linear-gradient(180deg, #fff, var(--air))",
        color: dark ? "var(--air)" : "var(--fg)",
      }}
    >
      <div className="container-x">
        <span
          className="mono"
          style={{
            color: dark ? "var(--anse)" : "var(--lagon)",
            display: "inline-block",
            marginBottom: 24,
          }}
        >
          {t.eyebrow}
        </span>
        <h2
          className="display"
          style={{
            fontSize: "clamp(56px, 10vw, 160px)",
            marginBottom: 32,
            lineHeight: 0.9,
            color: dark ? "var(--air)" : "var(--fg)",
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
        </h2>
        <p
          style={{
            color: dark ? "rgba(248,251,252,0.65)" : "var(--muted)",
            fontSize: 19,
            maxWidth: 560,
            margin: "0 auto 40px",
          }}
        >
          {t.body}
        </p>
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href={localePath(locale, "/brief")} className="cta-btn cta-btn-lg">
            {t.send}
          </Link>
          <a
            href={
              bookingUrl ??
              `mailto:${contactEmail}?subject=${encodeURIComponent(t.subject)}`
            }
            {...(bookingUrl
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            style={{
              padding: "16px 28px",
              border: `1px solid ${dark ? "var(--anse)" : "var(--abysse)"}`,
              fontSize: 14,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: dark ? "var(--air)" : "var(--fg)",
            }}
          >
            {bookingUrl ? t.book : t.call}
          </a>
        </div>
      </div>
    </section>
  );
}
