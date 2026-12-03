"use client";

import { useState } from "react";

/** Same frame on both sides so the split isolates precipitation and contrast. */
export default function WeatherComparison() {
  const [cut, setCut] = useState(50);
  return (
    <figure className="weather-study">
      <div className="compare-frame">
        <img src="/films/extrait-18.jpg" width="960" height="540" alt="Silhouette en manteau dans une forêt" />
        <div className="weather-overlay" aria-hidden="true" style={{ clipPath: `inset(0 0 0 ${cut}%)` }}>
          <img alt="" src="/films/extrait-18.jpg" width="960" height="540" />
          <div className="rain-field" />
        </div>
      </div>
      <figcaption><label>Capture originale / simulation de pluie
        <input className="compare-control" type="range" min="0" max="100" value={cut}
          onChange={event => setCut(Number(event.target.value))} aria-valuetext={cut+" % de capture originale"} />
      </label></figcaption>
    </figure>
  );
}
