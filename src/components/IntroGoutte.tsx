"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import "./intro-goutte.css";

/**
 * Ouverture « goutte » de l'accueil.
 *
 * Au chargement, nos films tournent en plein écran, floutés et assombris ;
 * une goutte de verre au centre les montre nets, déformés comme dans une
 * boule de cristal. En faisant défiler, on avance dans la goutte : elle
 * grossit jusqu'à remplir l'écran, la déformation disparaît et le texte
 * d'accroche apparaît. Si le défilement s'arrête à mi-chemin, la page
 * termine le mouvement dans le sens où l'on allait.
 *
 * Rendu : WebGL (un seul shader plein écran) au-dessus de deux balises
 * <video> floutées en CSS, qui servent aussi de textures (une seule lecture
 * par clip). Sans WebGL : le flou se lève simplement au défilement.
 * Avec « réduire les animations » : image fixe nette, texte visible, pas
 * d'effet de défilement.
 */

type Clip = { src: string; poster: string };

/** Clips de 6 s préparés par gif-process/scripts/make_intro_clips.sh. */
const CLIPS: Clip[] = [
  { src: "/intro/goutte-02-foret_v002.mp4", poster: "/intro/goutte-02-foret_v002.jpg" },
  { src: "/intro/goutte-03-couloir_v002.mp4", poster: "/intro/goutte-03-couloir_v002.jpg" },
  { src: "/intro/goutte-01-nuit-pluie_v002.mp4", poster: "/intro/goutte-01-nuit-pluie_v002.jpg" },
];

/** Fondu enchaîné entre deux clips (s). */
const FADE_S = 1.2;
/** Seuil de défilement à partir duquel le texte d'accroche apparaît. */
const OPEN_AT = 0.45;
/** Densité de pixels maximale du canevas (coût GPU). */
const MAX_DPR = 1.5;

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform sampler2D uTex0;
uniform sampler2D uTex1;
uniform float uMix;      // poids du clip 1 (fondu)
uniform vec2 uRes;       // taille du canevas (px)
uniform vec2 uVid0;      // taille du clip 0
uniform vec2 uVid1;      // taille du clip 1
uniform vec2 uCenter;    // centre de la goutte (px, origine en haut à gauche)
uniform float uRadius;   // rayon de la goutte (px)
uniform float uField;    // rayon du champ vu par la goutte (px)
uniform float uLens;     // 1 = boule de cristal, 0 = vue plate
uniform float uGlass;    // intensité des reflets et du liseré
uniform float uDpr;

vec2 coverUV(vec2 p, vec2 vid) {
  float s = max(uRes.x / vid.x, uRes.y / vid.y);
  return (p - 0.5 * uRes) / (vid * s) + 0.5;
}

