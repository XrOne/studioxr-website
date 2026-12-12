import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Offers, Steps, type Offer, type Step } from "@/components/Offers";

export const metadata: Metadata = pageMetadata({
  title: "Post-prod",
  description: "Récupération de plans abîmés, effacements, ajout d’éléments, dialogues sauvés, reshoots, étalonnage, upscale et HDR, livrés au format de votre conformation.",
  path: "/parcours/post-prod",
});

const offers: Offer[] = [
  {
    name: "Récupérer un plan abîmé",
    problem: "Plan sous-exposé, bruité, point raté ou trop compressé. C’est la bonne prise, mais elle ne passe pas à l’étalonnage.",
    work: "Débruitage, récupération des noirs, netteté, stabilisation, upscale en 4K. On contrôle le grain et le flicker image par image, sur le plan et ses voisins.",
    deliverable: "Le plan traité en ProRes 4444 ou EXR, dans votre espace couleur, au même timecode. Prêt pour la conformation.",
  },
  {
    name: "Effacer ce qui ne doit pas être là",
    problem: "Perche ou câble dans le champ, reflet de l’équipe, logo non autorisé, élément moderne dans un film d’époque.",
    work: "Effacement et reconstruction du fond, suivi sur toute la durée du plan, remplacement d’enseignes ou de ciels.",
    deliverable: "Le plan nettoyé, et sur demande les mattes pour votre compositeur.",
  },
  {
    name: "Ajouter un élément",
    problem: "Il manque une foule, un véhicule, de la fumée, une explosion, de la neige, un animal.",
    work: "Génération de l’élément d’après vos références, calé sur l’optique, la lumière et le mouvement de caméra du plan.",
    deliverable: "Le plan composité, ou l’élément seul avec sa couche alpha si votre équipe VFX fait l’intégration.",
  },
  {
    name: "Sauver un dialogue",
    problem: "Réplique couverte par le vent, la circulation ou la réverbération du décor.",
    work: "Séparation de la voix et de l’ambiance, débruitage, déréverbération. Si la prise reste inutilisable, on vous le dit et on prépare la post-synchro.",
    deliverable: "WAV 48 kHz 24 bits, voix et ambiance sur des pistes séparées, synchro d’origine.",
  },
  {
    name: "Étalonner et livrer en HDR",
    problem: "Un master SDR à décliner en HDR pour une plateforme, ou des sources hétérogènes à raccorder : caméras différentes, archives, plans générés.",
    work: "Étalonnage, conversion SDR vers HDR10, raccord colorimétrique plan à plan, contrôle sur moniteur de référence.",
    deliverable: "Les masters HDR10 et SDR au cahier des charges du diffuseur, avec le rapport de contrôle.",
  },
  {
    name: "Refaire une prise sans retourner",
    problem: "Un reshoot s’impose après le tournage : faux raccord, jeu à reprendre, mouvement de caméra raté. Le décor ou les comédiens ne sont plus disponibles.",
    work: "On refait le plan d’après vos rushes : même décor, même lumière, même optique. Le visage ou la voix d’un interprète, seulement avec son accord écrit.",
    deliverable: "Le plan en ProRes au format du projet, au timecode d’origine, testé dans votre montage avec les plans voisins.",
  },
];

const steps: Step[] = [
  { title: "Vous envoyez le plan", text: "Le rush, l’EDL ou un export du montage, et vos références d’étalonnage." },
  { title: "On fait un test", text: "Sur un plan, lu dans votre montage, avec les plans voisins." },
  { title: "Vous validez", text: "Image, son, montage : chaque poste valide sa part. Le chiffrage se fait au plan." },
  { title: "On livre", text: "Au format de votre conformation, avec une fiche de provenance par plan." },
];

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-14.jpg" alt="" /><div className="wrap">
        <p className="context">Post-prod</p><h1 tabIndex={-1}>Sauver une prise. Finir le film.</h1>
        <p className="intro">Plan sous-exposé, perche dans le champ, réplique couverte par le vent, archive HD à livrer en 4K. On traite le plan ou la piste, on le teste dans votre montage, et on livre au format de votre conformation.</p>
        <div className="lead-links"><Link className="button" href="/brief">Envoyer un plan à tester</Link><Link href="/manifeste">Lire nos engagements sur les interprètes</Link></div>
      </div></header>
      <Offers id="interventions" title="Ce qu’on traite" intro="Une fiche par intervention. Chaque plan est testé dans votre montage avant d’être livré." offers={offers} />
      <Steps title="Comment ça se passe" steps={steps} />
      <section className="section"><div className="wrap">
        <h2>Le lac gelé</h2><video className="film-inline" controls playsInline preload="none" poster="/films/extrait-14.jpg" src="/films/extrait-14.mp4" aria-label="Extrait Jenial, le lac gelé" />
      </div></section>
      <section id="provenance" className="section" aria-labelledby="provenance-titre"><div className="wrap">
        <div className="section-heading"><h2 id="provenance-titre" tabIndex={-1}>Chaque plan est tracé</h2><p>Chaque plan généré a un identifiant stable. Le conteneur associé conserve l’origine des modèles et l’historique des versions, avec les références et validations accessibles à la production.</p></div>
        <div className="stamp">
          <div><p className="context">Exemple de fiche</p><h3>SEQ 24 · PLAN 030</h3><p>Version livrée v003</p></div>
          <dl><dt>Fabrication</dt><dd>Modèle, origine et version, LoRA éventuel, paramètres utiles, opérations et versions.</dd><dt>Sources</dt><dd>Identifiants des rushes et références autorisées, périmètre d’usage et accès aux autorisations.</dd><dt>Validation et livraison</dt><dd>Version approuvée, postes ayant donné leur accord, journal des interventions et informations de transparence utiles à la diffusion.</dd></dl>
        </div>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/prepa-prod">Prépa prod</Link><Link className="button secondary" href="/parcours/tournage">Tournage</Link></div></div></section>
    </article>
  );
}
