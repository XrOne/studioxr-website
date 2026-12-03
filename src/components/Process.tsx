import Link from "next/link";

/**
 * Process en 6 étapes — version client, zéro jargon.
 * Chaque étape dit : ce qu'on fait, ce que vous recevez, et quand vous validez.
 */

export interface ProcessStep {
  num: string;
  title: string;
  what: string;
  deliverable: string;
  /** true = point de validation client : rien ne passe à l'étape suivante sans votre accord. */
  checkpoint: boolean;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Brief",
    what: "Vous nous dites ce que vous voulez montrer, à qui, où et pour quand. 30 minutes suffisent.",
    deliverable: "Une proposition claire : budget, planning, livrables.",
    checkpoint: true,
  },
  {
    num: "02",
    title: "Direction créative",
    what: "On cherche le ton et l'esthétique : références, ambiances, premiers essais visuels.",
    deliverable: "2 à 3 pistes de style. Vous choisissez.",
    checkpoint: true,
  },
  {
    num: "03",
    title: "Images clés",
    what: "On fabrique chaque plan en image fixe, comme un storyboard final. Personnages et décors restent cohérents d'un plan à l'autre.",
    deliverable: "La planche de vos plans, à valider image par image.",
    checkpoint: true,
  },
  {
    num: "04",
    title: "Animation",
    what: "Les images validées prennent vie : mouvements de caméra, personnages, effets.",
    deliverable: "Vos plans vidéo, prêts pour le montage.",
    checkpoint: false,
  },
  {
    num: "05",
    title: "Post-production",
    what: "Montage, couleur, son, sous-titres. Comme sur une production classique.",
    deliverable: "Le film monté, à relire avec nous.",
    checkpoint: true,
  },
  {
    num: "06",
    title: "Livraison",
    what: "On exporte dans tous les formats dont vous avez besoin (16:9, 9:16, 1:1…). Les retouches sont prévues dès le départ.",
    deliverable: "Des fichiers prêts à diffuser, et vos sources archivées.",
    checkpoint: false,
  },
];

interface ProcessProps {
  /** Afficher le bouton vers le brief en bas de section. */
  showCta?: boolean;
}

export default function Process({ showCta = true }: ProcessProps) {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      style={{ padding: "160px 0", background: "var(--air)" }}
    >
      <div className="container-x">
        <div className="section-eyebrow">
          <span className="mono">PROCESS · 6 ÉTAPES</span>
        </div>
        <h2 id="process-title" className="display section-title">
          DE L&apos;IDÉE
          <br />
          AU FILM LIVRÉ.
        </h2>
        <p className="section-sub">
          Pas de boîte noire. Vous savez toujours où on en est, et rien
          n&apos;avance sans votre feu vert aux étapes clés.
        </p>

        <ol className="process-grid">
          {PROCESS_STEPS.map((s) => (
            <li key={s.num} className="process-step">
              <div className="process-step-head">
                <span className="display process-num" aria-hidden="true">
                  {s.num}
                </span>
                {s.checkpoint && (
                  <span className="mono process-badge">Vous validez</span>
                )}
              </div>
              <h3 className="display process-title">
                <span className="sr-only">Étape {s.num} : </span>
                {s.title}
              </h3>
              <p className="process-what">{s.what}</p>
              <p className="process-deliverable">
                <span className="mono">Vous recevez</span>
                {s.deliverable}
              </p>
            </li>
          ))}
        </ol>

        {showCta && (
          <div className="process-cta">
            <Link href="/brief" className="cta-btn cta-btn-lg">
              Commencer par l&apos;étape 01
            </Link>
            <span style={{ color: "var(--muted)", fontSize: 15 }}>
              2 minutes pour remplir le brief. Réponse sous 48 h ouvrées.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
