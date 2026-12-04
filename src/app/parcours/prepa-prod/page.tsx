import Link from "next/link";
import Realisations from "@/components/Realisations";

export const metadata = { title: "Prépa prod", alternates: { canonical: "/parcours/prepa-prod" } };

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-03.jpg" alt="" /><div className="wrap">
        <p className="context">Prépa prod</p>
        <h1 tabIndex={-1}>Voir votre film avant de le tourner.</h1>
        <p className="intro">Avec votre scénario ou vos photos de repérage, on fabrique les images qui aident à décider : storyboard, essais de décors, budget.</p>
        <div className="lead-links"><Link className="button" href="/#cta-final">Parler de mon projet</Link><a href="#realisations">Voir les réalisations</a></div>
      </div></header>
      <Realisations />
      <section id="prepa-services" className="section" aria-labelledby="prepa-services-titre"><div className="wrap">
        <div className="section-heading"><h2 id="prepa-services-titre" tabIndex={-1}>Ce qu’on prépare avec vous</h2></div>
        <div className="grid">
          <div className="panel"><h3>Scénario et personnages</h3><p>Analyse de structure et de continuité, bible d’univers et de personnages, fiches de rôles et préparation de pistes de casting à valider avec la direction de casting.</p></div>
          <div className="panel"><h3>Planning et budget</h3><p>Fiches par séquence, besoins par poste, hypothèses de journées et chiffrage des variantes. Aide à la construction du devis prévisionnel pour le dossier CNC, sous validation de la production.</p></div>
          <div className="panel"><h3>Images et storyboard</h3><p>Tests de plans sur photos de repérage, moodboards, storyboard, découpage technique à partir du scénario, animatique, teaser et séquences tests. Premières hypothèses de décor et de VFX.</p></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Vos documents restent confidentiels</h2><p>Selon les exigences de confidentialité, un LLM peut traiter localement le scénario et les documents de production. Les obligations de transparence applicables au contenu livré sont examinées séparément avec la production. <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=fr">Règlement européen sur l’IA, article 50</a>.</p></div>
        <Link className="button secondary" href="/manifeste">Lire les engagements du studio</Link>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/tournage">Tournage</Link><Link className="button secondary" href="/parcours/post-prod">Post-prod</Link></div></div></section>
    </article>
  );
}
