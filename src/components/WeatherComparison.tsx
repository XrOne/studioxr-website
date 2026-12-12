"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/useLocale";
import type { Locale } from "@/i18n/config";

/**
 * Avant / après météo sur un même plan.
 * Gauche : le rush tel que tourné. Droite : le même plan refait sous la neige ou la pluie.
 * Les deux vidéos sont recalées en continu pour rester image à image.
 */
const VERSIONS = {
  neige: { src: "/films/raccord-meteo/neige.mp4", poster: "/films/raccord-meteo/neige.jpg" },
  pluie: { src: "/films/raccord-meteo/pluie.mp4", poster: "/films/raccord-meteo/pluie.jpg" },
} as const;
type Version = keyof typeof VERSIONS;

const COPY: Record<Locale, {
  labels: Record<Version, string>;
  choose: string;
  shotAria: string;
  afterAria: Record<Version, string>;
  shot: string;
  slider: (label: string) => string;
  valueText: (n: number) => string;
}> = {
  fr: {
    labels: { neige: "Neige", pluie: "Pluie forte" },
    choose: "Choisir la météo",
    shotAria: "Plan tourné : un homme marche dans une forêt brumeuse",
    afterAria: { neige: "Le même plan, refait sous la neige", pluie: "Le même plan, refait sous une pluie forte" },
    shot: "Tourné",
    slider: (l) => `Glissez pour comparer le plan tourné et sa version ${l.toLowerCase()}`,
    valueText: (n) => `${n} % du plan tourné`,
  },
  en: {
    labels: { neige: "Snow", pluie: "Heavy rain" },
    choose: "Choose the weather",
    shotAria: "Original shot: a man walks through a misty forest",
    afterAria: { neige: "The same shot, redone in snow", pluie: "The same shot, redone in heavy rain" },
    shot: "Shot",
    slider: (l) => `Drag to compare the original shot with its ${l.toLowerCase()} version`,
    valueText: (n) => `${n}% original shot`,
  },
  es: {
    labels: { neige: "Nieve", pluie: "Lluvia intensa" },
    choose: "Elegir el clima",
    shotAria: "Plano rodado: un hombre camina por un bosque con niebla",
    afterAria: { neige: "El mismo plano, rehecho con nieve", pluie: "El mismo plano, rehecho con lluvia intensa" },
    shot: "Rodado",
    slider: (l) => `Deslice para comparar el plano rodado y su versión ${l.toLowerCase()}`,
    valueText: (n) => `${n} % del plano rodado`,
  },
  ar: {
    labels: { neige: "ثلج", pluie: "مطر غزير" },
    choose: "اختيار الطقس",
    shotAria: "اللقطة المصوّرة: رجل يمشي في غابة يلفّها الضباب",
    afterAria: { neige: "اللقطة نفسها، أُعيدت تحت الثلج", pluie: "اللقطة نفسها، أُعيدت تحت مطر غزير" },
    shot: "مصوّرة",
    slider: (l) => `اسحبوا للمقارنة بين اللقطة المصوّرة ونسخة «${l}»`,
    valueText: (n) => `${n}% من اللقطة المصوّرة`,
  },
};

export default function WeatherComparison() {
  const t = COPY[useLocale()];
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

  const current = { ...VERSIONS[version], label: t.labels[version] };
  return (
    <figure className="weather-study">
      <div className="weather-switch" role="group" aria-label={t.choose}>
        {(Object.keys(VERSIONS) as Version[]).map(key => (
          <button key={key} type="button" aria-pressed={version === key} onClick={() => setVersion(key)}>
            {t.labels[key]}
          </button>
        ))}
      </div>
      <div className="compare-frame" dir="ltr">
        <video ref={base} src="/films/raccord-meteo/original.mp4" poster="/films/raccord-meteo/original.jpg"
          width="1280" height="720" autoPlay muted loop playsInline preload="metadata"
          aria-label={t.shotAria} />
        <div className="weather-overlay" style={{ clipPath: `inset(0 0 0 ${cut}%)` }}>
          <video key={version} ref={after} src={current.src} poster={current.poster}
            width="1280" height="720" autoPlay muted loop playsInline preload="metadata"
            aria-label={t.afterAria[version]} />
        </div>
        <span className="weather-tag weather-tag-left" aria-hidden="true">{t.shot}</span>
        <span className="weather-tag weather-tag-right" aria-hidden="true">{current.label}</span>
        <span className="weather-cut" aria-hidden="true" style={{ left: `${cut}%` }} />
      </div>
      <figcaption><label>{t.slider(current.label)}
        <input dir="ltr" className="compare-control" type="range" min="0" max="100" value={cut}
          onChange={event => setCut(Number(event.target.value))} aria-valuetext={t.valueText(cut)} />
      </label></figcaption>
    </figure>
  );
}
