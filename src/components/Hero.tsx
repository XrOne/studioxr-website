"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import films from "@/lib/production-films.json";
import { useLocale } from "@/i18n/useLocale";
import type { Locale } from "@/i18n/config";
import "./production.css";

/** Textes du hero. Le titre est « DU <mot> AU PIXEL. », le mot change en boucle. */
const COPY: Record<Locale, {
  before: string; after: string; words: string[]; srWords: string;
  section: string; prev: string; next: string; play: string; pause: string;
  soundOn: string; soundOff: string; open: string; choose: string;
}> = {
  fr: {
    before: "DU", after: "AU PIXEL.", words: ["BRIEF", "SCRIPT", "PLAN", "PREVIZ", "TEASER"],
    srWords: "brief, du script, du plan, du previz ou du teaser,",
    section: "Films du studio", prev: "Extrait précédent", next: "Extrait suivant",
    play: "Lire", pause: "Mettre en pause", soundOn: "Activer le son", soundOff: "Couper le son",
    open: "Ouvrir l’extrait", choose: "Choisir un extrait",
  },
  en: {
    before: "FROM", after: "TO PIXEL.", words: ["BRIEF", "SCRIPT", "SHOT", "PREVIZ", "TEASER"],
    srWords: "brief, script, shot, previz or teaser",
    section: "Studio films", prev: "Previous clip", next: "Next clip",
    play: "Play", pause: "Pause", soundOn: "Turn sound on", soundOff: "Mute",
    open: "Open the clip", choose: "Choose a clip",
  },
  es: {
    before: "DEL", after: "AL PÍXEL.", words: ["BRIEF", "GUION", "PLANO", "PREVIZ", "TEASER"],
    srWords: "brief, del guion, del plano, de la previz o del teaser,",
    section: "Películas del estudio", prev: "Fragmento anterior", next: "Fragmento siguiente",
    play: "Reproducir", pause: "Pausar", soundOn: "Activar el sonido", soundOff: "Silenciar",
    open: "Abrir el fragmento", choose: "Elegir un fragmento",
  },
  ar: {
    before: "من", after: "إلى البكسل.", words: ["الفكرة", "السيناريو", "اللقطة", "التصوّر المسبق", "التيزر"],
    srWords: "الفكرة أو السيناريو أو اللقطة أو التصوّر المسبق أو التيزر",
    section: "أفلام الاستوديو", prev: "المقطع السابق", next: "المقطع التالي",
    play: "تشغيل", pause: "إيقاف مؤقت", soundOn: "تشغيل الصوت", soundOff: "كتم الصوت",
    open: "فتح المقطع", choose: "اختيار مقطع",
  },
};

type Film = { id: string; title: string; src: string; poster: string; start?: number };
const reel = films as Film[];

/** Durée du fondu enchaîné entre deux plans (ms). Doit rester alignée sur production.css. */
const FADE_MS = 450;
const next = (i: number) => (i + 1) % reel.length;
const prev = (i: number) => (i + reel.length - 1) % reel.length;

