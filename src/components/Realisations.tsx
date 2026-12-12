"use client";

import { useState } from "react";
import "./realisations.css";
import { useLocale } from "@/i18n/useLocale";
import { localePath } from "@/i18n/config";
import { REALISATIONS_COPY } from "@/i18n/content/realisations";

/*
 * Réalisations · avant / après (Déclics, La Voix du Perroquet, Ado).
 * Repris de la maquette « Jenial — Portfolio avant/après » (landing jenial.app).
 * Médias dans public/realisations/.
 */

const R = "/realisations";

type Take = { src: string; label: string };

/* Médias seulement : les textes sont dans REALISATIONS_COPY (même ordre). */
const declicsPairs = [
  { board: `${R}/declics-3c-planche.jpg`, still: `${R}/declics-3c-plan.jpg`, video: `${R}/declics-3c-plan.mp4` },
  { board: `${R}/declics-1d-planche.jpg`, still: `${R}/declics-1d-plan.jpg`, video: `${R}/declics-1d-plan.mp4` },
  { board: `${R}/declics-3b-planche.jpg`, still: `${R}/declics-3b-concept.jpg`, video: "" },
];

const declicsEpisodes = [
  `${R}/declics-e202-cafe.jpg`,
  `${R}/declics-e204-usine.jpg`,
  `${R}/declics-e205-asie.jpg`,
  `${R}/declics-e205-salon.jpg`,
];

const perroquetTakes = [1, 2, 3, 4, 5].map((n) => `${R}/perroquet-prise-${n}.webp`);

const adoTakes = [
  `${R}/ado-p001-v1.jpg`,
  `${R}/ado-p001-v2.jpg`,
  `${R}/ado-p001-v3.jpg`,
  `${R}/ado-p001-v4.jpg`,
  `${R}/ado-plaque-lumiere.jpg`,
];

const withLabels = (srcs: string[], labels: string[]): Take[] =>
  srcs.map((src, i) => ({ src, label: labels[i] ?? "" }));

