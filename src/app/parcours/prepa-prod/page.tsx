import Link from "next/link";
import Realisations from "@/components/Realisations";

export const metadata = { title: "Prépa prod", alternates: { canonical: "/parcours/prepa-prod" } };

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-03.jpg" alt="" /><div className="wrap">
        <p className="context">Prépa prod</p>
        <h1 tabIndex={-1}>Voir le film avant de l’engager.</h1>
        <p className="intro">À partir d’un scénario, d’une bible ou de photos de repérage, on prépare les documents et les essais qui permettent à la production d’arbitrer.</p>
        <div className="lead-links"><Link className="button" href="/#cta-final">Décrire un projet en développement</Link><a href="#realisations">Voir les réalisations</a></div>
      </div></header>
      <Realisations />
      <section id="prepa-services" className="section" aria-labelledby="prepa-services-titre"><div className="wrap">
        <div className="section-heading"><h2 id="prepa-services-titre" tabIndex={-1}>Ce qu’on prépare avec vous</h2></div>
        <div className="grid">
          <div className="panel"><h3>Scénario, bible et casting</h3><p>Analyse de structure et de continuité, bible d’univers et de personnages, fiches de rôles et préparation de pistes de casting à valider avec la direction de casting.</p></div>
          <div className="panel"><h3>Dépouillement, plan de travail et devis CNC</h3><p>Fiches par séquence, besoins par poste, hypothèses de journées et chiffrage des variantes. Aide à la construction du devis prévisionnel pour le dossier CNC, sous validation de la production.</p></div>
          <div className="panel"><h3>DA, découpage et prépa VFX</h3><p>Tests de plans sur photos de repérage, moodboards, storyboard, découpage technique à partir du scénario, animatique, teaser et séquences tests. Premières hypothèses de décor et de VFX.</p></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Traitement local des documents sensibles</h2><p>Selon les exigences de confidentialité, un LLM peut traiter localement le scénario et les documents de production. Les obligations de transparence applicables au contenu livré sont examinées séparément avec la production. <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=fr">Règlement européen sur l’IA, article 50</a>.</p></div>
        <Link className="button secondary" href="/manifeste">Lire les engagements du studio</Link>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/tournage">Tournage</Link><Link className="button secondary" href="/parcours/post-prod">Post-prod</Link></div></div></section>
    </article>
  );
}
