import Link from "next/link";

export const metadata = { title: "Post-prod", alternates: { canonical: "/parcours/post-prod" } };

export default function Page() {
  return (
    <article>
      <header className="lead detail">
        <img className="phase-still" src="/films/extrait-14.jpg" alt="" /><div className="wrap">
        <p className="context">Post-prod</p><h1 tabIndex={-1}>Sauver une prise. Finir le film.</h1>
        <p className="intro">On raccorde l’image, récupère ce qui peut l’être et prépare les versions sonores, du dialogue original à la musique composée pour le film.</p>
        <div className="lead-links"><Link className="button" href="/#cta-final">Parler d’une finition ou d’une reprise</Link><Link href="/manifeste">Lire nos engagements sur les interprètes</Link></div>
      </div></header>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Image, son et musique</h2></div>
        <div className="grid">
          <div className="panel"><h3>Montage et finition image</h3><p>Essais en contexte de montage, restauration de plans, upscale et raccord d’étalonnage. On contrôle les artefacts, la texture et la stabilité sur la version de livraison.</p></div>
          <div className="panel"><h3>Dialogue et finition son</h3><p>Nettoyage et restauration des prises, effets sonores, mixage et mastering. Adaptation, enregistrement et doublage multilingue. Toute transformation synthétique de la voix d’un interprète suppose son accord écrit pour l’usage et les langues prévues.</p></div>
          <div className="panel"><h3>Musique avec Scoring Orchestra</h3><p>Composition orchestrale originale, production hybride avec IA ou recomposition à partir d’une maquette IA. Le brief fixe le rôle de l’IA, les droits sur les sources, les crédits et les livrables.</p></div>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <div className="section-heading"><h2>Exemples de finition</h2><p>Cas d’usage illustratifs.</p></div>
        <div className="grid">
          <article className="panel"><h3>Raccorder un plan sous-exposé</h3><p>On teste une récupération et une remise à niveau sur un court extrait, avec la LUT et les plans adjacents. L’étalonnage valide les noirs, le grain et la stabilité temporelle avant intégration.</p></article>
          <article className="panel"><h3>Récupérer une réplique puis la localiser</h3><p>On traite le souffle ou le bruit de plateau sur la prise choisie. Si la réplique reste trop dégradée, le son évalue une reprise en studio. Une version en langue étrangère passe par l’adaptation, le jeu et la validation de la production.</p></article>
          <article className="panel"><h3>Recomposer une maquette pour l’orchestre</h3><p>Sur un montage de référence, Scoring Orchestra peut reprendre le rôle dramatique et les points de synchronisation d’une maquette autorisée pour composer et orchestrer une version destinée au mixage.</p></article>
        </div>
      </div></section>
      <section className="section"><div className="wrap">
        <h2>Le lac gelé</h2><video className="film-inline" controls playsInline preload="none" poster="/films/extrait-14.jpg" src="/films/extrait-14.mp4" aria-label="Extrait Jenial, le lac gelé" />
      </div></section>
      <section id="provenance" className="section" aria-labelledby="provenance-titre"><div className="wrap">
        <div className="section-heading"><h2 id="provenance-titre" tabIndex={-1}>Un dossier de provenance par plan</h2><p>Chaque plan généré a un identifiant stable. Le conteneur associé conserve l’origine des modèles et l’historique des versions, avec les références et validations accessibles à la production.</p></div>
        <div className="stamp">
          <div><p className="context">Exemple de fiche</p><h3>SEQ 24 · PLAN 030</h3><p>Version livrée v003</p></div>
          <dl><dt>Fabrication</dt><dd>Modèle, origine et version, LoRA éventuel, paramètres utiles, opérations et versions.</dd><dt>Sources</dt><dd>Identifiants des rushes et références autorisées, périmètre d’usage et accès aux autorisations.</dd><dt>Validation et livraison</dt><dd>Version approuvée, postes ayant donné leur accord, journal des interventions et informations de transparence utiles à la diffusion.</dd></dl>
        </div>
      </div></section>
      <section className="section"><div className="wrap more"><h2>Autres étapes</h2><div><Link className="button secondary" href="/parcours/prepa-prod">Prépa prod</Link><Link className="button secondary" href="/parcours/tournage">Tournage</Link></div></div></section>
    </article>
  );
}