const filters = ["all", "serie", "previs", "court"] as const;
type Filter = (typeof filters)[number];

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
    <div className="rz-compare" dir="ltr" style={{ aspectRatio: ratio }}>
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
  showLabel,
}: {
  list: Take[];
  selected: number;
  onPick: (i: number) => void;
  ratio: string;
  showLabel: (label: string) => string;
}) {
  return (
    <div className="rz-takes">
      {list.map((t, i) => (
        <button
          key={t.src}
          type="button"
          className="rz-take"
          aria-pressed={i === selected}
          aria-label={showLabel(t.label)}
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
  const locale = useLocale();
  const t = REALISATIONS_COPY[locale];
  const [filter, setFilter] = useState<Filter>("all");
  const [dc, setDc] = useState(0);
  const [vdp, setVdp] = useState(0);
  const [ado, setAdo] = useState(0);
  const pair = { ...declicsPairs[dc], ...t.declics.pairs[dc] };
  const show = (k: Filter) => filter === "all" || filter === k;

  return (
    <section className="rz" id="realisations" aria-labelledby="rz-titre">
      <div className="wrap">
        <header className="rz-head">
          <p className="rz-kicker">{t.kicker}</p>
          <h2 id="rz-titre" className="display">
            {t.title} <em>{t.titleEm}</em>
          </h2>
          <p className="rz-lede">
            {t.lede}
          </p>
          <div className="rz-chips" role="group" aria-label={t.filterAria}>
            {filters.map((k) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {t.filters[k]}
              </button>
            ))}
          </div>
        </header>

        {show("serie") && (
          <article className="rz-card" aria-labelledby="rz-declics">
            <div className="rz-split">
              <div className="rz-text">
                <p className="rz-meta">{t.declics.meta}</p>
                <h3 id="rz-declics" className="display">Déclics</h3>
                <p className="rz-tag">{t.declics.tag}</p>
                <dl className="rz-stats">
                  {t.declics.stats.map(([dt, dd]) => (
                    <div key={dt}><dt>{dt}</dt><dd className="display">{dd}</dd></div>
                  ))}
                </dl>
                <p>{t.declics.body}</p>
                <p className="rz-talk">
                  {t.declics.talk}{" "}
                  <a
                    href="https://www.moovee.tech/content/agents-ia-et-metiers-audiovisuels"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.declics.talkLink}
                  </a>
                </p>
                <p className="rz-chain">
                  {t.declics.chain}
                </p>
              </div>
              <figure className="rz-figure">
                <div className="rz-labels">
                  <span>{t.declics.before}</span>
                  <span>{pair.after}</span>
                </div>
                <Compare
                  key={dc}
                  ratio="16/9"
                  label={t.declics.compare}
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
                      key={p.board}
                      type="button"
                      className="rz-take"
                      aria-pressed={i === dc}
                      aria-label={t.show(t.declics.pairs[i].label)}
                      onClick={() => setDc(i)}
                    >
                      <img src={p.board} alt="" loading="lazy" className="rz-board" />
                      <span>{t.declics.pairs[i].label}</span>
                    </button>
                  ))}
                </div>
              </figure>
            </div>
            <div className="rz-episodes">
              <p className="rz-meta">{t.declics.episodesMeta}</p>
              <div>
                {declicsEpisodes.map((src, i) => (
                  <figure key={src}>
                    <img src={src} alt={t.declics.episodes[i].alt} loading="lazy" />
                    <figcaption>{t.declics.episodes[i].label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </article>
        )}

        {show("previs") && (
          <article className="rz-card" aria-labelledby="rz-perroquet">
            <p className="rz-meta">{t.perroquet.meta}</p>
            <h3 id="rz-perroquet" className="display">La Voix du Perroquet</h3>
            <p className="rz-tag">{t.perroquet.tag}</p>
            <div className="rz-split">
              <div className="rz-script">
                <p className="rz-meta">{t.perroquet.beforeText}</p>
                <p className="rz-slug">{t.perroquet.slug}</p>
                {t.perroquet.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="rz-meta">{t.perroquet.sequencer}</p>
              </div>
              <figure className="rz-figure">
                <div className="rz-labels">
                  <span>{t.perroquet.beforeBoard}</span>
                  <span>{t.perroquet.afterShot}</span>
                </div>
                <Compare
                  ratio="3/2"
                  label={t.perroquet.compare}
                  before={
                    <img
                      src={`${R}/perroquet-storyboard.jpg`}
                      alt={t.perroquet.boardAlt}
                    />
                  }
                  after={
                    <img
                      src={perroquetTakes[vdp]}
                      alt={t.perroquet.afterAlt}
                    />
                  }
                />
              </figure>
            </div>
            <p className="rz-meta rz-takes-title">{t.perroquet.takesTitle}</p>
            <Takes list={withLabels(perroquetTakes, t.perroquet.takes)} selected={vdp} onPick={setVdp} ratio="3/2" showLabel={t.show} />
            <div className="rz-cta">
              <a className="button" href={localePath(locale, "/brief")}>{t.perroquet.ctaSame}</a>
              <a className="button secondary" href="https://jenial.app/#beta-form">{t.perroquet.ctaSelf}</a>
              <span className="rz-meta">{t.perroquet.tools}</span>
            </div>
          </article>
        )}

        {show("court") && (
          <article className="rz-card" aria-labelledby="rz-ado">
            <p className="rz-meta">{t.ado.meta}</p>
            <h3 id="rz-ado" className="display">Ado</h3>
            <p className="rz-tag">{t.ado.tag}</p>
            <dl className="rz-stats">
              {t.ado.stats.map(([dt, dd]) => (
                <div key={dt}><dt>{dt}</dt><dd className="display">{dd}</dd></div>
              ))}
            </dl>
            <div className="rz-split">
              <div className="rz-script">
                <p className="rz-meta">{t.ado.beforeScript}</p>
                <p className="rz-slug">{t.ado.slug}</p>
                <p>{t.ado.text}</p>
                <p className="rz-meta">{t.ado.breakdown}</p>
              </div>
              <figure className="rz-figure">
                <div className="rz-labels">
                  <span>{t.ado.after}</span>
                </div>
                <img
                  className="rz-single"
                  src={adoTakes[ado]}
                  alt={t.ado.alt}
                />
              </figure>
            </div>
            <Takes list={withLabels(adoTakes, t.ado.takes)} selected={ado} onPick={setAdo} ratio="16/9" showLabel={t.show} />
          </article>
        )}
      </div>
    </section>
  );
}
