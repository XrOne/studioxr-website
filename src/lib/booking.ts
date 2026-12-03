/**
 * URL de prise de RDV (Calendly, Cal.com, Google Agenda…).
 * Priorité : Réglages Sanity (calendlyUrl) → NEXT_PUBLIC_BOOKING_URL → aucune.
 * Une URL de prise de RDV est publique par nature : pas un secret.
 */
export function resolveBookingUrl(sanityUrl?: string | null): string | undefined {
  const candidates = [sanityUrl, process.env.NEXT_PUBLIC_BOOKING_URL];
  for (const c of candidates) {
    const v = c?.trim();
    if (v && v !== "#" && /^https:\/\//i.test(v)) return v;
  }
  return undefined;
}
