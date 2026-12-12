"use client";

import { useState } from "react";
import "./realisations.css";

/*
 * Réalisations · avant / après (Déclics, La Voix du Perroquet, Ado).
 * Repris de la maquette « Jenial — Portfolio avant/après » (landing jenial.app).
 * Médias dans public/realisations/.
 */

const R = "/realisations";

type Take = { src: string; label: string };

const declicsPairs = [
  {
    label: "Planche 3C · Kenya",
    board: `${R}/declics-3c-planche.jpg`,
    still: `${R}/declics-3c-plan.jpg`,
    video: `${R}/declics-3c-plan.mp4`,
    after: "Après · le plan animé",
    caption:
      "Il y a 3,3 millions d’années, au bord du lac Turkana : des chasseurs taillent la pierre. Planche 3C → plan animé SQ0020-0030.",
    boardAlt: "Planche storyboard noir et blanc : quatre hommes taillent des pierres dans la savane",
    afterAlt: "Plan animé : les mêmes silhouettes au coucher du soleil",
  },
  {
    label: "Planche 1D · le salon",
    board: `${R}/declics-1d-planche.jpg`,
    still: `${R}/declics-1d-plan.jpg`,
    video: `${R}/declics-1d-plan.mp4`,
    after: "Après · le plan animé",
    caption: "Le fils travaille son exposé, Sofia entre dans la pièce. Planche 1D → plan animé SQ0010-0040.",
    boardAlt: "Planche storyboard : le fils à son bureau, Sofia debout à côté",
    afterAlt: "Plan animé : les deux silhouettes dans un salon bleu nuit",
  },
  {
    label: "Planche 3B · le doigt",
    board: `${R}/declics-3b-planche.jpg`,
    still: `${R}/declics-3b-concept.jpg`,
    video: "",
    after: "Après · le concept IA",
    caption: "Le fils pointe l’extérieur au hasard, crash zoom. Planche 3B → concept IA SQ0020-0020.",
    boardAlt: "Planche storyboard : silhouette du fils qui pointe du doigt",
    afterAlt: "Concept IA : la même silhouette, lumières de la ville en bokeh",
  },
];

const declicsEpisodes = [
  { src: `${R}/declics-e202-cafe.jpg`, alt: "Silhouettes d’un couple à une table de café, lumière ambrée", label: "E202 · terrasse de café" },
  { src: `${R}/declics-e204-usine.jpg`, alt: "Silhouette d’une usine à contre-jour", label: "E204 · usine au crépuscule" },
  { src: `${R}/declics-e205-asie.jpg`, alt: "Silhouette d’un homme au chapeau conique, montagnes dans la brume", label: "E205 · Asie, premières poteries" },
  { src: `${R}/declics-e205-salon.jpg`, alt: "Silhouette du fils dans un salon éclairé par un écran", label: "E205 · le salon, la nuit" },
];

const perroquetTakes: Take[] = [
  { src: `${R}/perroquet-prise-1.webp`, label: "Prise 1 · retenue" },
  { src: `${R}/perroquet-prise-2.webp`, label: "Prise 2" },
  { src: `${R}/perroquet-prise-3.webp`, label: "Prise 3" },
  { src: `${R}/perroquet-prise-4.webp`, label: "Prise 4" },
  { src: `${R}/perroquet-prise-5.webp`, label: "Prise 5 · écartée (point)" },
];

const adoTakes: Take[] = [
  { src: `${R}/ado-p001-v1.jpg`, label: "Version 1" },
  { src: `${R}/ado-p001-v2.jpg`, label: "Version 2" },
  { src: `${R}/ado-p001-v3.jpg`, label: "Version 3" },
  { src: `${R}/ado-p001-v4.jpg`, label: "Version 4" },
  { src: `${R}/ado-plaque-lumiere.jpg`, label: "Plaque de lumière du film" },
];

const filters = [
  ["all", "Tout"],
  ["serie", "Série"],
  ["previs", "Prévisualisation"],
  ["court", "Court métrage"],
] as const;
type Filter = (typeof filters)[number][0];

