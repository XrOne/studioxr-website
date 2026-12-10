// @vitest-environment node
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const valid = {
  projectType: "serie-tv",
  needs: ["storyboard", "sfx"],
  deadline: "urgent",
  budget: "inconnu",
  message: "",
  name: "Sam",
  company: "",
  email: "sam@example.com",
  phone: "",
  consent: true,
  website: "",
};

let ipCounter = 0;
function req(body: unknown) {
  ipCounter++;
  return new Request("http://localhost/api/brief", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${ipCounter}` },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/brief", () => {
  const fetchMock = vi.fn();
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("422 sur payload invalide", async () => {
    const { POST } = await import("../route");
    const res = await POST(req({ name: "" }));
    expect(res.status).toBe(422);
  });

  it("400 sur JSON cassé", async () => {
    const { POST } = await import("../route");
    const res = await POST(req("{oops"));
    expect(res.status).toBe(400);
  });

  it("dry-run en dev sans canal : 200, aucun appel réseau", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const { POST } = await import("../route");
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("honeypot : 200 mais rien n'est envoyé", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("BRIEF_TO_EMAIL", "team@example.com");
    const { POST } = await import("../route");
    const res = await POST(req({ ...valid, website: "spam" }));
    expect(res.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("envoie via Resend avec la clé serveur et reply_to client", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("BRIEF_TO_EMAIL", "team@example.com");
    fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));
    const { POST } = await import("../route");
    const res = await POST(req(valid));
    expect(res.status).toBe(200);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers.Authorization).toBe("Bearer re_test");
    expect(JSON.parse(init.body).reply_to).toBe("sam@example.com");
  });

  it("502 si le canal échoue (pas de réessai sur 4xx)", async () => {
    vi.stubEnv("BRIEF_WEBHOOK_URL", "https://hooks.example.com/x");
    fetchMock.mockResolvedValue(new Response("bad", { status: 400 }));
    const { POST } = await import("../route");
    const res = await POST(req(valid));
    expect(res.status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("en production sans canal → 502 (lead jamais perdu en silence)", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const { POST } = await import("../route");
    const res = await POST(req(valid));
    expect(res.status).toBe(502);
  });

  it("429 après 5 envois depuis la même IP", async () => {
    vi.stubEnv("BRIEF_DRY_RUN", "1");
    const { POST } = await import("../route");
    const mk = () =>
      new Request("http://localhost/api/brief", {
        method: "POST",
        headers: { "x-forwarded-for": "1.2.3.4" },
        body: JSON.stringify(valid),
      });
    for (let i = 0; i < 5; i++) expect((await POST(mk())).status).toBe(200);
    expect((await POST(mk())).status).toBe(429);
  });
});
