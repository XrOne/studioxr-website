import WeatherComparison from "@/components/WeatherComparison";
import Link from "next/link";

export const metadata = { title: "Tournage", alternates: { canonical: "/parcours/tournage" } };

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-18.jpg" alt="" /><div className="wrap">
        <p className="context">Tournage</p><h1 tabIndex={-1}>Les plans difficiles. Et ceux qui manquent.</h1>
        <p className="intro">On prépare avec votre équipe les plans à effets. Il manque un plan au montage ? On le fabrique et on vérifie qu’il raccorde, avant de payer un nouveau tournage.</p>
        <div className="lead-links"><Link className="button" href="/#cta-final">Faire évaluer un plan</Link><Link href="/parcours/tournage#methode">Voir la méthode de raccord</Link></div>
      </div></header>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Ce qu’on prépare avec le plateau</h2></div>
        <div className="grid">
          <div className="panel"><h3>Plans à effets</h3><p>Prévisualisation de foules, incendies, accidents de fiction ou changements météo. Tests d’axes et d’échelle, repérage des plaques et références utiles au compositing.</p></div>
          <div className="panel"><h3>Décors, costumes, maquillage</h3><p>Essais de lumière, de décor et de maquillage sur les références convenues avec l’image et les postes concernés. Comparaison avant validation de plateau.</p></div>
          <div className="panel"><h3>Plans manquants</h3><p>Plan de coupe manquant, raccord météo ou extension de décor. Essai sur les plans adjacents et diagnostic avec le montage. Le reshoot reste l’option si la prise exige un nouveau jeu ou un nouveau cadrage.</p></div>
        </div>
      </div></section>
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
        <div className="grid">
          <div className="panel"><h3>Partir de vos images</h3><p>Plans adjacents, rushes autorisés, chartes, optiques, focale, lumière, LUT de visualisation, espace couleur, étalonnage de référence et émulation pellicule. La direction photo et l’étalonnage fixent les critères d’acceptation.</p></div>
          <div className="panel"><h3>Apprendre le style du film</h3><p>Si les tests le justifient et après autorisation écrite, nos agents préparent un jeu de références choisi avec les chefs de poste, entraînent une adaptation légère du modèle et comparent les essais à des plans de contrôle. Le LoRA est dédié au projet et son usage suit les conditions convenues avec la production.</p></div>
          <div className="panel"><h3>Valider avec vos chefs de poste</h3><p>Confrontation au rush, puis lecture en contexte de montage. On vérifie au fil des images le grain, la perspective, le mouvement, les reflets et la stabilité. Chaque poste valide sa part. La réalisation garde la décision artistique finale.</p></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/prepa-prod">Prépa prod</Link><Link className="button secondary" href="/parcours/post-prod">Post-prod</Link></div></div></section>
    </article>
  );
}
