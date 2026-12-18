"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/i18n/useLocale";
import type { Locale } from "@/i18n/config";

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
  { file: "07-animation-atelier-robot_v001", label: "Animation", alt: "Dans un atelier d'inventeur, un petit robot en animation 3D s'anime sur l'établi" },
];

/** Traductions des libellés et descriptions, dans l'ordre de GENRE_CLIPS. */
const CLIP_COPY: Record<Exclude<Locale, "fr">, { label: string; alt: string }[]> = {
  en: [
    { label: "Western", alt: "A street duel in a Wild West town: the cavalry charges, the two gunmen dive aside" },
    { label: "Science fiction", alt: "An astronaut floats near a space station, Earth in the background" },
    { label: "Thriller", alt: "A detective discovers a crime scene by flashlight" },
    { label: "Action", alt: "A man leaps from car to car in a traffic jam, chased by wolfdogs" },
    { label: "Black-and-white period film", alt: "A 1940s film set: a spotlight falls during the take" },
    { label: "Musical, 3D character", alt: "A singer performs a duet on stage with a 3D animated rabbit" },
    { label: "Animation", alt: "In an inventor's workshop, a small 3D-animated robot comes to life on the workbench" },
  ],
  es: [
    { label: "Wéstern", alt: "Duelo en la calle de un pueblo del Oeste: la caballería carga, los dos pistoleros se lanzan a un lado" },
    { label: "Ciencia ficción", alt: "Un astronauta flota junto a una estación espacial, con la Tierra al fondo" },
    { label: "Thriller", alt: "Una investigadora descubre la escena de un crimen con una linterna" },
    { label: "Acción", alt: "Un hombre salta de coche en coche en un atasco, perseguido por perros lobo" },
    { label: "Película de época, blanco y negro", alt: "Un plató de los años 40: un foco cae en plena escena" },
    { label: "Musical, personaje 3D", alt: "Una cantante a dúo en el escenario con un conejo animado en 3D" },
    { label: "Animación", alt: "En el taller de un inventor, un pequeño robot animado en 3D cobra vida sobre el banco" },
  ],
  ar: [
    { label: "ويسترن", alt: "مبارزة في شارع بلدة من الغرب الأمريكي: الخيّالة تندفع والمسلّحان يقفزان جانبًا" },
    { label: "خيال علمي", alt: "رائد فضاء يطفو قرب محطة فضائية والأرض في الخلفية" },
    { label: "تشويق", alt: "محقّقة تكتشف مسرح جريمة على ضوء مصباح يدوي" },
    { label: "أكشن", alt: "رجل يقفز من سيارة إلى أخرى في زحمة السير وتطارده كلاب ذئبية" },
    { label: "فيلم تاريخي بالأبيض والأسود", alt: "موقع تصوير من أربعينيات القرن الماضي: كشّاف يسقط أثناء المشهد" },
    { label: "فيلم موسيقي، شخصية ثلاثية الأبعاد", alt: "مغنّية تؤدي دويتو على المسرح مع أرنب متحرّك ثلاثي الأبعاد" },
    { label: "رسوم متحركة", alt: "في ورشة مخترع، روبوت صغير متحرّك ثلاثي الأبعاد يدبّ فيه النشاط على طاولة العمل" },
  ],
};

const HEAD_COPY: Record<Locale, { line1: string; line2: string; sub: string }> = {
  fr: { line1: "Tous les genres.", line2: "Qualité cinéma.", sub: "Des plans réalisés par notre studio, avec la méthode que nous appliquons à vos films." },
  en: { line1: "Every genre.", line2: "Cinema quality.", sub: "Shots made by our studio, with the same method we apply to your films." },
  es: { line1: "Todos los géneros.", line2: "Calidad de cine.", sub: "Planos realizados por nuestro estudio, con el mismo método que aplicamos a sus películas." },
  ar: { line1: "كل الأنواع.", line2: "بجودة سينمائية.", sub: "لقطات أنجزها الاستوديو بالمنهجية نفسها التي نطبّقها على أفلامكم." },
};

export default function GenreReel() {
  const locale = useLocale();
  const head = HEAD_COPY[locale];
  const clips = GENRE_CLIPS.map((g, i) => (locale === "fr" ? g : { ...g, ...CLIP_COPY[locale][i] }));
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
            {head.line1}
            <br />
            <span>{head.line2}</span>
          </h2>
          <p>{head.sub}</p>
        </div>
        <ul className="genre-reel-grid">
          {clips.map((g) => (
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
