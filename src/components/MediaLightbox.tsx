"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import type { Locale } from "@/i18n/config";
import "./media-lightbox.css";

/**
 * Agrandir au clic chaque clip et chaque vignette du site (demande de Charly).
 *
 * Le média s'ouvre en grand (l'écran ou presque). Une vidéo continue de tourner
 * au même instant, dans la meilleure source disponible. On ferme par Échap, par
 * un clic à côté ou par la croix. Rien à changer dans les composants : un seul
 * écouteur, pour tout le site, repère les images et les vidéos de <main>.
 *
 * Pas d'agrandissement pour : le hero de l'accueil, les en-têtes de page, les
 * avant / après, les vignettes qui sont des boutons (choix d'un film, d'une
 * prise), les images dans un lien (les vidéos des cartes, elles, s'agrandissent ;
 * le reste de la carte garde le lien), les logos (.svg), les vidéos qui ont
 * leurs propres commandes et tout ce qui porte data-no-zoom.
 *
 * Source agrandie : data-zoom-src s'il est là, sinon la plus grande image utile
 * du srcset, sinon la source affichée (une vignette YouTube passe en HD si elle
 * existe). Une vidéo reprend la source que la page lit déjà.
 */

const COPY: Record<Locale, { open: string; image: string; video: string; close: string; dialog: string; sep: string }> = {
  fr: { open: "Agrandir", image: "Agrandir l’image", video: "Agrandir la vidéo", close: "Fermer", dialog: "Média agrandi", sep: " : " },
  en: { open: "Enlarge", image: "Enlarge image", video: "Enlarge video", close: "Close", dialog: "Enlarged media", sep: ": " },
  es: { open: "Ampliar", image: "Ampliar la imagen", video: "Ampliar el vídeo", close: "Cerrar", dialog: "Medio ampliado", sep: ": " },
  ar: { open: "تكبير", image: "تكبير الصورة", video: "تكبير الفيديو", close: "إغلاق", dialog: "الوسائط مكبّرة", sep: ": " },
};

/** Zones où l'on ne s'agrandit pas (le média lui-même peut porter data-no-zoom). */
const NOT_HERE = [
  ".cinema-reel",
  "header",
  "footer",
  "nav",
  ".weather-frame",
  ".compare-frame",
  ".rz-compare",
  ".ba-comparator",
  "button",
  "[role='button']",
  "label",
  "summary",
  "dialog",
  "[data-no-zoom]",
].join(", ");
/** Taille minimale affichée (px) : pas d'icône ni de pastille. */
const MIN_W = 100;
const MIN_H = 56;
/** Part de l'écran occupée par le média agrandi (voir media-lightbox.css). */
const VIEW_W = 0.94;
const VIEW_H = 0.88;
/** Largeurs que l'optimiseur d'images de Next accepte (réglages par défaut). */
const NEXT_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];

type Media = HTMLImageElement | HTMLVideoElement;
type Item = {
  kind: "image" | "video";
  src: string;
  fallback?: string;
  poster?: string;
  alt: string;
  caption: string;
  time: number;
  ratio: number;
};

/** Safari iOS n'envoie le clic d'une image au document que si elle a son propre écouteur. */
const noop = () => {};

function isZoomable(el: Element | null): el is Media {
  if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement)) return false;
  if (!el.closest("main") || el.hasAttribute("data-no-zoom") || el.parentElement?.closest(NOT_HERE)) return false;
  if (el instanceof HTMLVideoElement) return !el.controls;
  return !el.closest("a") && !/\.svg(\?|#|$)/i.test(el.currentSrc || el.getAttribute("src") || "");
}

const bigEnough = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width >= MIN_W && r.height >= MIN_H;
};

/** Nom accessible du média, sans le préfixe « Agrandir » déjà posé. */
function ownLabel(el: Media): string {
  if (el instanceof HTMLImageElement) return el.alt.trim();
  if (el.dataset.zoomLabel === undefined) el.dataset.zoomLabel = el.getAttribute("aria-label") ?? "";
  return el.dataset.zoomLabel.trim();
}

