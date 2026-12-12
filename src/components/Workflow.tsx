import Link from "next/link";
import "./workflow.css";

/**
 * Offre « conception de workflow » pour les sociétés de production, chaînes TV
 * et plateformes : on conçoit la chaîne IA, on l'installe dans leur pipeline,
 * leurs équipes la font tourner. Composant serveur, sans état.
 * Pas de numérotation (règle de Charly) : quatre volets, chacun avec ce qu'on
 * fait et ce qui est remis. Visuel réel : la planche de suivi de Nuit blanche.
 */
type Volet = { title: string; work: string; deliverable: string };

const VOLETS: Volet[] = [
  {
    title: "Audit",
    work: "Vos outils, vos formats de livraison, vos contraintes de droits et de sécurité.",
    deliverable: "une feuille de route chiffrée, poste par poste.",
  },
  {
    title: "Mise en place",
    work: "La chaîne IA branchée sur votre pipeline : montage, VFX, étalonnage.",
    deliverable: "des workflows documentés, calés sur le style de vos productions.",
  },
  {
    title: "Formation",
    work: "Vos équipes formées par poste, sur vos propres projets.",
    deliverable: "des opérateurs autonomes et un guide par poste.",
  },
  {
    title: "Industrialisation",
    work: "Génération en batch, contrôle qualité, versions et traçabilité de chaque plan.",
    deliverable: "un process répétable, au cahier des charges du diffuseur.",
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="workflow-section" aria-labelledby="workflow-title">
      <div className="container-x">
        <div className="section-eyebrow">
          <span className="mono">Sociétés de production · Chaînes TV · Plateformes</span>
        </div>
        <h2 id="workflow-title" className="display section-title">
          Votre workflow IA.
          <br />
          Conçu avec vos équipes.
        </h2>
        <div className="workflow-intro">
          <p className="workflow-sub">
            On conçoit la chaîne, on l&apos;installe dans votre pipeline, vos équipes la font tourner.
          </p>
          <Link href="/brief" className="cta-btn cta-btn-lg">
            Parler de votre workflow
          </Link>
        </div>
        <figure className="workflow-figure">
          <picture>
            <source media="(max-width: 639px)" srcSet="/workflow/nb-planche-suivi-mobile_v001.jpg" width={900} height={630} />
            <img
              src="/workflow/nb-planche-suivi_v001.jpg"
              alt="Planche de suivi des images clés de Nuit blanche : chaque plan porte son statut (nouvelle, retouche, gardée) et sa version"
              width={1600}
              height={559}
              loading="lazy"
              decoding="async"
            />
          </picture>
          <figcaption className="mono">Nuit blanche : statut et version de chaque image clé, plan par plan</figcaption>
        </figure>
        <ul className="workflow-volets">
          {VOLETS.map((volet) => (
            <li key={volet.title}>
              <h3 className="display">{volet.title}</h3>
              <p>{volet.work}</p>
              <p className="workflow-deliverable">
                <span className="mono">Vous recevez</span> {volet.deliverable}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
