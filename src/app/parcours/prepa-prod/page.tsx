import StoryboardComparison from "@/components/StoryboardComparison";
import Link from "next/link";
import productionFilms from "@/lib/production-films.json";

const declicsAnimations = productionFilms.filter(
  (film) => film.id.startsWith("declics-e") && film.id !== "declics-e202",
);
const thrillerFilms = productionFilms.filter((film) => film.id === "thriller-montage");

export const metadata = { title: "Prépa prod", alternates: { canonical: "/parcours/prepa-prod" } };

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-03.jpg" alt="" /><div className="wrap">
        <p className="context">Prépa prod</p>
        <h1 tabIndex={-1}>Voir le film avant de l’engager.</h1>
        <p className="intro">À partir d’un scénario, d’une bible ou de photos de repérage, on prépare les documents et les essais qui permettent à la production d’arbitrer.</p>
        <div className="lead-links"><Link className="button" href="/#cta-final">Décrire un projet en développement</Link><Link href="/parcours/tournage#methode">Voir notre méthode</Link></div>
      </div></header>
      <StoryboardComparison />
      <section id="prepa-services" className="section" aria-labelledby="prepa-services-titre"><div className="wrap">
        <div className="section-heading"><h2 id="prepa-services-titre" tabIndex={-1}>Ce qu’on prépare avec vous</h2></div>
        <div className="grid">
          <div className="panel"><h3>Scénario, bible et casting</h3><p>Analyse de structure et de continuité, bible d’univers et de personnages, fiches de rôles et préparation de pistes de casting à valider avec la direction de casting.</p></div>
          <div className="panel"><h3>Dépouillement, plan de travail et devis CNC</h3><p>Fiches par séquence, besoins par poste, hypothèses de journées et chiffrage des variantes. Aide à la construction du devis prévisionnel pour le dossier CNC, sous validation de la production.</p></div>
          <div className="panel"><h3>DA, découpage et prépa VFX</h3><p>Tests de plans sur photos de repérage, moodboards, storyboard, découpage technique à partir du scénario, animatique, teaser et séquences tests. Premières hypothèses de décor et de VFX.</p></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Exemples de préparation</h2></div>
        <div className="examples">
          <article className="case">
            <figure><img alt="Silhouettes en contre-jour autour d’un livre et d’une fenêtre" src="https://jenial-cinema-131026.swoony-gem-6797.chatgpt.site/assets/E205_SQ0010-0010_AI-concept_v0010.png" loading="lazy" /><figcaption>Concept de production · Déclics, saison 2</figcaption></figure>
            <div className="body"><p className="context">Recherche visuelle · ARTE / Mad Films</p><h3><a href="#declics">Tenir les ombres chinoises d’un plan à l’autre</a></h3>
              <dl><dt>On part de</dt><dd>Du storyboard et des références de la série.</dd><dt>Travail réalisé</dt><dd>Des concepts de production et des essais d’animation pour garder des silhouettes lisibles, des décors réalistes et des sources de lumière cohérentes d’un plan à l’autre.</dd></dl>
            </div>
          </article>
          <article className="case">
            <div className="body"><p className="context">Cas d’usage illustratif</p><h3>Décider d’un décor à partir d’un repérage</h3>
              <dl><dt>On part de</dt><dd>D’une photo, de l’axe caméra et des éléments de décor à préserver.</dd><dt>On livre</dt><dd>Des projections annotées pour décider avec la réalisation, la décoration et les VFX de ce qui sera construit, tourné ou complété.</dd></dl>
            </div>
          </article>
        </div>
      </div></section>
      <section id="declics" className="section" aria-labelledby="declics-titre"><div className="wrap case-layout">
        <div className="case-film"><video className="film-inline" controls playsInline preload="none" poster="/films/declics-e202.jpg" src="/films/declics-e202.mp4" aria-label="Déclics S2, essai d’animation E202" />
          <figure><img alt="Une silhouette suspendue sous un parachute à contre-jour" src="https://jenial-cinema-131026.swoony-gem-6797.chatgpt.site/assets/E205_SQ0120-0070_AI-concept_v0004.png" loading="lazy" /><figcaption>Extérieur · Contour de la silhouette</figcaption></figure>
          <figure><img alt="Silhouettes dans un salon à la lumière du téléviseur" src="https://jenial-cinema-131026.swoony-gem-6797.chatgpt.site/assets/E205_SQ0120-0050_AI-concept_v0006.png" loading="lazy" /><figcaption>Intérieur · Lumière d’écran</figcaption></figure>
          <figure><img alt="Deux silhouettes dans un salon en contre-jour" src="https://jenial-cinema-131026.swoony-gem-6797.chatgpt.site/assets/E205_SQ0020-0010_AI-concept_v0007.png" loading="lazy" /><figcaption>Dialogue · Raccord entre personnages</figcaption></figure>
        </div>
        <div>
          <p className="context">Recherche visuelle · ARTE / Mad Films</p><h2 id="declics-titre" tabIndex={-1}>Déclics, saison 2</h2>
          <p className="intro">Des silhouettes noires, des décors réalistes. À partir du storyboard, on a développé des concepts de production et testé leur mise en mouvement.</p>
          <dl><dt>Ce qu’on vérifie d’un plan à l’autre</dt><dd>La lisibilité des gestes et des contours, la continuité des contre-jours et la crédibilité des sources de lumière.</dd></dl>
          <p className="lead-links"><a href="#prepa-services">Voir le travail de préparation</a></p>
        </div>
      </div>
        <div className="wrap animation-grid" aria-label="Animations Déclics, saison 2">
          {declicsAnimations.map((film) => (
            <figure key={film.id}>
              <video className="film-inline" controls playsInline preload="none"
                poster={film.poster} src={film.src} aria-label={film.title} />
              <figcaption>{film.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section id="thriller" className="section" aria-labelledby="thriller-titre">
        <div className="wrap">
          <div className="section-heading">
            <h2 id="thriller-titre">Thriller</h2>
          </div>
          <div className="animation-grid">
            {thrillerFilms.map((film) => (
              <figure key={film.id}>
                <video className="film-inline" controls playsInline preload="none"
                  poster={film.poster} src={film.src} aria-label="Montage du thriller" />
                <figcaption>Montage du thriller</figcaption>
              </figure>
            ))}
            <figure>
              <video className="film-inline" controls playsInline preload="none"
                poster="/films/thriller-animatique.jpg" src="/films/thriller-animatique.mp4"
                aria-label="Animatique en noir et blanc du thriller" />
              <figcaption>Animatique en noir et blanc</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Traitement local des documents sensibles</h2><p>Selon les exigences de confidentialité, un LLM peut traiter localement le scénario et les documents de production. Les obligations de transparence applicables au contenu livré sont examinées séparément avec la production. <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale=fr">Règlement européen sur l’IA, article 50</a>.</p></div>
        <Link className="button secondary" href="/manifeste">Lire les engagements du studio</Link>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/tournage">Tournage</Link><Link className="button secondary" href="/parcours/post-prod">Post-prod</Link></div></div></section>
    </article>
  );
}
