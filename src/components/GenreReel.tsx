"use client";

import { useEffect, useRef } from "react";

/**
 * « Tous les genres » : six plans muets en boucle, fabriqués par le studio.
 * Placé sur l'accueil juste après « Où en est votre film ? » pour montrer
 * la qualité image et l'étendue des genres dès le premier écran de scroll.
 *
 * Fichiers : public/process/NN-etape-genre_vNNN.{webm,mp4,jpg}
 * (sources et script de conversion : gif-process/scripts/convert_process_clips.sh).
 * Les clips ne se chargent et ne jouent qu'une fois visibles, se mettent en
 * pause hors écran, et restent sur leur image fixe si le visiteur a demandé
 * moins d'animations.
 */
export const GENRE_CLIPS: { file: string; label: string; alt: string }[] = [
  { file: "01-brief-western_v002", label: "Western", alt: "Duel dans la rue d'une ville de l'Ouest : la cavalerie charge, les deux tireurs se jettent sur le côté" },
  { file: "04-animation-espace_v001", label: "Science-fiction", alt: "Un astronaute flotte près d'une station, la Terre en fond" },
  { file: "03-images-cles-neo-noir_v001", label: "Thriller", alt: "Une enquêtrice découvre une scène de crime à la lampe torche" },
  { file: "05-post-prod-action_v001", label: "Action", alt: "Un homme saute de voiture en voiture dans un embouteillage, poursuivi par des chiens-loups" },
  { file: "02-direction-hollywood-nb_v001", label: "Film d'époque, noir et blanc", alt: "Plateau de tournage des années 40, un projecteur tombe pendant la scène" },
  { file: "06-livraison-film-musical_v001", label: "Film musical, personnage 3D", alt: "Une chanteuse en duo sur scène avec un lapin en animation 3D" },
];

export default function GenreReel() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.25 },
    );
    el.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <section className="genre-reel" aria-labelledby="genre-reel-title" ref={root}>
      <div className="container-x">
        <div className="genre-reel-head">
          <h2 className="display" id="genre-reel-title">
            Tous les genres.
            <br />
            <span>Qualité cinéma.</span>
          </h2>
          <p>
            Six plans réalisés par notre studio, avec la méthode que nous
            appliquons à vos films.
          </p>
        </div>
        <ul className="genre-reel-grid">
          {GENRE_CLIPS.map((g) => (
            <li key={g.file}>
              <figure>
                <video muted loop playsInline preload="none" poster={`/process/${g.file}.jpg`} aria-label={g.alt}>
                  <source src={`/process/${g.file}.webm`} type="video/webm" />
                  <source src={`/process/${g.file}.mp4`} type="video/mp4" />
                </video>
                <figcaption className="mono">{g.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
