import type { Locale } from "@/i18n/config";

interface MarqueeProps {
  items?: string[];
  /** Langue des textes par défaut (bandeau sous le hero). */
  locale?: Locale;
  /** Classe optionnelle (ex. "hero-band" pour le bandeau sous le hero). */
  className?: string;
}

const DEFAULT_ITEMS: Record<Locale, string[]> = {
  fr: [
    "Pionniers depuis 2014",
    "Du brief au pixel",
    "Production hybride",
    "IA dirigée par les chefs de poste",
  ],
  en: [
    "Pioneers since 2014",
    "From brief to pixel",
    "Hybrid production",
    "AI directed by heads of department",
  ],
  es: [
    "Pioneros desde 2014",
    "Del brief al píxel",
    "Producción híbrida",
    "IA dirigida por los jefes de equipo",
  ],
  ar: [
    "روّاد منذ 2014",
    "من الفكرة إلى البكسل",
    "إنتاج هجين",
    "ذكاء اصطناعي يوجّهه رؤساء الأقسام",
  ],
};

export default function Marquee({ items, locale = "fr", className }: MarqueeProps) {
  items ??= DEFAULT_ITEMS[locale];
  // On duplique pour boucle infinie sans saut
  const doubled = [...items, ...items];
  return (
    <div
      className={className}
      style={{
        background: "var(--abysse)",
        color: "var(--air)",
        padding: "24px 0",
        overflow: "hidden",
        borderBlock: "1px solid var(--abysse)",
      }}
    >
      <div className="marquee-track" aria-hidden="true">
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
