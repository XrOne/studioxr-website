import { NextResponse } from "next/server";
import { validateBrief } from "@/lib/brief";
import { deliverBrief } from "@/lib/brief-delivery";

/**
 * POST /api/brief — reçoit le formulaire de brief.
 * Tout le sensible (clés, destinataires) reste ici, côté serveur.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

// Limiteur best-effort par instance (suffisant contre le spam basique ;
// pour du multi-instance, brancher Vercel Firewall / KV).
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_MAX;
}

function clientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: Request) {
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez dans quelques minutes." },
      { status: 429 }
    );
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Message trop long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const result = validateBrief(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  // Honeypot rempli : on répond « OK » sans rien envoyer (le bot ne sait pas).
  if (result.isSpam) {
    console.info("[brief] honeypot triggered, dropped");
    return NextResponse.json({ ok: true });
  }

  const delivery = await deliverBrief(result.data);
  if (!delivery.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Votre brief n'a pas pu être transmis. Écrivez-nous directement par e-mail, on vous répond sous 24 h.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
