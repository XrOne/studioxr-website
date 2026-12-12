import type { Metadata } from "next";
import { pageMetadata, asLocale } from "@/lib/seo";
import WeatherComparison from "@/components/WeatherComparison";
import Link from "next/link";
import { Offers, type Offer } from "@/components/Offers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return pageMetadata({
    locale,
    title: "Tournage",
    description: "Previz des plans à effets, plans manquants fabriqués d’après vos rushes, raccords météo et extensions de décor, testés dans votre montage.",
    path: "/parcours/tournage",
  });
}

const offers: Offer[] = [
  {
    name: "Préparer un plan à effets",
    problem: "Foule, incendie, cascade, accident ou tempête : un plan cher, qu’on ne peut tourner qu’une fois.",
    work: "Previz animée avec la focale, la hauteur et le mouvement de caméra prévus. Test d’échelle et d’axes, liste des plaques et références à tourner.",
    deliverable: "La previz en MP4 annotée (focale, axe, durée) et la liste des plaques pour le plateau et la supervision VFX.",
  },
  {
    name: "Tester décors, costumes et maquillage",
    problem: "Choisir entre plusieurs options sans construire, confectionner ou maquiller pour rien.",
    work: "Essais sur vos photos de repérage et d’essayage, avec la lumière prévue par l’image.",
    deliverable: "Des planches comparatives, une par option, pour valider avec la réalisation et les chefs de poste.",
  },
  {
    name: "Fabriquer un plan manquant",
    problem: "Au montage, il manque un insert, un plan de coupe ou un plan d’établissement, et le décor n’est plus disponible.",
    work: "Fabrication à partir de vos rushes : mêmes accessoires, même lumière, même optique. On l’essaie monté entre ses plans voisins.",
    deliverable: "Le plan en ProRes au format du projet. Si la scène exige un nouveau jeu ou un autre cadre, on vous conseille de retourner.",
  },
  {
    name: "Raccorder météo et lumière",
    problem: "Soleil sur un plan, pluie sur le suivant. Ou une heure de la journée qui ne raccorde pas.",
    work: "Changement de ciel, de pluie, de neige, de saison ou d’heure, calé sur l’étalonnage de la séquence.",
    deliverable: "Les plans raccordés, testés dans la séquence montée.",
  },
  {
    name: "Étendre ou dater un décor",
    problem: "Un décor trop petit, une rue moderne dans un film d’époque.",
    work: "Extension de décor, retrait des éléments modernes, reconstitution d’après vos documents d’archives.",
    deliverable: "Les plans traités, avec les mattes sur demande.",
  },
  {
    name: "Apprendre le style du film",
    problem: "Les images générées doivent avoir le grain, les optiques et la couleur de vos rushes.",
    work: "Avec votre accord écrit, entraînement d’un LoRA sur une sélection de vos images, choisie avec l’image et l’étalonnage. Comparaison avec des plans de contrôle.",
    deliverable: "Un modèle dédié au projet, utilisé seulement pour votre film, selon les conditions du contrat.",
  },
];

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-18.jpg" alt="" /><div className="wrap">
        <p className="context">Tournage</p><h1 tabIndex={-1}>Les plans difficiles. Et ceux qui manquent.</h1>
        <p className="intro">Previz des plans à effets avant le plateau. Plans manquants, raccords météo et extensions de décor après. Chaque plan est fabriqué d’après vos rushes et testé dans votre montage.</p>
        <div className="lead-links"><Link className="button" href="/brief">Faire évaluer un plan</Link><Link href="/parcours/tournage#methode">Voir la méthode de raccord</Link></div>
      </div></header>
      <Offers id="interventions" title="Ce qu’on fait pour le tournage" intro="Avant le plateau pour préparer les plans difficiles. Après, pour combler ce qui manque au montage." offers={offers} />
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Exemples</h2></div>
        <div className="examples">
          <article className="case"><div className="body"><p className="context">Cas d’usage illustratif</p><h3>Préparer le raccord d’un incendie de fiction</h3><dl><dt>On part de</dt><dd>D’un plan de nuit et des intentions de la direction photo et de la supervision VFX.</dd><dt>On livre</dt><dd>Un essai de compositing examiné dans le montage pour vérifier la densité de la fumée, la cohérence des reflets et l’effet de la lumière sur le décor.</dd></dl></div></article>
          <article className="case"><div className="body"><p className="context">Cas d’usage illustratif</p><h3>Fabriquer l’insert manquant d’une montre</h3><dl><dt>On part de</dt><dd>Une montre déjà visible dans les rushes. Son cadran, ses reflets et l’éclairage du plan large servent de référence.</dd><dt>On livre</dt><dd>Un essai d’insert, monté entre les plans voisins. L’image et le montage jugent l’identité de l’accessoire, la profondeur de champ et le mouvement avant de retenir l’insert ou de le retourner.</dd></dl></div></article>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Même plan, autre météo</h2><p>Le plan a été tourné par temps gris. On le refait sous la neige ou sous une pluie forte, sans changer le cadre ni le jeu de l’acteur.</p></div><WeatherComparison />
      </div></section>
      <section className="method">
        <div className="wrap">
          <div className="section-heading"><h2>Les chefs de poste valident le raccord.</h2><p>On teste nos interventions sur des plans de référence du film. La réalisation, l’image, les VFX, le montage et le son valident chacun ce qui relève de leur métier.</p></div>
          <ol className="stages">
            <li><strong>Caler le rendu</strong>Optiques, profondeur de champ, lumière, LUT, étalonnage, grain et émulation pellicule.</li>
            <li><strong>Protéger l’interprétation</strong>Les retouches suivent la prise validée. Tout usage synthétique de la voix ou du visage requiert un accord écrit pour l’usage prévu.</li>
            <li><strong>Documenter la fabrication</strong>Un identifiant par plan généré et un dossier de provenance associé à chaque version livrée.</li>
          </ol>
          <p className="lead-links"><Link href="/parcours/tournage#methode">Voir la méthode</Link><Link href="/parcours/post-prod#provenance">Un dossier de provenance par plan</Link><Link href="/manifeste">Lire les engagements du studio</Link></p>
        </div>
      </section>
      <section id="methode" className="section" aria-labelledby="methode-titre"><div className="wrap">
        <div className="section-heading">
          <p className="context">Méthode et provenance</p><h2 id="methode-titre" tabIndex={-1}>Vos rushes restent la référence.</h2>
          <p className="intro">L’équipe définit ce qui doit rester fidèle à la prise de vue et ce qui peut être traité. Le test se juge dans la séquence, avec les chefs de poste.</p>
        </div>
        <div className="examples">
          <div className="panel"><h3>Partir de vos images</h3><p>Plans adjacents, rushes autorisés, chartes, optiques, focale, lumière, LUT de visualisation, espace couleur, étalonnage de référence et émulation pellicule. La direction photo et l’étalonnage fixent les critères d’acceptation.</p></div>
          <div className="panel"><h3>Valider avec vos chefs de poste</h3><p>Confrontation au rush, puis lecture en contexte de montage. On vérifie au fil des images le grain, la perspective, le mouvement, les reflets et la stabilité. Chaque poste valide sa part. La réalisation garde la décision artistique finale.</p></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/prepa-prod">Prépa prod</Link><Link className="button secondary" href="/parcours/post-prod">Post-prod</Link></div></div></section>
    </article>
  );
}
