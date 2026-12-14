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
/**
 * Le liquide. Ressort de l'étirement au défilement (fréquence en Hz,
 * amortissement), ressort de la traînée derrière le pointeur, forme au repos
 * (ovale, bas aplati), ondes du contour, courant intérieur, appel du pointeur.
 */
const JELLY_HZ = 2.1;
const JELLY_DAMP = 0.2;
const JELLY_KICK = 10; // vitesse d'étirement donnée par une unité de progression
const DRAG_HZ = 1.5;
const DRAG_DAMP = 0.32;
const OVAL = 0.045;
const FLAT = 0.8;
const WAVES = 0.011;
const WAVES_STIRRED = 0.02;
const FLOW = 0.012;
const BULGE = 0.07;
/** Écart entre les échantillons du flou du fond (texels de la petite texture). */
const BLUR_SPREAD = 2;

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
  // 4 x 4 échantillons sur la surface du texel : pas de scintillement sur les
  // petites lumières du film, pas de blocs dans le fond.
  vec2 cell = 0.25 * uRes / uFbo;
  vec3 c = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    for (int j = 0; j < 4; j++) {
      c += frame(p + (vec2(float(i), float(j)) - 1.5) * cell);
    }
  }
  gl_FragColor = vec4(c / 16.0, 1.0);
}
`;

/** Passes 1 b et 1 c : flou gaussien séparable sur la petite texture (horizontal puis vertical). */
const BLUR = `
precision highp float;
uniform sampler2D uSrc;
uniform vec2 uFbo;
uniform vec2 uStep; // un pas, en uv, dans la direction du flou
void main() {
  vec2 uv = gl_FragCoord.xy / uFbo;
  vec3 c = texture2D(uSrc, uv).rgb * 0.2270270270;
  c += (texture2D(uSrc, uv + uStep * 1.3846153846).rgb + texture2D(uSrc, uv - uStep * 1.3846153846).rgb) * 0.3162162162;
  c += (texture2D(uSrc, uv + uStep * 3.2307692308).rgb + texture2D(uSrc, uv - uStep * 3.2307692308).rgb) * 0.0702702703;
  gl_FragColor = vec4(c, 1.0);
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
uniform float uLens;     // 1 = goutte épaisse, 0 = vue plate
uniform float uGlass;    // volume : reflets, liseré, ménisque, ombres
uniform float uDpr;
uniform vec2 uBlurPx;    // pas du flou dans la petite texture (uv)
uniform mat2 uDeform;    // forme d'ensemble (ovale, étirements du liquide), inversée
uniform vec4 uShape;     // x : bas aplati, y : ondes du contour, z : temps (s), w : courant dans le liquide
uniform vec3 uBulge;     // xy : direction du pointeur (unitaire), z : force de l'appel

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

// Contour de la goutte : vaut 1 sur le bord, moins dedans, plus dehors. Il ne
// dépend que de la direction à l'échelle près (q / gauge(q) est le point du
// bord dans la direction de q) : la forme peut onduler sans trou ni pli.
float gauge(vec2 q) {
  vec2 s = uDeform * q;
  float l = length(s);
  if (l < 1e-5) return 0.0;
  vec2 u = s / l;
  // Bas plus plat, épaules plus larges : une goutte posée, pas un disque.
  float n = 2.0 + uShape.x * smoothstep(0.1, 0.95, u.y);
  vec2 a = abs(u) + 1e-5;
  float se = pow(pow(a.x, n) + pow(a.y, n), 1.0 / n);
  // Ondes lentes de la surface et appel vers le pointeur.
  float ang = atan(u.y, u.x);
  float t = uShape.z;
  float w = 0.5 * sin(2.0 * ang + 0.9 * t) + 0.32 * sin(3.0 * ang - 1.3 * t + 1.7) + 0.18 * sin(5.0 * ang + 2.1 * t + 0.4);
  float b = uBulge.z * pow(max(dot(u, uBulge.xy), 0.0), 3.0);
  return l * se / (1.0 + uShape.y * w + b);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 d = p - uCenter;
  vec2 q = d / uRadius;
  float rho = gauge(q);
  vec2 s = uDeform * q;

  vec3 outside = vec3(0.0);
  if (rho > 0.96) {
    outside = blurred(p) * 0.42;
    // Ombre douce autour de la goutte, ombre de contact dessous, et la lumière
    // qu'elle concentre juste sous son bord.
    outside *= 1.0 - 0.42 * (1.0 - smoothstep(1.0, 1.22, rho)) * uGlass;
    vec2 qs = (s - vec2(0.02, 0.99)) / vec2(0.78, 0.1);
    outside *= 1.0 - 0.5 * exp(-dot(qs, qs)) * uGlass;
    vec2 qc = (s - vec2(0.24, 1.06)) / vec2(0.36, 0.055);
    outside += vec3(1.0, 0.86, 0.74) * 0.13 * exp(-dot(qc, qc)) * uGlass;
  }
  if (rho > 1.3) {
    gl_FragColor = vec4(outside, 1.0);
    return;
  }

  // Pente du contour : bord net au pixel près et normales du volume.
  float eps = 0.004;
  vec2 grad = vec2(gauge(q + vec2(eps, 0.0)) - rho, gauge(q + vec2(0.0, eps)) - rho) / eps;
  float aa = 1.5 * uDpr * max(length(grad), 0.5) / uRadius;
  float inside = 1.0 - smoothstep(1.0 - aa, 1.0, rho);
  if (inside <= 0.0) {
    gl_FragColor = vec4(outside, 1.0);
    return;
  }

  // Réfraction d'une goutte épaisse : le centre reste lisible, le bord
  // compresse un champ large (toute la page tient dedans) et l'image suit la
  // forme du contour. Un courant lent fait vivre le liquide.
  float r = min(rho, 0.9999);
  vec2 bnd = rho > 1e-4 ? q / rho : vec2(0.0);
  float g = mix(r, asin(r) / 1.5707963, uLens);
  float field = mix(uRadius, uField, uLens);
  vec2 flow = uShape.w * vec2(sin(3.1 * q.y + 0.7 * uShape.z), sin(2.7 * q.x - 0.6 * uShape.z + 1.3)) * (1.0 - r * r);
  vec2 off = (bnd * g + flow) * field;

  // Aberration chromatique sur le bord, éteinte avec la lentille (pas de liseré
  // coloré sur le bord net de l'en-tête à l'arrivée).
  float ca = 0.045 * uLens * pow(r, 3.0);
  vec4 wg = world(uCenter + off);
  vec3 col = vec3(world(uCenter + off * (1.0 + ca)).r, wg.g, world(uCenter + off * (1.0 - ca)).b);
  float alpha = wg.a;

  // Volume : normale d'un dôme posé sur le contour.
  float h = sqrt(max(1.0 - r * r, 0.0));
  vec3 N = normalize(vec3(r * grad, h));

  // Haut et bas de la goutte (dans son repère, avant les ondes du contour).
  vec2 su = s / max(length(s), 1e-4);
  float low = smoothstep(0.25, 0.85, su.y);
  float ang = atan(q.y, q.x);
  // Petite goutte : 1 ; elle s'efface en grandissant (les détails fins du
  // ménisque et du reflet deviendraient des bandes sur une très grande goutte).
  float small = 1.0 - smoothstep(0.28, 0.62, uRadius / min(uRes.x, uRes.y));

  // Épaisseur : bord assombri et anneau sombre de réflexion interne, qui
  // s'efface en bas, où le ménisque prend la lumière.
  float edge = smoothstep(0.6, 1.0, r);
  float shade = (0.3 * edge * edge + 0.24 * (1.0 - 0.8 * low) * exp(-pow((r - 0.925) / 0.045, 2.0))) * uGlass;
  col *= 1.0 - shade;
  alpha += (1.0 - alpha) * shade;

  // Liseré de Fresnel irisé : ce qui entoure la goutte s'y reflète, plus fort
  // en haut (la lumière de la salle), teinté comme un film de savon.
  float fres = pow(1.0 - N.z, 2.2);
  vec3 env = blurred(uCenter + N.xy * uRadius * 1.7);
  float up = smoothstep(0.45, -0.75, N.y);
  vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + 1.3 * r + 0.08 * ang + 0.03 * uShape.z));
  vec3 rimCol = mix(vec3(0.9, 0.84, 1.0), irid, 0.45);
  col += (env * (0.45 + 1.2 * up) + rimCol * 0.42) * fres * uGlass;
  col += vec3(0.95, 0.93, 1.0) * 0.34 * exp(-pow((r - 0.986) / 0.011, 2.0)) * uGlass;

  // Reflet d'une fenêtre en haut à gauche, courbé par le dôme.
  vec2 wq = (N.xy - vec2(-0.34, -0.5)) / vec2(0.27, 0.12);
  col += vec3(1.0, 0.98, 1.0) * 0.2 * (0.35 + 0.65 * small) * exp(-pow(dot(wq, wq), 2.0)) * uGlass;

  // Reflets : point vif et halo doux en haut à gauche, contre-jour en bas à droite.
  vec3 H1 = normalize(vec3(-0.42, -0.58, 0.7) + vec3(0.0, 0.0, 1.0));
  vec3 H2 = normalize(vec3(0.5, 0.6, 0.62) + vec3(0.0, 0.0, 1.0));
  float k1 = max(dot(N, H1), 0.0);
  col += vec3(1.0) * (0.6 * pow(k1, 110.0) + 0.1 * pow(k1, 10.0)) * uGlass;
  col += vec3(0.85, 0.88, 1.0) * 0.16 * pow(max(dot(N, H2), 0.0), 45.0) * uGlass;

  // Bas de la goutte : la lumière s'y concentre (caustique) ; ménisque et
  // fines vaguelettes le long du bord.
  vec2 kc = (s - vec2(0.22, 0.64)) * vec2(2.6, 5.0);
  col += vec3(1.0, 0.8, 0.66) * 0.15 * exp(-dot(kc, kc)) * uGlass;
  float wob = 0.006 * sin(11.0 * ang + 1.7 * uShape.z) + 0.004 * sin(17.0 * ang - 2.3 * uShape.z + 0.8);
  float line1 = exp(-pow((r - 0.957 - wob) / 0.0065, 2.0));
  float line2 = exp(-pow((r - 0.912 - 1.5 * wob) / 0.005, 2.0));
  float line3 = exp(-pow((r - 0.87 - 2.0 * wob) / 0.004, 2.0));
  float men = smoothstep(0.8, 0.95, r) * (1.0 - smoothstep(0.95, 0.985, r));
  col += vec3(0.95, 0.93, 1.0) * ((0.24 * line1 + 0.12 * line2 + 0.05 * line3) * small + 0.06 * men) * low * uGlass;
  alpha = max(alpha, max(col.r, max(col.g, col.b))); // reflets visibles aussi sur la page

  gl_FragColor = mix(vec4(outside, 1.0), vec4(col, alpha), inside);
}
`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Matrice 2 × 2 par lignes : [[a, b], [c, d]]. */
type Mat2 = [number, number, number, number];
/** Étire de (1 + a) le long de (ux, uy) et comprime d'autant en travers (aire constante). */
function stretch(ux: number, uy: number, a: number): Mat2 {
  const along = 1 + a;
  const across = 1 / along;
  const k = along - across;
  return [across + k * ux * ux, k * ux * uy, k * ux * uy, across + k * uy * uy];
}
const mul = (x: Mat2, y: Mat2): Mat2 => [
  x[0] * y[0] + x[1] * y[2],
  x[0] * y[1] + x[1] * y[3],
  x[2] * y[0] + x[3] * y[2],
  x[2] * y[1] + x[3] * y[3],
];
function invert(x: Mat2): Mat2 {
  const det = x[0] * x[3] - x[1] * x[2] || 1;
  return [x[3] / det, -x[1] / det, -x[2] / det, x[0] / det];
}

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
    const blur = gl ? program(gl, BLUR) : null;
    const main = gl ? program(gl, MAIN) : null;
    if (!gl || !down || !blur || !main) {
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
    // Fond flou : réduit dans A (unité 2), flou horizontal vers B (unité 3),
    // flou vertical de retour dans A, que la goutte lit.
    const blurTex = makeTexture(2);
    const blurTex2 = makeTexture(3);
    const fbo = gl.createFramebuffer();
    const fbo2 = gl.createFramebuffer();
    let fboW = 0;
    let fboH = 0;
    const sizeFbo = (w: number, h: number) => {
      if (w === fboW && h === fboH) return;
      fboW = w;
      fboH = h;
      ([[2, blurTex, fbo], [3, blurTex2, fbo2]] as const).forEach(([unit, tex, target]) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      });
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
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, seen: false };

    // Le liquide : étirement vertical au défilement, traînée derrière le
    // pointeur, agitation de la surface, appel vers le pointeur.
    const jelly = { s: 0, v: 0 };
    const drag = { x: 0, y: 0, vx: 0, vy: 0 };
    const prevPointer = { x: 0, y: 0 };
    const bulge = { x: 0, y: 1, k: 0 };
    let stir = 0;
    const kick = (amount: number) => {
      jelly.v += amount * JELLY_KICK;
      stir = Math.min(1, stir + Math.abs(amount) * 5);
    };

    const nudge = (amount: number) => {
      if (entering || amount === 0) return;
      lastDir = amount > 0 ? 1 : -1;
      const before = target;
      target = clamp01(target + amount);
      kick(target - before);
      lastInput = performance.now();
      if (target >= 1) entering = true;
    };
    const enter = () => {
      if (!entering) kick(0.08);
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
      pointer.seen = true;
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

      // Le liquide : ressorts amortis, intégrés à pas fins pour rester stables.
      const pvx = dt > 0 ? (pointer.x - prevPointer.x) / dt : 0;
      const pvy = dt > 0 ? (pointer.y - prevPointer.y) / dt : 0;
      prevPointer.x = pointer.x;
      prevPointer.y = pointer.y;
      let trailX = pvx * 0.05;
      let trailY = pvy * 0.05;
      const trail = Math.hypot(trailX, trailY);
      if (trail > 0.12) {
        trailX *= 0.12 / trail;
        trailY *= 0.12 / trail;
      }
      const steps = Math.max(1, Math.ceil(dt / 0.008));
      const h = dt / steps;
      const wj = 2 * Math.PI * JELLY_HZ;
      const wd = 2 * Math.PI * DRAG_HZ;
      for (let i = 0; i < steps; i++) {
        jelly.v += (-wj * wj * jelly.s - 2 * JELLY_DAMP * wj * jelly.v) * h;
        jelly.s += jelly.v * h;
        drag.vx += (-wd * wd * (drag.x - trailX) - 2 * DRAG_DAMP * wd * drag.vx) * h;
        drag.vy += (-wd * wd * (drag.y - trailY) - 2 * DRAG_DAMP * wd * drag.vy) * h;
        drag.x += drag.vx * h;
        drag.y += drag.vy * h;
      }
      jelly.s = Math.max(-0.18, Math.min(0.22, jelly.s));
      stir *= Math.exp(-dt / 1.5);

      // Taille du canevas.
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const W = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const H = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      const bw = 160;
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
      // Flou gaussien (écart type ≈ 3,6 texels, soit ≈ 2 % de la largeur de l'écran).
      gl.useProgram(blur.prog);
      gl.uniform2f(blur.u.uFbo, fboW, fboH);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo2);
      gl.uniform1i(blur.u.uSrc, 2);
      gl.uniform2f(blur.u.uStep, BLUR_SPREAD / fboW, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.uniform1i(blur.u.uSrc, 3);
      gl.uniform2f(blur.u.uStep, 0, BLUR_SPREAD / fboH);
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
      const cx = W / 2 + pointer.x * lean;
      const cy = H / 2 + pointer.y * lean;
      const radius = r0 + (rMax - r0) * e;

      // Appel vers le pointeur : la goutte tend son bord vers la souris qui s'approche.
      let reach = 0;
      if (pointer.seen) {
        const px = (pointer.tx + 0.5) * W - cx;
        const py = (pointer.ty + 0.5) * H - cy;
        const dist = Math.hypot(px, py);
        if (dist > 1) {
          const follow = 1 - Math.exp(-dt / 0.15);
          bulge.x += (px / dist - bulge.x) * follow;
          bulge.y += (py / dist - bulge.y) * follow;
          const n = Math.hypot(bulge.x, bulge.y) || 1;
          bulge.x /= n;
          bulge.y /= n;
          reach = BULGE * Math.exp(-Math.pow((dist / radius - 1.1) / 0.45, 2));
        }
      }
      bulge.k += (reach - bulge.k) * (1 - Math.exp(-dt / 0.25));

      // La forme s'efface en grandissant : le film arrive net dans le lecteur.
      const f = 1 - e;
      const f15 = Math.pow(f, 1.5);
      let shape: Mat2 = [1 + OVAL * f15, 0, 0, 1 - 0.8 * OVAL * f15];
      shape = mul(stretch(0, 1, jelly.s * f), shape);
      const trailLen = Math.hypot(drag.x, drag.y);
      if (trailLen > 1e-4) shape = mul(stretch(drag.x / trailLen, drag.y / trailLen, trailLen * f), shape);
      const inv = invert(shape);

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
      gl.uniform2f(main.u.uCenter, cx, cy);
      gl.uniform1f(main.u.uRadius, radius);
      gl.uniformMatrix2fv(main.u.uDeform, false, [inv[0], inv[2], inv[1], inv[3]]);
      gl.uniform4f(main.u.uShape, FLAT * f15, (WAVES + WAVES_STIRRED * stir) * f, (now / 1000) % 1000, FLOW * f);
      gl.uniform3f(main.u.uBulge, bulge.x, bulge.y, bulge.k * f);
      gl.uniform1f(main.u.uField, 0.5 * Math.hypot(W, H) * 0.92);
      gl.uniform1f(main.u.uLens, Math.pow(1 - p, 1.4));
      gl.uniform1f(main.u.uGlass, 1 - smooth(clamp01((p - 0.72) / 0.28)));
      gl.uniform1f(main.u.uDpr, dpr);
      gl.uniform2f(main.u.uBlurPx, 1 / fboW, 1 / fboH);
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
