import Link from "next/link";

/**
 * Process en 6 étapes — version client, zéro jargon.
 * Chaque étape dit : ce qu'on fait, ce que vous recevez, et quand vous validez.
 */

/** Visuel d'une étape : uniquement des médias réels de nos projets. */
export type ProcessVisual =
  | { kind: "script"; slug: string; lines: string[]; meta: string }
  | { kind: "grid"; images: { src: string; alt: string }[]; caption: string }
  | { kind: "video"; src: string; poster: string; alt: string; caption: string }
  | { kind: "formats"; src: string; alt: string; caption: string };

export interface ProcessStep {
  num: string;
  title: string;
  what: string;
  deliverable: string;
  /** true = point de validation client : rien ne passe à l'étape suivante sans votre accord. */
  checkpoint: boolean;
  visual: ProcessVisual;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "Brief",
    what: "Vous nous dites ce que vous voulez montrer, à qui, où et pour quand. 30 minutes suffisent.",
    deliverable: "Une proposition claire : budget, planning, livrables.",
    checkpoint: true,
    visual: {
      kind: "script",
      slug: "INT. Maison d’Ugi — Jour",
      lines: ["UGI, 10 ans, et PACO, le perroquet vert et bleu.", "Couleurs chaudes. Objets marocains, cubains, manouches."],
      meta: "Point de départ réel : La Voix du Perroquet",
    },
  },
  {
    num: "02",
    title: "Direction créative",
    what: "On cherche le ton et l'esthétique : références, ambiances, premiers essais visuels.",
    deliverable: "2 à 3 pistes de style. Vous choisissez.",
    checkpoint: true,
    visual: {
      kind: "grid",
      images: [
        { src: "/realisations/ado-p001-v1.jpg", alt: "Piste de style 1 pour le premier plan d’Ado" },
        { src: "/realisations/ado-p001-v2.jpg", alt: "Piste de style 2 pour le même plan" },
        { src: "/realisations/ado-p001-v3.jpg", alt: "Piste de style 3 pour le même plan" },
        { src: "/realisations/ado-p001-v4.jpg", alt: "Piste de style 4 pour le même plan" },
      ],
      caption: "Ado : quatre pistes pour un même plan",
    },
  },
  {
    num: "03",
    title: "Images clés",
    what: "On fabrique chaque plan en image fixe, comme un storyboard final. Personnages et décors restent cohérents d'un plan à l'autre.",
    deliverable: "La planche de vos plans, à valider image par image.",
    checkpoint: true,
    visual: {
      kind: "grid",
      images: [
        { src: "/realisations/declics-3c-planche.jpg", alt: "Planche du plan 3C de Déclics" },
        { src: "/realisations/declics-1d-planche.jpg", alt: "Planche du plan 1D de Déclics" },
        { src: "/realisations/declics-3b-planche.jpg", alt: "Planche du plan 3B de Déclics" },
        { src: "/realisations/perroquet-storyboard.jpg", alt: "Planche de La Voix du Perroquet" },
      ],
      caption: "Déclics et Perroquet : la planche avant l’animation",
    },
  },
  {
    num: "04",
    title: "Animation",
    what: "Les images validées prennent vie : mouvements de caméra, personnages, effets.",
    deliverable: "Vos plans vidéo, prêts pour le montage.",
    checkpoint: false,
    visual: {
      kind: "video",
      src: "/realisations/process-animation.mp4",
      poster: "/realisations/process-animation.jpg",
      alt: "Le plan 3C de Déclics, animé à partir de sa planche",
      caption: "Déclics : la planche 3C devenue plan",
    },
  },
  {
    num: "05",
    title: "Post-production",
    what: "Montage, couleur, son, sous-titres. Comme sur une production classique.",
    deliverable: "Le film monté, à relire avec nous.",
    checkpoint: true,
    visual: {
      kind: "video",
      src: "/realisations/process-montage.mp4",
      poster: "/realisations/process-montage.jpg",
      alt: "Raccord monté entre deux plans d’une femme à la fenêtre",
      caption: "Deux plans raccordés au montage",
    },
  },
  {
    num: "06",
    title: "Livraison",
    what: "On livre aux normes de votre diffusion : cinéma, TV ou plateforme, puis les déclinaisons promo si besoin. Les retouches sont prévues dès le départ.",
    deliverable: "Des masters prêts à diffuser, et vos sources archivées.",
    checkpoint: false,
    visual: {
      kind: "formats",
      src: "/films/extrait-14.jpg",
      alt: "Le même plan du lac gelé décliné en trois formats",
      caption: "Un plan, trois formats : 16:9, 1:1, 9:16",
    },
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
          <span className="mono">PROCESS</span>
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
              <ProcessMedia visual={s.visual} />
              <div className="process-step-head">
              <h3 className="display process-title">
                <span className="sr-only">Étape {s.num} : </span>
                {s.title}
              </h3>
                {s.checkpoint && (
                  <span className="mono process-badge">Vous validez</span>
                )}
              </div>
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
              Commencer par le brief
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

/** Visuel d'une étape, toujours au format 16:9 en tête de carte. */
function ProcessMedia({ visual }: { visual: ProcessVisual }) {
  if (visual.kind === "script") {
    return (
      <figure className="process-media">
        <div className="process-script">
          <p className="process-slug">{visual.slug}</p>
          {visual.lines.map((l) => <p key={l}>{l}</p>)}
        </div>
        <figcaption className="mono">{visual.meta}</figcaption>
      </figure>
    );
  }
  if (visual.kind === "grid") {
    return (
      <figure className="process-media">
        <div className="process-grid4">
          {visual.images.map((im) => (
            <img key={im.src} src={im.src} alt={im.alt} loading="lazy" width={480} height={270} />
          ))}
        </div>
        <figcaption className="mono">{visual.caption}</figcaption>
      </figure>
    );
  }
  if (visual.kind === "video") {
    return (
      <figure className="process-media">
        <video src={visual.src} poster={visual.poster} muted loop autoPlay playsInline preload="none" aria-label={visual.alt} />
        <figcaption className="mono">{visual.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="process-media">
      <div className="process-formats" role="img" aria-label={visual.alt}>
        <img src={visual.src} alt="" loading="lazy" className="f169" />
        <img src={visual.src} alt="" loading="lazy" className="f11" />
        <img src={visual.src} alt="" loading="lazy" className="f916" />
      </div>
      <figcaption className="mono">{visual.caption}</figcaption>
    </figure>
  );
}
