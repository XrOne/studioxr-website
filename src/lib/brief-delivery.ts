// Importé uniquement par la route API (src/app/api/brief/route.ts).
import { formatBriefText, labelOf, PROJECT_TYPES, type BriefInput } from "./brief";

/**
 * Acheminement d'un brief validé — SERVEUR UNIQUEMENT.
 *
 * Deux canaux, cumulables, configurés par variables d'environnement
 * (jamais exposées au navigateur : pas de préfixe NEXT_PUBLIC_) :
 *   - RESEND_API_KEY + BRIEF_TO_EMAIL (+ BRIEF_FROM_EMAIL) → e-mail via Resend
 *   - BRIEF_WEBHOOK_URL → POST JSON (Make, n8n, Zapier, Slack, CRM…)
 *
 * Mode dry-run : BRIEF_DRY_RUN=1, ou aucun canal configuré hors production.
 * Le brief est alors seulement loggé (sans données perso en clair).
 */

export type DeliveryResult =
  | { ok: true; channels: string[]; dryRun: boolean }
  | { ok: false; reason: "not_configured" | "delivery_failed" };

const TIMEOUT_MS = 8000;
const RETRIES = 2;

async function postWithRetry(
  url: string,
  init: RequestInit,
  label: string
): Promise<boolean> {
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return true;
      // 4xx (hors 429) : inutile de réessayer
      if (res.status < 500 && res.status !== 429) {
        console.error(`[brief] ${label} rejected: HTTP ${res.status}`);
        return false;
      }
      console.warn(`[brief] ${label} HTTP ${res.status}, attempt ${attempt + 1}`);
    } catch (err) {
      console.warn(
        `[brief] ${label} network error, attempt ${attempt + 1}:`,
        err instanceof Error ? err.message : err
      );
    }
    if (attempt < RETRIES) await new Promise((r) => setTimeout(r, 400 * 2 ** attempt));
  }
  return false;
}

function sendEmail(b: BriefInput, apiKey: string, to: string): Promise<boolean> {
  const from = process.env.BRIEF_FROM_EMAIL || "Jenial <onboarding@resend.dev>";
  return postWithRetry(
    "https://api.resend.com/emails",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: b.email,
        subject: `Brief — ${labelOf(b.projectType, PROJECT_TYPES)} — ${b.company || b.name}`,
        text: formatBriefText(b),
      }),
    },
    "resend"
  );
}

function sendWebhook(b: BriefInput, url: string): Promise<boolean> {
  const { website: _honeypot, ...payload } = b;
  void _honeypot;
  return postWithRetry(
    url,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "jenial-site/brief",
        receivedAt: new Date().toISOString(),
        brief: payload,
        text: formatBriefText(b),
      }),
    },
    "webhook"
  );
}

export async function deliverBrief(b: BriefInput): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BRIEF_TO_EMAIL;
  const webhook = process.env.BRIEF_WEBHOOK_URL;
  const hasEmail = !!apiKey && !!to;
  const hasWebhook = !!webhook;

  const dryRun =
    process.env.BRIEF_DRY_RUN === "1" ||
    (!hasEmail && !hasWebhook && process.env.NODE_ENV !== "production");

  if (dryRun) {
    console.info("[brief] DRY-RUN — brief non envoyé", {
      projectType: b.projectType,
      needs: b.needs,
      deadline: b.deadline,
      budget: b.budget,
      emailDomain: b.email.split("@")[1],
    });
    return { ok: true, channels: [], dryRun: true };
  }

  if (!hasEmail && !hasWebhook) {
    console.error("[brief] Aucun canal configuré (RESEND_API_KEY+BRIEF_TO_EMAIL ou BRIEF_WEBHOOK_URL).");
    return { ok: false, reason: "not_configured" };
  }

  const jobs: Promise<[string, boolean]>[] = [];
  if (hasEmail) jobs.push(sendEmail(b, apiKey!, to!).then((ok) => ["email", ok]));
  if (hasWebhook) jobs.push(sendWebhook(b, webhook!).then((ok) => ["webhook", ok]));

  const results = await Promise.all(jobs);
  const delivered = results.filter(([, ok]) => ok).map(([c]) => c);
  // Un seul canal réussi suffit : le lead n'est pas perdu.
  if (delivered.length === 0) return { ok: false, reason: "delivery_failed" };
  return { ok: true, channels: delivered, dryRun: false };
}