/** Repère un média agrandissable ; au clavier seulement hors des liens et s'il n'est pas masqué. */
function mark(el: Media, t: (typeof COPY)[Locale]) {
  const own = ownLabel(el);
  if (el.dataset.zoomable === own) return;
  el.dataset.zoomable = own;
  if (el.closest("a")) return;
  el.addEventListener("click", noop);
  if (el.closest("[aria-hidden='true']")) return;
  if (!el.hasAttribute("tabindex")) el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-haspopup", "dialog");
  el.setAttribute("aria-label", own ? `${t.open}${t.sep}${own}` : el instanceof HTMLVideoElement ? t.video : t.image);
}

/** Largeur utile (px physiques) d'un média agrandi de ce rapport. */
function targetWidth(ratio: number) {
  const css = Math.min(window.innerWidth * VIEW_W, window.innerHeight * VIEW_H * ratio);
  return Math.ceil(css * Math.min(window.devicePixelRatio || 1, 2));
}

/** La meilleure source utile de l'image. */
function bestImage(el: HTMLImageElement, ratio: number): { src: string; fallback?: string } {
  const shown = el.currentSrc || el.src;
  const zoom = el.dataset.zoomSrc;
  if (zoom) return { src: new URL(zoom, location.href).href, fallback: shown };
  if (el.naturalWidth >= targetWidth(ratio)) return { src: shown };

  // srcset en largeurs (« 1080w ») : la plus petite qui suffit, sinon la plus grande.
  const candidates: [string, number][] = [];
  const add = (set: string | null) =>
    set?.split(",").forEach((part) => {
      const [url, size] = part.trim().split(/\s+/);
      if (url && size?.endsWith("w")) candidates.push([url, Number.parseInt(size, 10)]);
    });
  add(el.getAttribute("srcset"));
  if (el.parentElement instanceof HTMLPictureElement) {
    el.parentElement.querySelectorAll("source").forEach((s) => {
      if (!s.media || window.matchMedia(s.media).matches) add(s.getAttribute("srcset"));
    });
  }
  if (candidates.length) {
    candidates.sort((a, b) => a[1] - b[1]);
    const pick = candidates.find(([, w]) => w >= targetWidth(ratio)) ?? candidates[candidates.length - 1];
    if (pick[1] > el.naturalWidth) return { src: new URL(pick[0], location.href).href, fallback: shown };
  }
  // Image optimisée par Next en 1x / 2x : la même, plus large.
  const url = new URL(shown, location.href);
  if (url.pathname === "/_next/image" && url.searchParams.has("w")) {
    const w = NEXT_WIDTHS.find((n) => n >= targetWidth(ratio)) ?? NEXT_WIDTHS[NEXT_WIDTHS.length - 1];
    if (w > Number(url.searchParams.get("w"))) {
      url.searchParams.set("w", String(w));
      return { src: url.href, fallback: shown };
    }
  }
  // Vignette YouTube : la version HD si elle existe.
  if (/^https:\/\/i\.ytimg\.com\/vi\/[^/]+\/hqdefault\.jpg/.test(shown)) {
    return { src: shown.replace("hqdefault.jpg", "maxresdefault.jpg"), fallback: shown };
  }
  return { src: shown };
}

function describe(el: Media): Item {
  const r = el.getBoundingClientRect();
  const caption = el.closest("figure")?.querySelector("figcaption")?.textContent?.trim() ?? "";
  const alt = ownLabel(el);
  if (el instanceof HTMLVideoElement) {
    return {
      kind: "video",
      src: el.dataset.zoomSrc ? new URL(el.dataset.zoomSrc, location.href).href : el.currentSrc || el.src,
      poster: el.poster || undefined,
      alt,
      caption,
      time: el.currentTime || 0,
      ratio: el.videoWidth && el.videoHeight ? el.videoWidth / el.videoHeight : r.width / Math.max(1, r.height),
    };
  }
  const ratio = el.naturalWidth && el.naturalHeight ? el.naturalWidth / el.naturalHeight : r.width / Math.max(1, r.height);
  return { kind: "image", ...bestImage(el, ratio), alt, caption, time: 0, ratio };
}

