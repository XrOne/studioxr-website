"use client";

import { useId, useState } from "react";

export default function StoryboardComparison() {
  const [cut, setCut] = useState(50);
  const filter = useId().replace(/:/g, "");
  const picture = "/films/extrait-03-1.jpg";
  return (
    <section className="section" aria-label="Du storyboard au plan">
      <div className="wrap">
        <h2>Du storyboard au plan</h2>
        <p>Étude de contours à partir d’une capture du film.</p>
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <defs><filter id={filter} colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feGaussianBlur stdDeviation="0.6" />
            <feConvolveMatrix order="3" kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" divisor="1" bias="0" preserveAlpha="true" />
            <feComponentTransfer><feFuncR type="linear" slope="-3" intercept=".97" /><feFuncG type="linear" slope="-3" intercept=".95" /><feFuncB type="linear" slope="-3" intercept=".90" /></feComponentTransfer>
          </filter></defs>
        </svg>
        <div className="compare-frame">
          <img src={picture} alt="Plan original, femme derrière une fenêtre sous la pluie" width="960" height="540" />
          <img className="drawing" src={picture} alt="" style={{ filter: `url(#${filter})`, clipPath: `inset(0 ${100-cut}% 0 0)` }} />
        </div>
        <label>Storyboard / capture originale
          <input className="compare-control" type="range" min="0" max="100" value={cut} onChange={event => setCut(Number(event.target.value))} aria-valuetext={cut+" % de storyboard"} />
        </label>
        <div className="comparison-images">
          {[1, 2, 3].map((frame) => <figure key={frame}>
            <img src={"/films/extrait-03-"+frame+".jpg"} alt="" loading="lazy"
              style={{ filter: `url(#${filter})` }} width="960" height="540" />
            <figcaption>{["Début du plan", "Milieu du plan", "Fin du plan"][frame-1]}</figcaption>
          </figure>)}
        </div>
      </div>
    </section>
  );
}
