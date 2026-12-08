import Link from "next/link";
import "./production.css";

const stages = [
  {
    "label": "Prépa prod",
    "href": "/parcours/prepa-prod",
    "poster": "/films/extrait-03.jpg",
    "description": "Découpage, storyboard, animatique, images pour le financement."
  },
  {
    "label": "Tournage",
    "href": "/parcours/tournage",
    "poster": "/films/extrait-18.jpg",
    "description": "Previz des plans à effets, plans manquants, raccords météo."
  },
  {
    "label": "Post-prod",
    "href": "/parcours/post-prod",
    "poster": "/films/extrait-14.jpg",
    "description": "Récupérer un plan, sauver un dialogue, composer la musique."
  }
];

export default function ProductionStages() {
  return (
    <section className="production stage-index" id="capacities" aria-labelledby="stages-title">
      <div className="container-x">
        <h2 className="display" id="stages-title">Où en est votre film ?</h2>
        <div className="stage-grid">
          {stages.map(stage => (
            <Link href={stage.href} key={stage.href} className="stage-card">
              <img src={stage.poster} alt="" loading="lazy" width="640" height="360" />
              <div><h3 className="display">{stage.label}</h3><p>{stage.description}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
