import { describe, it, expect } from "vitest";
import { LOCALES } from "../config";
import { BRIEF_FORM_COPY, BRIEF_MESSAGES, BRIEF_PAGE_COPY, briefOptions } from "../content/brief";
import { NEEDS, PROJECT_TYPES, validateBrief, formatBriefText } from "@/lib/brief";

const valid = {
  projectType: "serie-tv",
  needs: ["sfx"],
  deadline: "1-mois",
  budget: "10-50k",
  message: "",
  name: "Alex",
  company: "",
  email: "alex@acme.com",
  phone: "",
  consent: true,
  website: "",
};

describe("brief multilingue", () => {
  it("chaque langue a toutes les étiquettes, avec les mêmes valeurs", () => {
    for (const l of LOCALES) {
      const o = briefOptions(l);
      expect(o.projectTypes.map((x) => x.value)).toEqual(PROJECT_TYPES.map((x) => x.value));
      expect(o.needs.map((x) => x.value)).toEqual(NEEDS.map((x) => x.value));
      if (l !== "fr") {
        // aucune étiquette laissée en français
        o.projectTypes.forEach((x, i) => expect(x.label).not.toBe(PROJECT_TYPES[i].label));
      }
      expect(Object.keys(BRIEF_FORM_COPY[l]).sort()).toEqual(Object.keys(BRIEF_FORM_COPY.fr).sort());
      expect(BRIEF_PAGE_COPY[l].steps).toHaveLength(3);
    }
  });

  it("valide avec les messages de la langue", () => {
    const r = validateBrief({}, BRIEF_MESSAGES.en);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.projectType).toBe("Choose a project type.");
  });

  it("garde la langue du site dans le brief reçu, ignore une valeur inconnue", () => {
    const r = validateBrief({ ...valid, lang: "ar" });
    expect(r.ok && r.data.lang).toBe("ar");
    if (r.ok) expect(formatBriefText(r.data)).toContain("Langue du site : العربية");
    const fr = validateBrief({ ...valid, lang: "fr" });
    expect(fr.ok && fr.data.lang).toBeUndefined();
    const bad = validateBrief({ ...valid, lang: "<script>" });
    expect(bad.ok && bad.data.lang).toBeUndefined();
    if (fr.ok) expect(formatBriefText(fr.data)).not.toContain("Langue du site");
  });
});
