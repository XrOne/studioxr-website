"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import films from "@/lib/production-films.json";
import "./intro-goutte.css";

/**
 * Ouverture « goutte » : un système d'entrée dans le site, pas un second hero.
 *
 * Un voile couvre la page au chargement. Au centre, une goutte de verre
 * montre le film du hero, net et déformé comme dans une boule de cristal ;
 * autour, le même film flouté et assombri. On avance dans la goutte à la
 * molette, au doigt, au clavier ou d'un clic : elle grossit jusqu'à remplir
 * l'écran, le film se pose à sa place dans le lecteur du hero et la page
 * apparaît autour de lui (le canevas devient transparent hors du film), puis
 * le texte du hero se lève sur le film. Rien n'est dupliqué : la goutte lit
 * les images des balises <video> du hero (même lecture, même plan), si bien
 * que le passage du film de la goutte au lecteur ne se voit pas.
 *
 * Pas d'ouverture (la page s'affiche directement) : animations réduites,
 * pas de WebGL, pas de hero sur la page, page déjà défilée ou ancre dans
 * l'URL. Tab ou Échap passent l'ouverture.
 */

/** Affiche du premier film du hero : première image avant que WebGL prenne la main. */
const POSTER = (films as { poster: string }[])[0]?.poster ?? "";
/** Densité de pixels maximale du canevas (coût GPU). */
const MAX_DPR = 1.5;
/** Hauteurs d'écran de molette pour traverser la goutte. */
const WHEEL_SCREENS = 1.15;
/** Hauteurs d'écran de glissé au doigt pour la traverser. */
const TOUCH_SCREENS = 0.9;
/** Fondu du voile sur la page à l'arrivée (ms), aligné sur intro-goutte.css. */
const FADE_MS = 600;
/** Au-delà, le script est arrivé trop tard : la page est déjà visible, pas d'ouverture. */
const LATE_MS = 5500;
/** Entrée lancée : constante de temps (s) et vitesse minimale (progression par seconde), pour finir sans traîner. */
const ENTER_TAU = 0.4;
const ENTER_MIN_SPEED = 0.35;
/** Fond du voile (#05080b) : couleur hors du film tant que la page n'est pas révélée. */
const DARK: [number, number, number] = [0.02, 0.031, 0.043];

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

/** Passe 1 : le film du hero en plein écran, réduit dans une petite texture (fond flou). */
const DOWN = `
precision highp float;
uniform sampler2D uVid0;
uniform sampler2D uVid1;
uniform vec2 uRes;
uniform vec2 uFbo;
uniform vec2 uSize0;
uniform vec2 uSize1;
uniform float uW0;
uniform float uW1;
uniform vec3 uScreenBg;

vec2 coverFull(vec2 p, vec2 vid) {
  float s = max(uRes.x / vid.x, uRes.y / vid.y);
  return (p - 0.5 * uRes) / (vid * s) + 0.5;
}
vec3 frame(vec2 p) {
  vec3 c = uScreenBg;
  c = mix(c, texture2D(uVid0, clamp(coverFull(p, uSize0), 0.001, 0.999)).rgb, uW0);
  c = mix(c, texture2D(uVid1, clamp(coverFull(p, uSize1), 0.001, 0.999)).rgb, uW1);
  return c;
}
void main() {
  vec2 f = gl_FragCoord.xy / uFbo;
  vec2 p = vec2(f.x, 1.0 - f.y) * uRes;
  vec2 h = 0.25 * uRes / uFbo;
  vec3 c = frame(p - h) + frame(p + h) + frame(p + vec2(h.x, -h.y)) + frame(p + vec2(-h.x, h.y));
  gl_FragColor = vec4(c * 0.25, 1.0);
}
`;

