import { describe, it, expect } from "vitest";
import { LOCALES } from "../config";
import { POST_PROD_COPY } from "../content/parcours/postProd";
import { PREPA_PROD_COPY } from "../content/parcours/prepaProd";
import { TOURNAGE_COPY } from "../content/parcours/tournage";
import { REALISATIONS_COPY } from "../content/realisations";
import { MANIFESTE_COPY } from "../content/manifeste";

/** Même structure que le français : mêmes clés, mêmes longueurs de listes. */
function shape(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(shape);
  if (typeof v === "function") return "fn";
  if (v && typeof v === "object")
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)]));
  return typeof v;
}

const COPIES = {
  postProd: POST_PROD_COPY,
  prepaProd: PREPA_PROD_COPY,
  tournage: TOURNAGE_COPY,
  realisations: REALISATIONS_COPY,
};

describe("pages Parcours traduites", () => {
  for (const [name, copy] of Object.entries(COPIES)) {
    it(`${name} : chaque langue a la structure du français`, () => {
      for (const l of LOCALES) expect(shape(copy[l])).toEqual(shape(copy.fr));
    });
  }

  it("Manifeste : mêmes paragraphes et listes, lignes rouges traduites hors français", () => {
    for (const l of LOCALES) {
      const t = MANIFESTE_COPY[l];
      const fr = MANIFESTE_COPY.fr;
      expect(t.body.map((p) => [!!p.quote, p.parts.length])).toEqual(fr.body.map((p) => [!!p.quote, p.parts.length]));
      expect(t.changes.items).toHaveLength(fr.changes.items.length);
      expect(t.commits.items).toHaveLength(fr.commits.items.length);
      expect(t.marquee).toHaveLength(fr.marquee.length);
      if (l === "fr") expect(t.engagements).toBeUndefined();
      else expect(t.engagements).toHaveLength(6);
    }
  });

  it("Réalisations : un texte par média", () => {
    for (const l of LOCALES) {
      const t = REALISATIONS_COPY[l];
      expect(t.declics.pairs).toHaveLength(3);
      expect(t.declics.episodes).toHaveLength(4);
      expect(t.perroquet.takes).toHaveLength(5);
      expect(t.ado.takes).toHaveLength(5);
    }
  });
});
