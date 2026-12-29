import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import CguPage from "@/app/[lang]/cgu/page";
import ConfidentialitePage from "@/app/[lang]/confidentialite/page";
import MentionsLegalesPage from "@/app/[lang]/mentions-legales/page";
import { organizationJsonLd } from "../seo";

const texte = () =>
  screen.getByRole("main").textContent!.replace(/\u00a0/g, " ");

describe("coordonnées de XR-ONE", () => {
  it("les mentions légales donnent le siège et le SIRET actuels", () => {
    render(<MentionsLegalesPage />);
    expect(texte()).toContain(
      "Siège social : Bureau 326, 59 rue de Ponthieu, 75008 Paris, France.",
    );
    expect(texte()).toContain("SIRET (siège) : 881 808 828 00027.");
  });

  it("les moteurs de recherche lisent la même adresse que les visiteurs", () => {
    const organisation = organizationJsonLd()["@graph"].find(
      (n) => n["@type"] === "Organization",
    ) as { address: Record<string, string>; email: string };
    const { streetAddress, postalCode, addressLocality } = organisation.address;
    render(<MentionsLegalesPage />);
    expect(streetAddress).toBe("Bureau 326, 59 rue de Ponthieu");
    expect(texte()).toContain(
      `${streetAddress}, ${postalCode} ${addressLocality}`,
    );
    expect(organisation.email).toBe("contact@jenial.app");
  });

  it.each([
    ["mentions légales", MentionsLegalesPage],
    ["confidentialité", ConfidentialitePage],
    ["CGU", CguPage],
  ])("%s : une seule adresse e-mail, pied de page compris", (_, Page) => {
    const { container } = render(<Page />);
    const emails = container.innerHTML.match(/[\w.+-]+@[\w-]+\.\w+/g);
    expect([...new Set(emails)]).toEqual(["contact@jenial.app"]);
  });
});
