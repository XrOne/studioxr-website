import Link from "next/link";
import "./production.css";

const stages = [
  {
    "label": "Prépa prod",
    "href": "/parcours/prepa-prod",
    "poster": "/methode/03-images-cles-neo-noir_v001.jpg",
    "loop": "03-images-cles-neo-noir_v001",
    "description": "Découpage, dépouillement, storyboard, animatique, dossier de présentation."
  },
  {
    "label": "Tournage",
    "href": "/parcours/tournage",
    "poster": "/methode/tournage-foret_v001.jpg",
    "loop": "tournage-foret_v001",
    "description": "Prévisualisation des plans, SFX, tests avant tournage, inserts, raccords lumière et météo, figuration de masse."
  },
  {
    "label": "Post-prod",
    "href": "/parcours/post-prod",
    "poster": "/methode/06-livraison-film-musical_v001.jpg",
    "loop": "06-livraison-film-musical_v001",
    "description": "Étalonnage, upscale, HDR, sauver un dialogue ou une prise, reshoots."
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
              <video poster={stage.poster} muted loop autoPlay playsInline preload="none" aria-hidden="true" width="640" height="360">
                <source src={`/methode/${stage.loop}.webm`} type="video/webm" />
                <source src={`/methode/${stage.loop}.mp4`} type="video/mp4" />
              </video>
              <div><h3 className="display">{stage.label}</h3><p>{stage.description}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