/** Icônes du lecteur : pas de mots à l'écran, le nom du bouton est dans son aria-label. */
const svg = (children: React.ReactNode) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>
);
const ICONS = {
  prev: svg(<path d="M15 5l-7 7 7 7" />),
  next: svg(<path d="M9 5l7 7-7 7" />),
  play: svg(<path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none" />),
  pause: svg(<><rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none" /><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none" /></>),
  soundOn: svg(<><path d="M3.5 9.5h3.5l5-4v13l-5-4H3.5z" fill="currentColor" stroke="none" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /></>),
  soundOff: svg(<><path d="M3.5 9.5h3.5l5-4v13l-5-4H3.5z" fill="currentColor" stroke="none" /><path d="M16 9.5l5 5M21 9.5l-5 5" /></>),
};

/**
 * Lecteur du hero en double tampon : deux balises <video> superposées.
 * Le plan suivant est préchargé dans la balise cachée, calé sur sa première
 * image utile (`start`), puis on lance sa lecture et on fond les deux balises.
 * Plus de démontage de la balise ni d'affiche entre deux plans : c'était la
 * cause des « sauts » au début de chaque plan.
 */
export default function Hero() {
  const t = COPY[useLocale()];
  // Film chargé dans chaque tampon, et tampon visible.
  const [slots, setSlots] = useState<[number, number]>([0, next(0)]);
  const [active, setActive] = useState<0 | 1>(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  const videos = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const strip = useRef<HTMLDivElement>(null);
  const wantsPlay = useRef(false);
  const switching = useRef(false);
  const reduceMotion = useRef(false);

  const index = slots[active];
  const film = reel[index];
  const el = (slot: 0 | 1) => videos[slot].current;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = preference.matches;
    wantsPlay.current = !preference.matches;
    if (wantsPlay.current) el(0)?.play().catch(() => {});
    function motionChanged() {
      reduceMotion.current = preference.matches;
      if (preference.matches) {
        wantsPlay.current = false;
        el(0)?.pause();
        el(1)?.pause();
      }
    }
    preference.addEventListener("change", motionChanged);
    return () => preference.removeEventListener("change", motionChanged);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Garde la vignette active visible dans la bande.
  useEffect(() => {
    const row = strip.current;
    const thumb = row?.children[index] as HTMLElement | undefined;
    if (row && thumb) row.scrollLeft = thumb.offsetLeft - row.offsetLeft;
  }, [index]);

  // Seul le tampon visible a le son.
  useEffect(() => {
    const a = el(active);
    const b = el(active === 0 ? 1 : 0);
    if (a) a.muted = muted;
    if (b) b.muted = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muted, active]);

  /** Bascule vers `target` : préchargé dans le tampon caché, lancé, puis fondu. */
  const crossfadeTo = useCallback(
    (target: number) => {
      if (switching.current) return;
      const hidden: 0 | 1 = active === 0 ? 1 : 0;
      const incoming = el(hidden);
      const outgoing = el(active);
      if (!incoming) return;
      switching.current = true;
      setFailed(false);

      const go = () => {
        incoming.muted = muted;
        const start = () => {
          setActive(hidden);
          window.setTimeout(() => {
            outgoing?.pause();
            if (outgoing) outgoing.muted = true;
            // Précharge le plan d'après dans le tampon qui vient de disparaître.
            setSlots((s) => {
              const copy: [number, number] = [s[0], s[1]];
              copy[active] = next(target);
              return copy;
            });
            switching.current = false;
          }, reduceMotion.current ? 0 : FADE_MS);
        };
        if (wantsPlay.current) incoming.play().then(start, start);
        else start();
      };

      if (slots[hidden] === target && incoming.readyState >= 2) go();
      else {
        setSlots((s) => {
          const copy: [number, number] = [s[0], s[1]];
          copy[hidden] = target;
          return copy;
        });
        const ready = () => {
          incoming.removeEventListener("loadeddata", ready);
          go();
        };
        incoming.addEventListener("loadeddata", ready);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [active, slots, muted],
  );

  function select(target: number) {
    wantsPlay.current = true;
    if (target === index) {
      el(active)?.play().catch(() => {});
      return;
    }
    crossfadeTo(target);
  }

  /** Cale un tampon sur la première image utile de son plan. */
  function cue(slot: 0 | 1) {
    const v = el(slot);
    const s = reel[slots[slot]].start ?? 0;
    if (v && s > 0 && v.currentTime < s) v.currentTime = s;
  }

  function onTimeUpdate(slot: 0 | 1) {
    if (slot !== active || !wantsPlay.current || switching.current) return;
    const v = el(slot);
    if (!v || !Number.isFinite(v.duration)) return;
    // Démarre le fondu juste avant la fin pour ne jamais montrer d'image figée.
    if (v.duration - v.currentTime <= FADE_MS / 1000 + 0.05) crossfadeTo(next(index));
  }

  return (
    <section className="production cinema-reel" aria-label={t.section}>
      <div className="screen">
        {([0, 1] as const).map((slot) => {
          const clip = reel[slots[slot]];
          const visible = slot === active;
          return (
            <video
              key={slot}
              ref={videos[slot]}
              className={visible ? "is-active" : undefined}
              muted
              playsInline
              preload="auto"
              src={clip.src}
              poster={slot === 0 && slots[0] === 0 ? clip.poster : undefined}
              aria-hidden={!visible}
              aria-label={visible ? clip.title : undefined}
              tabIndex={-1}
              onLoadedMetadata={() => cue(slot)}
              onTimeUpdate={() => onTimeUpdate(slot)}
              onPlay={() => visible && setPlaying(true)}
              onPause={() => visible && setPlaying(false)}
              onEnded={() => visible && !switching.current && crossfadeTo(next(index))}
              onError={() => {
                if (visible) {
                  setFailed(true);
                  setPlaying(false);
                }
              }}
            />
          );
        })}
        <div className="screen-type container-x">
          <h1 className="display">
            {t.before} <span className="sr-only">{t.srWords}</span>
            <span className="word-cycle" aria-hidden="true">{t.words.map((word) => <span key={word}>{word}</span>)}</span>
            <br />{t.after}
          </h1>
        </div>
      </div>
      <div className="reel-tools container-x">
        <div className="transport">
          <button className="icon" aria-label={t.prev} onClick={() => select(prev(index))}>{ICONS.prev}</button>
          {failed ? <a href={film.src}>{t.open}</a> :
            <button className="icon" aria-label={playing ? t.pause : t.play} onClick={() => {
              const v = el(active);
              if (playing) { wantsPlay.current = false; v?.pause(); }
              else { wantsPlay.current = true; v?.play().catch(() => {}); }
            }}>{playing ? ICONS.pause : ICONS.play}</button>}
          <button className="icon" aria-label={muted ? t.soundOn : t.soundOff} aria-pressed={!muted} onClick={() => setMuted(!muted)}>{muted ? ICONS.soundOff : ICONS.soundOn}</button>
          <button className="icon" aria-label={t.next} onClick={() => select(next(index))}>{ICONS.next}</button>
        </div>
      </div>
      <div className="reel-thumbs container-x" ref={strip} role="group" aria-label={t.choose}>
        {reel.map((clip, i) => <button key={clip.id} aria-label={clip.title} aria-pressed={i === index}
          onClick={() => select(i)}><img alt="" src={clip.poster} loading="lazy" width="160" height="90" /></button>)}
      </div>
    </section>
  );
}