/** Passe 2 : la goutte (lentille) sur le fond flou. */
const MAIN = `
precision highp float;
uniform sampler2D uVid0;
uniform sampler2D uVid1;
uniform sampler2D uBlur;
uniform vec2 uRes;       // taille du canevas (px)
uniform vec2 uSize0;     // taille du film, tampon 0 du hero
uniform vec2 uSize1;     // taille du film, tampon 1 du hero
uniform float uW0;       // opacité du tampon 0 dans la page
uniform float uW1;       // opacité du tampon 1 (au-dessus du 0)
uniform vec4 uRect;      // où le film est posé (px, origine en haut à gauche)
uniform float uAlignY;   // 0,5 = centré ; 0 = calé en haut, comme dans le lecteur
uniform float uVeil;     // voiles du lecteur (.screen::before), de 0 à 1
uniform vec3 uDark;      // hors du film, tant que la page n'est pas révélée
uniform float uReveal;   // 0 = voile opaque hors du film, 1 = page visible autour du film
uniform vec3 uScreenBg;  // fond du lecteur
uniform vec2 uCenter;    // centre de la goutte (px)
uniform float uRadius;   // rayon de la goutte (px)
uniform float uField;    // rayon du champ vu par la goutte (px)
uniform float uLens;     // 1 = boule de cristal, 0 = vue plate
uniform float uGlass;    // reflets, liseré, ombre portée
uniform float uDpr;
uniform vec2 uBlurPx;    // pas du flou dans la petite texture (uv)

vec2 cover(vec2 p, vec2 vid) {
  float s = max(uRect.z / vid.x, uRect.w / vid.y);
  vec2 disp = vid * s;
  vec2 off = vec2(0.5 * (uRect.z - disp.x), uAlignY * (uRect.w - disp.y));
  return (p - uRect.xy - off) / disp;
}

vec3 film(vec2 p) {
  vec3 c = uScreenBg;
  c = mix(c, texture2D(uVid0, clamp(cover(p, uSize0), 0.001, 0.999)).rgb, uW0);
  c = mix(c, texture2D(uVid1, clamp(cover(p, uSize1), 0.001, 0.999)).rgb, uW1);
  // Les deux voiles du lecteur (production.css, .screen::before).
  vec2 t = (p - uRect.xy) / uRect.zw;
  c = mix(c, vec3(0.0235, 0.0706, 0.1098), 0.502 * uVeil * clamp(1.0 - t.x / 0.75, 0.0, 1.0));
  c = mix(c, vec3(0.0275, 0.0784, 0.1176), 0.91 * uVeil * clamp(1.0 - (1.0 - t.y) / 0.7, 0.0, 1.0));
  return c;
}

// Ce que la goutte regarde : le film à sa place ; autour, le voile qui se lève
// sur la page (couleur prémultipliée par l'opacité).
vec4 world(vec2 p) {
  if (p.x >= uRect.x && p.x <= uRect.x + uRect.z && p.y >= uRect.y && p.y <= uRect.y + uRect.w) return vec4(film(p), 1.0);
  float a = 1.0 - uReveal;
  return vec4(uDark * a, a);
}

vec3 blurred(vec2 p) {
  vec2 uv = vec2(p.x / uRes.x, 1.0 - p.y / uRes.y);
  vec2 dx = vec2(uBlurPx.x, 0.0);
  vec2 dy = vec2(0.0, uBlurPx.y);
  vec3 c = texture2D(uBlur, uv).rgb * 0.25;
  c += (texture2D(uBlur, uv + dx).rgb + texture2D(uBlur, uv - dx).rgb + texture2D(uBlur, uv + dy).rgb + texture2D(uBlur, uv - dy).rgb) * 0.125;
  c += (texture2D(uBlur, uv + dx + dy).rgb + texture2D(uBlur, uv - dx - dy).rgb + texture2D(uBlur, uv + dx - dy).rgb + texture2D(uBlur, uv - dx + dy).rgb) * 0.0625;
  return c;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 d = p - uCenter;
  float r = length(d) / uRadius;
  float aa = 1.5 * uDpr / uRadius;
  float inside = 1.0 - smoothstep(1.0 - aa, 1.0, r);

  vec3 outside = vec3(0.0);
  if (inside < 1.0) {
    outside = blurred(p) * 0.42;
    outside *= 1.0 - 0.45 * (1.0 - smoothstep(1.0, 1.18, r)) * uGlass;
  }
  if (inside <= 0.0) {
    gl_FragColor = vec4(outside, 1.0);
    return;
  }

  vec2 q = d / uRadius;
  // Profil « boule de cristal » : le centre reste lisible, les bords
  // compressent un champ large (toute la page tient dans la goutte).
  float rc = min(r, 0.9999);
  float fish = asin(rc) / 1.5707963;
  float g = mix(rc, fish, uLens);
  float field = mix(uRadius, uField, uLens);
  vec2 dir = r > 0.0001 ? d / length(d) : vec2(0.0);
  vec2 off = dir * g * field;

  // Aberration chromatique sur le bord, éteinte avec la lentille (pas de liseré
  // coloré sur le bord net de l'en-tête à l'arrivée).
  float ca = 0.035 * uLens * pow(rc, 3.0);
  vec4 wg = world(uCenter + off);
  vec3 col = vec3(world(uCenter + off * (1.0 + ca)).r, wg.g, world(uCenter + off * (1.0 - ca)).b);
  float alpha = wg.a;

  // Volume : bord assombri (calque noir), teinte irisée, liseré lumineux.
  float rim = smoothstep(0.55, 1.0, rc);
  float ang = atan(q.y, q.x);
  vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + rc * 1.2 + ang * 0.06));
  float shade = 0.38 * rim * rim * uGlass;
  col *= 1.0 - shade;
  alpha += (1.0 - alpha) * shade;
  col += irid * 0.12 * pow(rim, 3.0) * uGlass;
  col += vec3(0.92, 0.88, 1.0) * 0.28 * exp(-pow((rc - 0.982) / 0.013, 2.0)) * uGlass;

  // Reflets : grand reflet doux en haut à gauche, point vif, caustique en bas.
  float spec = smoothstep(0.45, 0.0, length((q - vec2(-0.36, -0.44)) * vec2(1.0, 1.4)));
  col += vec3(1.0) * 0.18 * spec * spec * uGlass;
  col += vec3(1.0) * 0.4 * smoothstep(0.07, 0.0, length(q - vec2(-0.5, -0.52))) * uGlass;
  float caus = smoothstep(0.5, 0.0, length((q - vec2(0.3, 0.66)) * vec2(1.0, 2.4)));
  col += vec3(0.95, 0.62, 0.5) * 0.14 * caus * uGlass;
  alpha = max(alpha, max(col.r, max(col.g, col.b))); // reflets visibles aussi sur la page

  gl_FragColor = mix(vec4(outside, 1.0), vec4(col, alpha), inside);
}
`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** "rgb(…)" ou "rgba(…)" calculé par le navigateur → [r, g, b] de 0 à 1. */
function cssColor(value: string | undefined, fallback: [number, number, number]): [number, number, number] {
  const m = value?.match(/rgba?\(([^)]+)\)/);
  if (!m) return fallback;
  const [r, g, b, a = "1"] = m[1].split(/[\s,/]+/).filter(Boolean);
  if (Number(a) === 0) return fallback;
  return [Number(r) / 255, Number(g) / 255, Number(b) / 255];
}

