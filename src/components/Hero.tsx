"use client";

import { useEffect, useRef, useState } from "react";
import films from "@/lib/production-films.json";
import "./production.css";

const words = ["BRIEF", "SCRIPT", "PLAN", "PREVIZ", "TEASER"];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const wantsPlay = useRef(false);
  const film = films[index];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    wantsPlay.current = !preference.matches;
    if (wantsPlay.current) video.current?.play().catch(() => {});
    function motionChanged() {
      if (preference.matches) {
        wantsPlay.current = false;
        video.current?.pause();
      }
    }
    preference.addEventListener("change", motionChanged);
    return () => preference.removeEventListener("change", motionChanged);
  }, []);

  useEffect(() => {
    const reel = strip.current;
    const active = reel?.children[index] as HTMLElement | undefined;
    if (reel && active) reel.scrollLeft = active.offsetLeft - reel.offsetLeft;
  }, [index]);

  function select(next: number) {
    wantsPlay.current = true;
    setFailed(false);
    if (next === index) video.current?.play().catch(() => {});
    else setIndex(next);
  }

  return (
    <section className="production cinema-reel" aria-label="Films du studio">
      <div className="screen">
        <video key={film.id} ref={video} muted={muted} playsInline preload="metadata"
          src={film.src} poster={film.poster} aria-label={film.title}
          onLoadedData={() => { if (wantsPlay.current) video.current?.play().catch(() => {}); }}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => { setFailed(true); setPlaying(false); }}
          onEnded={() => select((index + 1) % films.length)} />
        <div className="screen-type container-x">
          <h1 className="display">
            DU <span className="sr-only">brief, du script, du plan, du previz ou du teaser,</span>
            <span className="word-cycle" aria-hidden="true">{words.map(word => <span key={word}>{word}</span>)}</span>
            <br />AU PIXEL.
          </h1>
        </div>
      </div>
      <div className="reel-tools container-x">
        <div className="reel-caption"><span>{film.title}</span><small>{index + 1} / {films.length}</small></div>
        <div className="transport">
          <button aria-label="Extrait précédent" onClick={() => select((index + films.length - 1) % films.length)}>‹</button>
          {failed ? <a href={film.src}>Ouvrir l’extrait</a> :
            <button onClick={() => {
              if (playing) { wantsPlay.current = false; video.current?.pause(); }
              else { wantsPlay.current = true; video.current?.play().catch(() => {}); }
            }}>{playing ? "Pause" : "Lecture"}</button>}
          <button aria-label={muted ? "Activer le son" : "Couper le son"} aria-pressed={!muted} onClick={() => setMuted(!muted)}>Son</button>
          <button aria-label="Extrait suivant" onClick={() => select((index + 1) % films.length)}>›</button>
        </div>
      </div>
      <div className="reel-thumbs container-x" ref={strip} role="group" aria-label="Choisir un extrait">
        {films.map((clip, i) => <button key={clip.id} aria-label={clip.title} aria-pressed={i === index}
          onClick={() => select(i)}><img alt="" src={clip.poster} loading="lazy" width="160" height="90" /></button>)}
      </div>
    </section>
  );
}
