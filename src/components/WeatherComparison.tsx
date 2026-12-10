"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Avant / après météo sur un même plan.
 * Gauche : le rush tel que tourné. Droite : le même plan refait sous la neige ou la pluie.
 * Les deux vidéos sont recalées en continu pour rester image à image.
 */
const VERSIONS = {
  neige: { label: "Neige", src: "/films/raccord-meteo/neige.mp4", poster: "/films/raccord-meteo/neige.jpg" },
  pluie: { label: "Pluie forte", src: "/films/raccord-meteo/pluie.mp4", poster: "/films/raccord-meteo/pluie.jpg" },
} as const;
type Version = keyof typeof VERSIONS;

export default function WeatherComparison() {
  const [cut, setCut] = useState(50);
  const [version, setVersion] = useState<Version>("neige");
  const base = useRef<HTMLVideoElement>(null);
  const after = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let frame = 0;
    const sync = () => {
      const a = base.current, b = after.current;
      if (a && b && b.readyState >= 2) {
        if (Math.abs(b.currentTime - a.currentTime) > 0.08) b.currentTime = a.currentTime;
        if (a.paused !== b.paused) (a.paused ? b.pause() : b.play().catch(() => {}));
      }
      frame = requestAnimationFrame(sync);
    };
    frame = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(frame);
  }, [version]);

  const current = VERSIONS[version];
  return (
    <figure className="weather-study">
      <div className="weather-switch" role="group" aria-label="Choisir la météo">
        {(Object.keys(VERSIONS) as Version[]).map(key => (
          <button key={key} type="button" aria-pressed={version === key} onClick={() => setVersion(key)}>
            {VERSIONS[key].label}
          </button>
        ))}
      </div>
      <div className="compare-frame">
        <video ref={base} src="/films/raccord-meteo/original.mp4" poster="/films/raccord-meteo/original.jpg"
          width="1280" height="720" autoPlay muted loop playsInline preload="metadata"
          aria-label="Plan tourné : un homme marche dans une forêt brumeuse" />
        <div className="weather-overlay" style={{ clipPath: `inset(0 0 0 ${cut}%)` }}>
          <video key={version} ref={after} src={current.src} poster={current.poster}
            width="1280" height="720" autoPlay muted loop playsInline preload="metadata"
            aria-label={`Le même plan, refait sous ${version === "neige" ? "la neige" : "une pluie forte"}`} />
        </div>
        <span className="weather-tag weather-tag-left" aria-hidden="true">Tourné</span>
        <span className="weather-tag weather-tag-right" aria-hidden="true">{current.label}</span>
        <span className="weather-cut" aria-hidden="true" style={{ left: `${cut}%` }} />
      </div>
      <figcaption><label>Glissez pour comparer le plan tourné et sa version {current.label.toLowerCase()}
        <input className="compare-control" type="range" min="0" max="100" value={cut}
          onChange={event => setCut(Number(event.target.value))} aria-valuetext={`${cut} % du plan tourné`} />
      </label></figcaption>
    </figure>
  );
}