function program(gl: WebGLRenderingContext, frag: string) {
  const make = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("[IntroGoutte] shader :", gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  };
  const vs = make(gl.VERTEX_SHADER, VERT);
  const fs = make(gl.FRAGMENT_SHADER, frag);
  const prog = vs && fs ? gl.createProgram() : null;
  if (!prog || !vs || !fs) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, "aPos");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[IntroGoutte] programme :", gl.getProgramInfoLog(prog));
    return null;
  }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS) as number;
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(prog, i);
    if (info) uniforms[info.name] = gl.getUniformLocation(prog, info.name);
  }
  return { prog, u: uniforms };
}

export default function IntroGoutte() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    // ---- Ouvrir ou pas ----
    const screen = document.querySelector<HTMLElement>(".cinema-reel .screen");
    const heroVideos = screen ? Array.from(screen.querySelectorAll("video")).slice(0, 2) : [];
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !screen ||
      heroVideos.length === 0 ||
      window.scrollY > 0 ||
      !!window.location.hash ||
      performance.now() > LATE_MS;
    const gl = skip ? null : canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    const down = gl ? program(gl, DOWN) : null;
    const main = gl ? program(gl, MAIN) : null;
    if (!gl || !down || !main) {
      setDone(true);
      return;
    }
    root.classList.add("is-live");

    // ---- Géométrie et textures ----
    const tri = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tri);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const makeTexture = (unit: number) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([7, 16, 22]));
      return t;
    };
    const vidTex = [makeTexture(0), makeTexture(1)];
    const blurTex = makeTexture(2);
    const fbo = gl.createFramebuffer();
    let fboW = 0;
    let fboH = 0;
    const sizeFbo = (w: number, h: number) => {
      if (w === fboW && h === fboH) return;
      fboW = w;
      fboH = h;
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, blurTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, blurTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    const sizes: [number, number][] = [[1280, 720], [1280, 720]];
    const hasFrame = [false, false];
    const lastTime = [-1, -1];
    const upload = (i: number, src: TexImageSource, w: number, h: number) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, vidTex[i]);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      sizes[i] = [w, h];
    };
    // L'affiche du hero tient lieu de film tant qu'aucune image n'est décodée.
    let posterReady = false;
    const poster = new Image();
    poster.onload = () => {
      posterReady = true;
    };
    poster.src = heroVideos[0].poster || POSTER;

    // Fond du lecteur (avant la première image du film).
    const screenBg = cssColor(screen ? getComputedStyle(screen).backgroundColor : undefined, [0.027, 0.063, 0.086]);

    // ---- Progression : molette, doigt, clavier, clic ----
    let target = 0;
    let progress = 0;
    let entering = false; // une fois lancé, on va jusqu'au bout
    let lastInput = 0;
    let lastDir = 1;
    let finished = false;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const nudge = (amount: number) => {
      if (entering || amount === 0) return;
      lastDir = amount > 0 ? 1 : -1;
      target = clamp01(target + amount);
      lastInput = performance.now();
      if (target >= 1) entering = true;
    };
    const enter = () => {
      entering = true;
      target = 1;
    };

    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // zoom du navigateur
      lastWheel = performance.now();
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      nudge((e.deltaY * unit) / (WHEEL_SCREENS * window.innerHeight));
    };
    let touchY = 0;
    let touchMoved = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
      touchMoved = 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = e.touches[0]?.clientY ?? touchY;
      const dy = touchY - y;
      touchY = y;
      touchMoved += Math.abs(dy);
      nudge(dy / (TOUCH_SCREENS * window.innerHeight));
    };
    const onTouchEnd = () => {
      if (touchMoved < 8) enter();
      else lastInput = performance.now() - 1000; // fin du geste : on conclut tout de suite
    };
    const onClick = () => enter();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.key === "Escape") {
        finish(true);
        return;
      }
      if (["ArrowDown", "PageDown", " ", "Enter", "End"].includes(e.key)) {
        e.preventDefault();
        enter();
      } else if (["ArrowUp", "PageUp", "Home"].includes(e.key)) {
        e.preventDefault();
        if (!entering) target = 0;
      }
    };
    // Défilement par la barre (ou restauration de la position) : on laisse la page.
    const onScroll = () => {
      if (window.scrollY > 0) finish(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    root.addEventListener("click", onClick);
    const detach = () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      root.removeEventListener("click", onClick);
    };

    // Après l'arrivée, l'inertie du pavé tactile envoie encore des événements de
    // molette pendant une à deux secondes : on les absorbe pour que la page ne
    // parte pas sous le voile. Le premier geste après une pause passe normalement.
    let drainTimer = 0;
    const onDrain = (e: WheelEvent) => {
      const now = performance.now();
      if (now - lastWheel < 250) {
        lastWheel = now;
        e.preventDefault();
      } else {
        endDrain();
      }
    };
    const endDrain = () => {
      window.clearTimeout(drainTimer);
      window.removeEventListener("wheel", onDrain);
    };

    let raf = 0;
    let fadeTimer = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
    /** Arrivée sur la page : le voile s'efface (ou disparaît d'un coup si on passe). */
    function finish(instant: boolean) {
      if (finished) return;
      finished = true;
      detach();
      if (!instant) {
        window.addEventListener("wheel", onDrain, { passive: false });
        drainTimer = window.setTimeout(endDrain, 2000);
      }
      root!.classList.add("is-leaving");
      if (instant) root!.classList.add("is-instant");
      fadeTimer = window.setTimeout(() => {
        stop();
        setDone(true);
      }, instant ? 0 : FADE_MS);
    }

    // ---- Boucle de rendu ----
    let then = performance.now();
    let first = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - then) / 1000);
      then = now;

      // Geste terminé à mi-chemin : on entre si l'on avançait, sinon on revient.
      if (!entering && target > 0 && now - lastInput > 220) {
        if (lastDir > 0 && target > 0.04) enter();
        else target = 0;
      }
      if (entering) {
        const step = Math.max((target - progress) * (1 - Math.exp(-dt / ENTER_TAU)), ENTER_MIN_SPEED * dt);
        progress = Math.min(target, progress + step);
      } else {
        progress += (target - progress) * (1 - Math.exp(-dt / 0.12));
      }
      if (entering && progress > 0.995) {
        progress = 1;
        finish(false);
      }
      pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt / 0.3));
      pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt / 0.3));
      root.style.setProperty("--goutte-p", progress.toFixed(4));

      // Taille du canevas.
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const W = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const H = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const bw = 192;
      sizeFbo(bw, Math.max(48, Math.round((bw * H) / W)));

      // Images du hero (opacités réelles des deux tampons, fondu compris).
      const weights = [0, 0];
      heroVideos.forEach((v, i) => {
        weights[i] = Number.parseFloat(getComputedStyle(v).opacity) || 0;
        if (weights[i] > 0.001 && v.readyState >= 2 && v.videoWidth && (v.currentTime !== lastTime[i] || !hasFrame[i])) {
          upload(i, v, v.videoWidth, v.videoHeight);
          lastTime[i] = v.currentTime;
          hasFrame[i] = true;
        }
      });
      if (!hasFrame[0] && !hasFrame[1]) {
        if (posterReady) {
          upload(0, poster, poster.naturalWidth, poster.naturalHeight);
          weights[0] = 1;
          weights[1] = 0;
        } else {
          weights[0] = 0;
          weights[1] = 0;
        }
      } else {
        if (!hasFrame[0]) weights[0] = 0;
        if (!hasFrame[1]) weights[1] = 0;
      }

      // Passe 1 : fond flou.
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, fboW, fboH);
      gl.useProgram(down.prog);
      gl.uniform1i(down.u.uVid0, 0);
      gl.uniform1i(down.u.uVid1, 1);
      gl.uniform2f(down.u.uRes, W, H);
      gl.uniform2f(down.u.uFbo, fboW, fboH);
      gl.uniform2f(down.u.uSize0, sizes[0][0], sizes[0][1]);
      gl.uniform2f(down.u.uSize1, sizes[1][0], sizes[1][1]);
      gl.uniform1f(down.u.uW0, weights[0]);
      gl.uniform1f(down.u.uW1, weights[1]);
      gl.uniform3f(down.u.uScreenBg, screenBg[0], screenBg[1], screenBg[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);

      // Passe 2 : la goutte.
      const p = progress;
      const e = smooth(p);
      const k = smooth(clamp01((p - 0.5) / 0.5)); // le film rejoint sa place dans le lecteur
      // Au départ, le film couvre l'écran à son format (il déborde en portrait) ;
      // à l'arrivée, il est à sa place dans le lecteur du hero, calé en haut comme dans la page.
      const sr = screen!.getBoundingClientRect();
      const vid = sizes[weights[1] > weights[0] ? 1 : 0];
      const fit = Math.max(W / vid[0], H / vid[1]);
      const rect0 = [(W - vid[0] * fit) / 2, (H - vid[1] * fit) / 2, vid[0] * fit, vid[1] * fit];
      const rect1 = [sr.left * dpr, sr.top * dpr, sr.width * dpr, sr.height * dpr];
      const rect = rect0.map((v, i) => mix(v, rect1[i], k));

      const minSide = Math.min(W, H);
      const breathe = 1 + 0.012 * Math.sin(now / 600) * (1 - e);
      const r0 = (W < H ? 0.33 * W : 0.2 * H) * breathe;
      const rMax = 0.5 * Math.hypot(W, H) * 1.04;
      const lean = 0.05 * minSide * (1 - e);

      gl.viewport(0, 0, W, H);
      gl.useProgram(main.prog);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, blurTex);
      gl.uniform1i(main.u.uVid0, 0);
      gl.uniform1i(main.u.uVid1, 1);
      gl.uniform1i(main.u.uBlur, 2);
      gl.uniform2f(main.u.uRes, W, H);
      gl.uniform2f(main.u.uSize0, sizes[0][0], sizes[0][1]);
      gl.uniform2f(main.u.uSize1, sizes[1][0], sizes[1][1]);
      gl.uniform1f(main.u.uW0, weights[0]);
      gl.uniform1f(main.u.uW1, weights[1]);
      gl.uniform4f(main.u.uRect, rect[0], rect[1], rect[2], rect[3]);
      gl.uniform1f(main.u.uAlignY, mix(0.5, 0, k));
      gl.uniform1f(main.u.uVeil, k);
      gl.uniform3f(main.u.uDark, DARK[0], DARK[1], DARK[2]);
      // La page n'apparaît autour du film qu'une fois la lentille presque plate
      // (sinon la page, vue sans déformation, jure avec le film encore courbé).
      gl.uniform1f(main.u.uReveal, smooth(clamp01((p - 0.72) / 0.28)));
      gl.uniform3f(main.u.uScreenBg, screenBg[0], screenBg[1], screenBg[2]);
      gl.uniform2f(main.u.uCenter, W / 2 + pointer.x * lean, H / 2 + pointer.y * lean);
      gl.uniform1f(main.u.uRadius, r0 + (rMax - r0) * e);
      gl.uniform1f(main.u.uField, 0.5 * Math.hypot(W, H) * 0.92);
      gl.uniform1f(main.u.uLens, Math.pow(1 - p, 1.4));
      gl.uniform1f(main.u.uGlass, 1 - smooth(clamp01((p - 0.72) / 0.28)));
      gl.uniform1f(main.u.uDpr, dpr);
      gl.uniform2f(main.u.uBlurPx, 1.6 / fboW, 1.6 / fboH);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (first && (hasFrame[0] || hasFrame[1] || posterReady)) {
        first = false;
        root.classList.add("has-gl");
      }
    };
    raf = requestAnimationFrame(frame);

    const onLost = (e: Event) => {
      e.preventDefault();
      finish(true);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      window.clearTimeout(fadeTimer);
      detach();
      endDrain();
      canvas.removeEventListener("webglcontextlost", onLost);
      // Pas de loseContext ici : en développement, React rejoue l'effet et
      // récupère le même contexte, qui doit rester utilisable.
      cancelAnimationFrame(raf);
    };
  }, []);

  if (done) return null;
  return (
    <>
      {/* Sans JavaScript, pas d'ouverture : la page s'affiche tout de suite. */}
      <noscript dangerouslySetInnerHTML={{ __html: "<style>.goutte{display:none}</style>" }} />
      <div
        ref={rootRef}
        className="goutte"
        aria-hidden="true"
        style={{ "--goutte-poster": `url("${POSTER}")` } as CSSProperties}
      >
        <div className="goutte-first" />
        <canvas ref={canvasRef} className="goutte-canvas" />
        <div className="goutte-cue">
          <span />
        </div>
      </div>
    </>
  );
}
