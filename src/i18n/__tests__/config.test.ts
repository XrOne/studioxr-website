import { describe, expect, it } from "vitest";
import { localePath, splitLocale, LOCALES } from "../config";
import { getDictionary } from "../index";
import fr from "../dictionaries/fr";

function keys(obj: unknown, prefix = ""): string[] {
  if (typeof obj !== "object" || obj === null || Array.isArray(obj)) return [prefix];
  return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
}

describe("localePath", () => {
  it("laisse le français sans préfixe", () => {
    expect(localePath("fr", "/")).toBe("/");
    expect(localePath("fr", "/manifeste")).toBe("/manifeste");
    expect(localePath("fr", "/#process")).toBe("/#process");
  });
  it("préfixe les autres langues, ancres comprises", () => {
    expect(localePath("en", "/")).toBe("/en");
    expect(localePath("es", "/manifeste")).toBe("/es/manifeste");
    expect(localePath("ar", "/#process")).toBe("/ar#process");
    expect(localePath("ar", "/parcours/prepa-prod#realisations")).toBe(
      "/ar/parcours/prepa-prod#realisations",
    );
  });
  it("ne touche pas aux liens externes", () => {
    expect(localePath("en", "mailto:contact@jenial.fr")).toBe("mailto:contact@jenial.fr");
    expect(localePath("ar", "https://jenial.app")).toBe("https://jenial.app");
  });
});

describe("splitLocale", () => {
  it("retrouve la langue et le chemin", () => {
    expect(splitLocale("/")).toEqual({ locale: "fr", path: "/" });
    expect(splitLocale("/brief")).toEqual({ locale: "fr", path: "/brief" });
    expect(splitLocale("/en")).toEqual({ locale: "en", path: "/" });
    expect(splitLocale("/ar/parcours/tournage")).toEqual({ locale: "ar", path: "/parcours/tournage" });
  });
  it("aller-retour avec localePath", () => {
    for (const l of LOCALES) {
      for (const p of ["/", "/brief", "/parcours/post-prod"]) {
        expect(splitLocale(localePath(l, p))).toEqual({ locale: l, path: p });
      }
    }
  });
});

describe("dictionnaires", () => {
  it("ont tous les mêmes clés que le français, sans texte vide", () => {
    const ref = keys(fr).sort();
    for (const l of LOCALES) {
      const d = getDictionary(l);
      expect(keys(d).sort()).toEqual(ref);
      if (l !== "fr") {
        for (const k of ref) {
          const v = k.split(".").reduce<unknown>((o, kk) => (o as Record<string, unknown>)[kk], d);
          expect(String(v).trim(), `${l}:${k}`).not.toBe("");
        }
      }
    }
  });
});
