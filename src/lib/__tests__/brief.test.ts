import { describe, it, expect } from "vitest";
import { validateBrief, formatBriefText } from "../brief";
import { resolveBookingUrl } from "../booking";

const valid = {
  projectType: "long-metrage",
  needs: ["hybride", "workflow-ia"],
  deadline: "1-mois",
  budget: "10-50k",
  message: "Un spot de 20 s",
  name: "  Alex Martin ",
  company: "Acme",
  email: "Alex@Acme.FR",
  phone: "",
  consent: true,
  website: "",
};

describe("validateBrief", () => {
  it("accepte un brief complet et normalise", () => {
    const r = validateBrief(valid);
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.name).toBe("Alex Martin");
      expect(r.data.email).toBe("alex@acme.fr");
      expect(r.isSpam).toBe(false);
    }
  });

  it("refuse un payload vide avec une erreur par champ requis", () => {
    const r = validateBrief({});
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(Object.keys(r.errors).sort()).toEqual(
        ["budget", "consent", "deadline", "email", "name", "needs", "projectType"].sort()
      );
    }
  });

  it("refuse des valeurs hors liste et un e-mail invalide", () => {
    const r = validateBrief({ ...valid, projectType: "hack", email: "pas-un-mail" });
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.errors.projectType).toBeDefined();
      expect(r.errors.email).toBeDefined();
    }
  });

  it("refuse un besoin inconnu et dédoublonne", () => {
    expect(validateBrief({ ...valid, needs: ["hack"] }).ok).toBe(false);
    const r = validateBrief({ ...valid, needs: ["sfx", "sfx"] });
    expect(r.ok && r.data.needs).toEqual(["sfx"]);
  });

  it("exige consent === true (pas une chaîne)", () => {
    const r = validateBrief({ ...valid, consent: "true" });
    expect(r.ok).toBe(false);
  });

  it("borne la longueur du message", () => {
    const r = validateBrief({ ...valid, message: "x".repeat(3001) });
    expect(r.ok).toBe(false);
  });

  it("signale le honeypot sans bloquer la validation", () => {
    const r = validateBrief({ ...valid, website: "http://spam" });
    expect(r.ok && r.isSpam).toBe(true);
  });

  it("formatBriefText produit des libellés lisibles", () => {
    const r = validateBrief(valid);
    if (!r.ok) throw new Error("invalid");
    const t = formatBriefText(r.data);
    expect(t).toContain("Long métrage cinéma");
    expect(t).toContain("Tournage hybride (plans IA + plans tournés), Workflow IA pour vos équipes");
    expect(t).toContain("10 à 50 k€");
  });
});

describe("resolveBookingUrl", () => {
  it("ignore vide, # et non-https", () => {
    expect(resolveBookingUrl("")).toBeUndefined();
    expect(resolveBookingUrl("#")).toBeUndefined();
    expect(resolveBookingUrl("javascript:alert(1)")).toBeUndefined();
  });
  it("garde une URL https", () => {
    expect(resolveBookingUrl("https://calendly.com/jenial/30min")).toBe(
      "https://calendly.com/jenial/30min"
    );
  });
});
