import Link from "next/link";
import "./production.css";

const stages = [
  {
    "label": "Prépa prod",
    "href": "/parcours/prepa-prod",
    "poster": "/films/extrait-03.jpg",
    "description": "Voir votre film avant de le tourner : storyboard, essais, budget."
  },
  {
    "label": "Tournage",
    "href": "/parcours/tournage",
    "poster": "/films/extrait-18.jpg",
    "description": "Réussir les plans difficiles et ajouter ceux qui manquent."
  },
  {
    "label": "Post-prod",
    "href": "/parcours/post-prod",
    "poster": "/films/extrait-14.jpg",
    "description": "Sauver une prise, réparer le son, finir le film."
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
