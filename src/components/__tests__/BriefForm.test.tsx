import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BriefForm from "../BriefForm";

afterEach(() => vi.unstubAllGlobals());

describe("BriefForm", () => {
  it("affiche les erreurs sans appeler le serveur si incomplet", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<BriefForm contactEmail="contact@jenial.fr" />);
    await userEvent.click(screen.getByRole("button", { name: /envoyer mon brief/i }));
    expect(await screen.findByText("Choisissez un type de projet.")).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envoie puis propose la prise de RDV", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    render(
      <BriefForm
        contactEmail="contact@jenial.fr"
        bookingUrl="https://calendly.com/jenial/30min"
      />
    );
    const u = userEvent.setup();
    await u.click(screen.getByLabelText("Série TV"));
    await u.click(screen.getByLabelText("SFX / effets visuels"));
    await u.click(screen.getByLabelText("D'ici 1 mois"));
    await u.click(screen.getByLabelText("10 à 50 k€"));
    await u.type(screen.getByLabelText(/nom et prénom/i), "Alex Martin");
    await u.type(screen.getByLabelText(/e-mail professionnel/i), "alex@acme.fr");
    await u.click(screen.getByLabelText(/J.accepte que Jenial/));
    await u.click(screen.getByRole("button", { name: /envoyer mon brief/i }));

    expect(fetchMock).toHaveBeenCalledWith("/api/brief", expect.anything());
    const link = await screen.findByRole("link", { name: /réserver un créneau/i });
    expect(link).toHaveAttribute("href", "https://calendly.com/jenial/30min");
    expect(screen.getByText(/MERCI, ALEX/)).toBeInTheDocument();
  });
});