vec3 scene(vec2 p) {
  vec3 a = texture2D(uTex0, clamp(coverUV(p, uVid0), 0.001, 0.999)).rgb;
  vec3 b = texture2D(uTex1, clamp(coverUV(p, uVid1), 0.001, 0.999)).rgb;
  return mix(a, b, uMix);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 d = p - uCenter;
  float r = length(d) / uRadius;
  float aa = 1.5 * uDpr / uRadius;
  float inside = 1.0 - smoothstep(1.0 - aa, 1.0, r);

  if (inside <= 0.0) {
    // Léger halo sombre autour de la goutte pour la détacher du fond.
    float halo = (1.0 - smoothstep(1.0, 1.1, r)) * 0.28 * uGlass;
    gl_FragColor = vec4(0.0, 0.0, 0.0, halo);
    return;
  }

  vec2 q = d / uRadius;
  // Profil « boule de cristal » : le centre reste lisible, les bords
  // compressent un champ large (tout le plan tient dans la goutte).
  float rc = min(r, 0.9999);
  float fish = asin(rc) / 1.5707963;
  float g = mix(rc, fish, uLens);
  float field = mix(uRadius, uField, uLens);
  vec2 dir = r > 0.0001 ? d / length(d) : vec2(0.0);
  vec2 off = dir * g * field;

  // Aberration chromatique sur le bord.
  float ca = 0.035 * uGlass * pow(rc, 3.0);
  vec3 col;
  col.r = scene(uCenter + off * (1.0 + ca)).r;
  col.g = scene(uCenter + off).g;
  col.b = scene(uCenter + off * (1.0 - ca)).b;

  // Volume : bord assombri, teinte irisée, liseré lumineux.
  float rim = smoothstep(0.55, 1.0, rc);
  float ang = atan(q.y, q.x);
  vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + rc * 1.2 + ang * 0.06));
  col *= 1.0 - 0.38 * rim * rim * uGlass;
  col += irid * 0.12 * pow(rim, 3.0) * uGlass;
  col += vec3(0.92, 0.88, 1.0) * 0.28 * exp(-pow((rc - 0.982) / 0.013, 2.0)) * uGlass;

  // Reflets : grand reflet doux en haut à gauche, point vif, caustique en bas.
  float spec = smoothstep(0.45, 0.0, length((q - vec2(-0.36, -0.44)) * vec2(1.0, 1.4)));
  col += vec3(1.0) * 0.18 * spec * spec * uGlass;
  col += vec3(1.0) * 0.4 * smoothstep(0.07, 0.0, length(q - vec2(-0.5, -0.52))) * uGlass;
  float caus = smoothstep(0.5, 0.0, length((q - vec2(0.3, 0.66)) * vec2(1.0, 2.4)));
  col += vec3(0.95, 0.62, 0.5) * 0.14 * caus * uGlass;

  gl_FragColor = vec4(col * inside, inside);
}
`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("[IntroGoutte] shader :", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

type Props = {
  /** true si l'ouverture est rendue sous l'en-tête collant (dans <main>) : elle remonte alors de sa hauteur. */
  underHeader?: boolean;
};

export default function IntroGoutte({ underHeader = false }: Props) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const v0 = useRef<HTMLVideoElement>(null);
  const v1 = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const vids = [v0.current, v1.current];
    const content = contentRef.current;
    const title = titleRef.current;
    if (!stage || !canvas || !vids[0] || !vids[1] || !content || !title) return;
    const videos = vids as HTMLVideoElement[];

    // Sous l'en-tête collant, la goutte remonte de sa hauteur pour occuper tout l'écran.
    const header = underHeader ? document.querySelector<HTMLElement>("header") : null;
    const placeUnderHeader = () => {
      stage.style.marginTop = header ? `-${header.offsetHeight}px` : "";
    };
    placeUnderHeader();

    // Titre centré dans la goutte tant que le texte d'accroche est caché.
    const measureTitle = () => {
      const shift = (content.offsetHeight - title.offsetHeight) / 2;
      stage.style.setProperty("--title-shift", `${Math.max(0, shift)}px`);
    };
    measureTitle();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      stage.classList.add("is-static", "is-open");
      return () => {
        stage.style.marginTop = "";
      };
    }

    // ---- WebGL ----
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
    let program: WebGLProgram | null = null;
    const textures: (WebGLTexture | null)[] = [null, null];
    let u: Record<string, WebGLUniformLocation | null> = {};
    if (gl) {
      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      if (vs && fs) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.warn("[IntroGoutte] programme :", gl.getProgramInfoLog(program));
            program = null;
          }
        }
      }
      if (program) {
        gl.useProgram(program);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(program, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        for (const name of ["uTex0", "uTex1", "uMix", "uRes", "uVid0", "uVid1", "uCenter", "uRadius", "uField", "uLens", "uGlass", "uDpr"]) {
          u[name] = gl.getUniformLocation(program, name);
        }
        for (let i = 0; i < 2; i++) {
          const t = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          // Noir 1×1 en attendant la première image.
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0]));
          textures[i] = t;
        }
        gl.uniform1i(u.uTex0, 0);
        gl.uniform1i(u.uTex1, 1);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      }
    }
    const useGL = !!(gl && program);
    stage.classList.toggle("no-gl", !useGL);

    // Taille des sources (clip ou affiche) pour le recadrage « cover ».
    const srcSize: [number, number][] = [[1280, 720], [1280, 720]];
    const hasFrame = [false, false];
    const upload = (i: number, source: TexImageSource, w: number, h: number) => {
      if (!gl || !useGL) return;
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, textures[i]);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      srcSize[i] = [w, h];
      hasFrame[i] = true;
    };

    // L'affiche du premier clip sert de texture tant que la vidéo n'a pas démarré.
    const poster = new Image();
    poster.onload = () => {
      if (!hasFrame[0]) upload(0, poster, poster.naturalWidth, poster.naturalHeight);
    };
    poster.src = CLIPS[0].poster;

    // ---- Lecture en boucle des clips, fondu entre deux balises ----
    let active = 0; // balise visible
    let clip = 0; // clip affiché dans la balise active
    let fadeStart = -1; // horodatage du fondu en cours (ms), -1 sinon
    let weight1 = 0; // poids de la balise 1
    let visible = true;
    const playActive = () => {
      if (visible) videos[active].play().catch(() => {});
    };
    videos[0].src = CLIPS[0].src;
    videos[1].src = CLIPS[1 % CLIPS.length].src;
    videos[1].load();
    playActive();

    const stepClips = (now: number) => {
      const a = videos[active];
      const b = videos[1 - active];
      if (fadeStart < 0 && a.duration && a.currentTime >= a.duration - FADE_S) {
        b.currentTime = 0;
        b.play().catch(() => {});
        fadeStart = now;
      }
      let f = 0;
      if (fadeStart >= 0) {
        f = clamp01((now - fadeStart) / (FADE_S * 1000));
        if (f >= 1) {
          a.pause();
          active = 1 - active;
          clip = (clip + 1) % CLIPS.length;
          fadeStart = -1;
          f = 0;
          const hidden = videos[1 - active];
          hidden.src = CLIPS[(clip + 1) % CLIPS.length].src;
          hidden.load();
        }
      }
      weight1 = active === 0 ? f : 1 - f;
      videos[1].style.opacity = String(weight1);
    };

    // ---- Défilement : progression dans la goutte ----
    let target = 0;
    let progress = 0;
    let open = false;
    const readProgress = () => {
      const rect = stage.getBoundingClientRect();
      const span = stage.offsetHeight - window.innerHeight;
      target = span > 0 ? clamp01(-rect.top / span) : 1;
    };

    // Fin de mouvement : si l'on s'arrête dans la goutte, on termine dans le sens du geste.
    let lastY = window.scrollY;
    let dir = 1;
    let touching = false;
    let settleTimer = 0;
    const settle = () => {
      if (touching) return;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      const end = top + stage.offsetHeight - window.innerHeight;
      const y = window.scrollY;
      if (y > top + 4 && y < end - 4) {
        window.scrollTo({ top: dir >= 0 ? end : top, behavior: "smooth" });
      }
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) dir = y > lastY ? 1 : -1;
      lastY = y;
      readProgress();
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 160);
    };
    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 220);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    // ---- Taille du canevas ----
    let W = 0;
    let H = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      placeUnderHeader();
      measureTitle();
      readProgress();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // ---- Boucle de rendu (seulement quand l'ouverture est à l'écran) ----
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      stepClips(now);
      progress += (target - progress) * 0.16;
      if (Math.abs(target - progress) < 0.0005) progress = target;
      const p = progress;

      const shouldOpen = p > OPEN_AT;
      if (shouldOpen !== open) {
        open = shouldOpen;
        stage.classList.toggle("is-open", open);
      }
      stage.style.setProperty("--goutte-p", p.toFixed(4));

      if (!useGL || !gl) return;
      for (let i = 0; i < 2; i++) {
        const v = videos[i];
        const needed = i === 1 ? weight1 > 0 : weight1 < 1;
        if (needed && v.readyState >= 2 && v.videoWidth) upload(i, v, v.videoWidth, v.videoHeight);
      }
      const cw = canvas.width;
      const ch = canvas.height;
      gl.viewport(0, 0, cw, ch);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const r0 = cw < ch ? 0.33 * cw : 0.2 * ch;
      const rMax = 0.5 * Math.hypot(cw, ch) * 1.04;
      const e = smooth(p);
      gl.uniform2f(u.uRes, cw, ch);
      gl.uniform2f(u.uVid0, srcSize[0][0], srcSize[0][1]);
      gl.uniform2f(u.uVid1, srcSize[1][0], srcSize[1][1]);
      gl.uniform1f(u.uMix, hasFrame[1] ? weight1 : 0);
      gl.uniform2f(u.uCenter, cw / 2, ch / 2);
      gl.uniform1f(u.uRadius, r0 + (rMax - r0) * e);
      gl.uniform1f(u.uField, 0.5 * Math.hypot(cw, ch) * 0.92);
      gl.uniform1f(u.uLens, Math.pow(1 - p, 1.4));
      gl.uniform1f(u.uGlass, 1 - smooth(clamp01((p - 0.72) / 0.28)));
      gl.uniform1f(u.uDpr, dpr);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          playActive();
          if (!raf) raf = requestAnimationFrame(frame);
        } else {
          videos.forEach((v) => v.pause());
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 },
    );
    io.observe(stage);
    readProgress();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      videos.forEach((v) => v.pause());
      stage.style.marginTop = "";
      if (gl) gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [underHeader]);

  return (
    <section ref={stageRef} className="goutte" aria-label="Ouverture">
      <div className="goutte-sticky">
        <div className="goutte-bg" aria-hidden="true">
          <video ref={v0} muted playsInline preload="auto" poster={CLIPS[0].poster} />
          <video ref={v1} muted playsInline preload="auto" style={{ opacity: 0 }} />
        </div>
        <canvas ref={canvasRef} className="goutte-canvas" aria-hidden="true" />
        <div className="goutte-overlay">
          <div ref={contentRef} className="goutte-content">
            <p ref={titleRef} className="display goutte-title">
              JEN<span>IA</span>L
            </p>
            <p className="goutte-sub">Du script au pixel, pour le cinéma, les séries et les plateformes.</p>
            <div className="goutte-actions">
              <Link href="/brief" className="goutte-btn goutte-btn--main">
                Envoyer un brief
              </Link>
              <a href="#capacities" className="goutte-btn">
                Découvrir le studio
              </a>
            </div>
          </div>
        </div>
        <div className="goutte-cue" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
