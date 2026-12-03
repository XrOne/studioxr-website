interface MarqueeProps {
  items?: string[];
  /** Classe optionnelle (ex. "hero-band" pour le bandeau sous le hero). */
  className?: string;
}

const DEFAULT_ITEMS = [
  "Pionniers depuis 2014",
  "Du brief au pixel",
  "Production hybride",
  "IA dirigée par les chefs de poste",
];

export default function Marquee({ items = DEFAULT_ITEMS, className }: MarqueeProps) {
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