/** Le média visé par un clic : lui-même, ou celui qu'un calque vide recouvre (dégradé). */
function mediaAt(e: MouseEvent): Media | null {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return null;
  if (isZoomable(target)) return bigEnough(target) ? target : null;
  if (target.textContent?.trim() || target.closest("button, input, select, textarea, label, summary, [role='button']")) return null;
  if (!target.closest("main") || target.closest(NOT_HERE)) return null;
  const under = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el instanceof HTMLImageElement || el instanceof HTMLVideoElement);
  return under && isZoomable(under) && bigEnough(under) ? under : null;
}

export default function MediaLightbox({ locale }: { locale: Locale }) {
  const t = COPY[locale] ?? COPY.fr;
  const [item, setItem] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const pressedOutside = useRef(false);

  const open = useCallback((el: Media) => {
    trigger.current = el;
    setItem(describe(el));
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);

  // Repérage des médias (et des nouveaux, quand une page ou une prise change).
  useEffect(() => {
    const scan = () =>
      document.querySelectorAll("main img, main video").forEach((el) => {
        if (isZoomable(el)) mark(el, t);
      });
    scan();
    let queued = 0;
    const observer = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["alt", "src"] });

    // Capture au niveau du document : passe avant les liens et les gestionnaires de React.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const media = mediaAt(e);
      if (!media) return;
      e.preventDefault();
      e.stopPropagation();
      open(media);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const el = e.target;
      if (!(el instanceof HTMLImageElement || el instanceof HTMLVideoElement) || el.getAttribute("role") !== "button" || !isZoomable(el)) return;
      e.preventDefault();
      open(el);
    };
    const onBack = () => dialog.current?.open && dialog.current.close();
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("popstate", onBack);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(queued);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("popstate", onBack);
    };
  }, [t, open]);

  // Ouverture : fenêtre modale, page figée derrière, focus sur la croix.
  useEffect(() => {
    const d = dialog.current;
    if (!item || !d || d.open) return;
    document.documentElement.classList.add("lightbox-open");
    d.showModal();
    closeButton.current?.focus();
  }, [item]);

  const onClose = () => {
    document.documentElement.classList.remove("lightbox-open");
    setItem(null);
    const back = trigger.current;
    trigger.current = null;
    if (back?.isConnected && back.getAttribute("role") === "button") back.focus({ preventScroll: true });
  };

  /** Rapport exact une fois le média chargé (une vidéo peut être recadrée sur la page). */
  const fitTo = (w: number, h: number) => {
    if (w && h) setItem((it) => (it && Math.abs(it.ratio - w / h) > 0.01 ? { ...it, ratio: w / h } : it));
  };
  const onImageLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // YouTube répond par une image grise de 120 px quand la HD n'existe pas.
    if (item?.fallback && img.naturalWidth <= 120 && img.src !== item.fallback) {
      img.src = item.fallback;
      return;
    }
    fitTo(img.naturalWidth, img.naturalHeight);
  };

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={item?.alt || t.dialog}
      onClose={onClose}
      onPointerDown={(e) => {
        pressedOutside.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && pressedOutside.current) close();
      }}
    >
      <button ref={closeButton} type="button" className="lightbox-close" onClick={close} aria-label={t.close}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      </button>
      {item && (
        <figure
          className={item.caption ? "lightbox-figure has-caption" : "lightbox-figure"}
          style={{ "--lightbox-ratio": item.ratio } as CSSProperties}
        >
          {item.kind === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="lightbox-media"
              src={item.src}
              alt={item.alt}
              onError={(e) => {
                if (item.fallback && e.currentTarget.src !== item.fallback) e.currentTarget.src = item.fallback;
              }}
              onLoad={onImageLoad}
            />
          ) : (
            <video
              className="lightbox-media"
              src={item.src}
              poster={item.poster}
              autoPlay
              muted
              loop
              playsInline
              aria-label={item.alt || undefined}
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                if (item.time) v.currentTime = item.time;
                fitTo(v.videoWidth, v.videoHeight);
              }}
            />
          )}
          {item.caption && <figcaption className="lightbox-caption">{item.caption}</figcaption>}
        </figure>
      )}
    </dialog>
  );
}
