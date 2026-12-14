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

/** Pas du clavier sur la poignée (en points de pourcentage). */
const STEP = 2;
const PAGE = 10;
/** Au doigt : écart (px) qui distingue un glissé horizontal d'un défilement de la page. */
const SLOP = 6;

export default function WeatherComparison() {
  const t = COPY[useLocale()];
  const [cut, setCut] = useState(50);
  const [version, setVersion] = useState<Version>("neige");
  const base = useRef<HTMLVideoElement>(null);
  const after = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ id: number; x: number; y: number; grip: number; active: boolean } | null>(null);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const a = base.current, b = after.current;
      if (a && b && b.readyState >= 2) {
        if (Math.abs(b.currentTime - a.currentTime) > 0.08) b.currentTime = a.currentTime;
        if (a.paused !== b.paused) (a.paused ? b.pause() : b.play().catch(() => {}));
      }
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [version]);

  /** Place la barre sous le pointeur (moins l'écart pris en saisissant la poignée). */
  const moveTo = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect();
    if (!box || box.width === 0) return;
    const x = clientX - (gesture.current?.grip ?? 0);
    setCut(Math.round(Math.min(100, Math.max(0, ((x - box.left) / box.width) * 100)) * 10) / 10);
  };
  const grab = (el: HTMLDivElement, id: number) => {
    if (gesture.current) gesture.current.active = true;
    el.setPointerCapture?.(id);
    el.classList.add("is-dragging");
  };

  // On glisse partout sur l'image. Souris : tout de suite. Doigt : sur la poignée
  // tout de suite, ailleurs dès que le geste part à l'horizontale (un geste
  // vertical laisse défiler la page) ; un simple toucher place la barre.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const onHandle = handle.current?.contains(e.target as Node) ?? false;
    const knob = handle.current?.getBoundingClientRect();
    const grip = onHandle && knob ? e.clientX - (knob.left + knob.width / 2) : 0;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, grip, active: false };
    if (e.pointerType === "mouse" || onHandle) {
      grab(e.currentTarget, e.pointerId);
      if (!onHandle) moveTo(e.clientX);
    }
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (!g.active) {
      const dx = e.clientX - g.x;
      const dy = e.clientY - g.y;
      if (Math.abs(dx) < SLOP || Math.abs(dx) < Math.abs(dy)) return;
      grab(e.currentTarget, e.pointerId);
    }
    moveTo(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (!g.active && Math.hypot(e.clientX - g.x, e.clientY - g.y) < SLOP) moveTo(e.clientX);
    gesture.current = null;
    e.currentTarget.classList.remove("is-dragging");
  };
  const onPointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    gesture.current = null;
    e.currentTarget.classList.remove("is-dragging");
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, (v: number) => number> = {
      ArrowLeft: (v) => v - STEP,
      ArrowDown: (v) => v - STEP,
      ArrowRight: (v) => v + STEP,
      ArrowUp: (v) => v + STEP,
      PageDown: (v) => v - PAGE,
      PageUp: (v) => v + PAGE,
      Home: () => 0,
      End: () => 100,
    };
    const next = keys[e.key];
    if (!next) return;
    e.preventDefault();
    setCut((v) => Math.min(100, Math.max(0, Math.round(next(v)))));
  };

  const current = { ...VERSIONS[version], label: t.labels[version] };
  const value = Math.round(cut);
  return (
    <figure className="weather-study">
      <div className="weather-switch" role="group" aria-label={t.choose}>
        {(Object.keys(VERSIONS) as Version[]).map(key => (
          <button key={key} type="button" aria-pressed={version === key} onClick={() => setVersion(key)}>
            {t.labels[key]}
          </button>
        ))}
      </div>
      <div ref={frame} className="compare-frame weather-frame" dir="ltr"
        onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}>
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
        <div ref={handle} className="weather-handle" style={{ left: `${cut}%` }}
          role="slider" tabIndex={0} aria-orientation="horizontal"
          aria-label={t.slider(current.label)} aria-valuemin={0} aria-valuemax={100}
          aria-valuenow={value} aria-valuetext={t.valueText(value)} onKeyDown={onKeyDown}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
            <path d="M10 5.5 2.5 12l7.5 6.5zM14 5.5l7.5 6.5-7.5 6.5z" fill="currentColor" />
          </svg>
        </div>
      </div>
      <figcaption>{t.slider(current.label)}</figcaption>
    </figure>
  );
}