/** Curseur avant / après : l'image « après » est dessous, l'« avant » est rognée à droite. */
function Compare({
  before,
  after,
  ratio,
  label,
}: {
  before: React.ReactNode;
  after: React.ReactNode;
  ratio: string;
  label: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div className="rz-compare" style={{ aspectRatio: ratio }}>
      {after}
      <div className="rz-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before}
      </div>
      <div className="rz-bar" style={{ left: `${pos}%` }} aria-hidden="true">
        <span>⇄</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={label}
      />
    </div>
  );
}

function Takes({
  list,
  selected,
  onPick,
  ratio,
}: {
  list: Take[];
  selected: number;
  onPick: (i: number) => void;
  ratio: string;
}) {
  return (
    <div className="rz-takes">
      {list.map((t, i) => (
        <button
          key={t.src}
          type="button"
          className="rz-take"
          aria-pressed={i === selected}
          aria-label={`Afficher ${t.label}`}
          onClick={() => onPick(i)}
        >
          <img src={t.src} alt="" loading="lazy" style={{ aspectRatio: ratio }} />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function Realisations() {
  const [filter, setFilter] = useState<Filter>("all");
  const [dc, setDc] = useState(0);
  const [vdp, setVdp] = useState(0);
  const [ado, setAdo] = useState(0);
  const pair = declicsPairs[dc];
  const show = (k: Filter) => filter === "all" || filter === k;

  return (
    <section className="rz" id="realisations" aria-labelledby="rz-titre">
      <div className="wrap">
        <header className="rz-head">
          <p className="rz-kicker">↳ Réalisations · du texte au plan</p>
          <h2 id="rz-titre" className="display">
            Des films, <em>pas des démos.</em>
          </h2>
          <p className="rz-lede">
            Trois projets réels. Chaque fiche montre le point de départ, le plan obtenu et les versions écartées.
          </p>
          <div className="rz-chips" role="group" aria-label="Filtrer les projets">
            {filters.map(([k, l]) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {l}
              </button>
            ))}
          </div>
        </header>

        {show("serie") && (
          <article className="rz-card" aria-labelledby="rz-declics">
            <div className="rz-split">
              <div className="rz-text">
                <p className="rz-meta">Série · ARTE · 13 × 24 min · mai à décembre 2025</p>
                <h3 id="rz-declics" className="display">Déclics</h3>
                <p className="rz-tag">Là où est né Jenial</p>
                <dl className="rz-stats">
                  <div><dt>plans IA produits</dt><dd className="display">400+</dd></div>
                  <div><dt>des plans de la série</dt><dd className="display">70 %</dd></div>
                  <div><dt>du budget des premières saisons</dt><dd className="display">&lt; 50 %</dd></div>
                  <div><dt>pour 13 × 24 min</dt><dd className="display">6 mois</dd></div>
                </dl>
                <p>
                  Saison 2 de la série de vulgarisation scientifique d’ARTE, en théâtre d’ombres. Le plus dur :
                  des silhouettes qui doivent rester lisibles et identiques d’un plan à l’autre. Nous avons
                  construit nos propres workflows pour y arriver, puis livré la série pour la diffusion.
                </p>
                <p className="rz-talk">
                  Retour d’expérience présenté au SATIS 2025.{" "}
                  <a
                    href="https://www.moovee.tech/content/agents-ia-et-metiers-audiovisuels"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Voir la table ronde « Agents IA et métiers audiovisuels »
                  </a>
                </p>
                <p className="rz-chain">
                  Storyboard → tri des plans → style par lumière et décor → composition → génération par lots →
                  reprises, contrôle et livraison
                </p>
              </div>
              <figure className="rz-figure">
                <div className="rz-labels">
                  <span>Avant · la planche storyboard</span>
                  <span>{pair.after}</span>
                </div>
                <Compare
                  key={dc}
                  ratio="16/9"
                  label="Glisser pour comparer la planche et l’image finale"
                  before={<img src={pair.board} alt={pair.boardAlt} className="rz-board" />}
                  after={
                    pair.video ? (
                      <video src={pair.video} poster={pair.still} autoPlay muted loop playsInline aria-label={pair.afterAlt} />
                    ) : (
                      <img src={pair.still} alt={pair.afterAlt} />
                    )
                  }
                />
                <figcaption>{pair.caption}</figcaption>
                <div className="rz-takes rz-takes-3">
                  {declicsPairs.map((p, i) => (
                    <button
                      key={p.label}
                      type="button"
                      className="rz-take"
                      aria-pressed={i === dc}
                      aria-label={`Afficher ${p.label}`}
                      onClick={() => setDc(i)}
                    >
                      <img src={p.board} alt="" loading="lazy" className="rz-board" />
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </figure>
            </div>
            <div className="rz-episodes">
              <p className="rz-meta">Déclics · une même direction d’un épisode à l’autre</p>
              <div>
                {declicsEpisodes.map((e) => (
                  <figure key={e.src}>
                    <img src={e.src} alt={e.alt} loading="lazy" />
                    <figcaption>{e.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </article>
        )}

        {show("previs") && (
          <article className="rz-card" aria-labelledby="rz-perroquet">
            <p className="rz-meta">Prévisualisation · long métrage en préparation</p>
            <h3 id="rz-perroquet" className="display">La Voix du Perroquet</h3>
            <p className="rz-tag">Storyboard réaliste · fait dans Cinem-IA</p>
            <div className="rz-split">
              <div className="rz-script">
                <p className="rz-meta">Avant · le texte</p>
                <p className="rz-slug">INT. Maison d’UGI</p>
                <p>UGI, 10 ans, et PACO, le perroquet vert et bleu — mémoire vivante de la maison, miroir sonore d’UGI.</p>
                <p>Couleurs chaudes. Objets marocains, cubains, manouches.</p>
                <p className="rz-meta">Extrait du séquencier · 34 séquences</p>
              </div>
              <figure className="rz-figure">
                <div className="rz-labels">
                  <span>Avant · le storyboard</span>
                  <span>Après · le plan réaliste</span>
                </div>
                <Compare
                  ratio="3/2"
                  label="Glisser pour comparer le storyboard et le plan"
                  before={
                    <img
                      src={`${R}/perroquet-storyboard.jpg`}
                      alt="Storyboard au crayon : UGI assis face à Paco sur son perchoir"
                    />
                  }
                  after={
                    <img
                      src={perroquetTakes[vdp].src}
                      alt="UGI assis face à Paco dans le salon, lumière de fin d’après-midi"
                    />
                  }
                />
              </figure>
            </div>
            <p className="rz-meta rz-takes-title">Les prises · régénérer ajoute une version, rien n’est écrasé</p>
            <Takes list={perroquetTakes} selected={vdp} onPick={setVdp} ratio="3/2" />
            <div className="rz-cta">
              <a className="button" href="/brief">Le même pour mon film</a>
              <a className="button secondary" href="https://jenial.app/#beta-form">Le faire moi-même</a>
              <span className="rz-meta">Outils : Storyboard · Personnages cohérents · Versions</span>
            </div>
          </article>
        )}

        {show("court") && (
          <article className="rz-card" aria-labelledby="rz-ado">
            <p className="rz-meta">Court métrage IA · en préparation</p>
            <h3 id="rz-ado" className="display">Ado</h3>
            <p className="rz-tag">Fait avec Jenial Studio</p>
            <dl className="rz-stats">
              <div><dt>pages de scénario</dt><dd className="display">19</dd></div>
              <div><dt>plans découpés</dt><dd className="display">245</dd></div>
              <div><dt>durée du film</dt><dd className="display">18:01</dd></div>
              <div><dt>trou ni doublon</dt><dd className="display">0</dd></div>
            </dl>
            <div className="rz-split">
              <div className="rz-script">
                <p className="rz-meta">Avant · le scénario</p>
                <p className="rz-slug">Séq. 1 — Ext. Parc — Jour · Flash-back</p>
                <p>
                  Dans un parc, deux jeunes enfants jouent. L’un, Franck, est sur un camion qu’il fait avancer avec ses
                  pieds. L’autre, Alex, convoite le camion.
                </p>
                <p className="rz-meta">Découpage : plan p001 · plan d’ensemble · 24 mm</p>
              </div>
              <figure className="rz-figure">
                <div className="rz-labels">
                  <span>Après · plan p001</span>
                </div>
                <img
                  className="rz-single"
                  src={adoTakes[ado].src}
                  alt="Plan d’ensemble d’un parc martiniquais sous un flamboyant en fleur, deux enfants et un camion jouet"
                />
              </figure>
            </div>
            <Takes list={adoTakes} selected={ado} onPick={setAdo} ratio="16/9" />
          </article>
        )}
      </div>
    </section>
  );
}
