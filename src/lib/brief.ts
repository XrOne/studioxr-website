/**
 * Brief projet — schéma partagé client / serveur.
 *
 * Source unique des options du formulaire et de la validation.
 * Le client s'en sert pour l'UI, la route API /api/brief le réutilise
 * pour revalider (on ne fait jamais confiance au navigateur).
 * Aucune dépendance externe : validation écrite à la main, testée.
 */

import { isLocale, LOCALE_INFO, type Locale } from "@/i18n/config";

export interface BriefOption {
  value: string;
  label: string;
}

/** Format du projet — cinéma, séries et plateformes en priorité. */
export const PROJECT_TYPES: BriefOption[] = [
  { value: "long-metrage", label: "Long métrage cinéma" },
  { value: "serie-tv", label: "Série TV" },
  { value: "plateforme", label: "Série ou film plateforme (streaming, VOD)" },
  { value: "court-metrage", label: "Court métrage" },
  { value: "pub", label: "Pub / film de marque" },
  { value: "workflow", label: "Workflow IA pour vos équipes" },
  { value: "autre", label: "Autre" },
];

/** Ce dont la production a besoin (plusieurs choix possibles). */
export const NEEDS: BriefOption[] = [
  { value: "storyboard", label: "Storyboard & prévisualisation" },
  { value: "hybride", label: "Tournage hybride (plans IA + plans tournés)" },
  { value: "sfx", label: "SFX / effets visuels" },
  { value: "plans-ia", label: "Plans ou séquences IA" },
  { value: "direction-artistique", label: "Moodboard & direction artistique" },
  { value: "workflow-ia", label: "Workflow IA pour vos équipes" },
];

export const DEADLINES: BriefOption[] = [
  { value: "urgent", label: "Moins de 2 semaines" },
  { value: "1-mois", label: "D'ici 1 mois" },
  { value: "1-3-mois", label: "1 à 3 mois" },
  { value: "flexible", label: "Pas de date fixe" },
];

export const BUDGETS: BriefOption[] = [
  { value: "lt-10k", label: "Moins de 10 k€" },
  { value: "10-50k", label: "10 à 50 k€" },
  { value: "50-150k", label: "50 à 150 k€" },
  { value: "gt-150k", label: "Plus de 150 k€" },
  { value: "inconnu", label: "À définir ensemble" },
];

export const LIMITS = {
  name: 120,
  company: 120,
  email: 254,
  phone: 40,
  message: 3000,
  about: 1000,
} as const;

export interface BriefInput {
  projectType: string;
  needs: string[];
  deadline: string;
  budget: string;
  message: string;
  /** « Parlez-nous de vous » : facultatif (rôle, société, projets). */
  about: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  consent: boolean;
  /** Honeypot anti-spam : doit rester vide. */
  website: string;
  /** Langue du site au moment de l'envoi (fr par défaut). */
  lang?: Locale;
}

export type BriefField = Exclude<keyof BriefInput, "website" | "lang">;
export type BriefErrors = Partial<Record<BriefField, string>>;

export type BriefValidation =
  | { ok: true; data: BriefInput; isSpam: boolean }
  | { ok: false; errors: BriefErrors };

/** Messages d'erreur, traduisibles (le français sert côté serveur). */
export interface BriefMessages {
  projectType: string;
  needs: string;
  deadline: string;
  budget: string;
  nameMissing: string;
  nameTooLong: string;
  emailMissing: string;
  emailInvalid: string;
  companyTooLong: string;
  phoneTooLong: string;
  messageTooLong: (max: number) => string;
  consent: string;
}

export const BRIEF_MESSAGES_FR: BriefMessages = {
  projectType: "Choisissez un type de projet.",
  needs: "Choisissez au moins un besoin.",
  deadline: "Indiquez un délai.",
  budget: "Indiquez une fourchette (ou « je ne sais pas »).",
  nameMissing: "Votre nom, pour savoir à qui répondre.",
  nameTooLong: "Nom trop long.",
  emailMissing: "Votre e-mail, pour vous répondre.",
  emailInvalid: "Cet e-mail ne semble pas valide.",
  companyTooLong: "Nom d'entreprise trop long.",
  phoneTooLong: "Numéro trop long.",
  messageTooLong: (max) => `${max} caractères maximum.`,
  consent: "Nécessaire pour que l'on puisse vous recontacter.",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

function inOptions(value: string, options: BriefOption[]): boolean {
  return options.some((o) => o.value === value);
}

export function labelOf(value: string, options: BriefOption[]): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

/** Valide un payload inconnu (JSON reçu ou état du formulaire). */
export function validateBrief(
  raw: unknown,
  m: BriefMessages = BRIEF_MESSAGES_FR
): BriefValidation {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;

  const data: BriefInput = {
    projectType: str(r.projectType),
    needs: Array.isArray(r.needs)
      ? Array.from(new Set(r.needs.filter((n): n is string => typeof n === "string")))
      : [],
    deadline: str(r.deadline),
    budget: str(r.budget),
    message: str(r.message),
    about: str(r.about),
    name: str(r.name),
    company: str(r.company),
    email: str(r.email).toLowerCase(),
    phone: str(r.phone),
    consent: r.consent === true,
    website: str(r.website),
  };
  const lang = str(r.lang);
  if (lang && isLocale(lang) && lang !== "fr") data.lang = lang;

  const errors: BriefErrors = {};

  if (!inOptions(data.projectType, PROJECT_TYPES))
    errors.projectType = m.projectType;
  if (data.needs.length === 0 || !data.needs.every((n) => inOptions(n, NEEDS)))
    errors.needs = m.needs;
  if (!inOptions(data.deadline, DEADLINES))
    errors.deadline = m.deadline;
  if (!inOptions(data.budget, BUDGETS))
    errors.budget = m.budget;

  if (!data.name) errors.name = m.nameMissing;
  else if (data.name.length > LIMITS.name) errors.name = m.nameTooLong;

  if (!data.email) errors.email = m.emailMissing;
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email))
    errors.email = m.emailInvalid;

  if (data.company.length > LIMITS.company)
    errors.company = m.companyTooLong;
  if (data.phone.length > LIMITS.phone) errors.phone = m.phoneTooLong;
  if (data.message.length > LIMITS.message)
    errors.message = m.messageTooLong(LIMITS.message);
  if (data.about.length > LIMITS.about)
    errors.about = m.messageTooLong(LIMITS.about);

  if (!data.consent)
    errors.consent = m.consent;

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data, isSpam: data.website.length > 0 };
}

/** Résumé texte lisible (e-mail / webhook / logs). */
export function formatBriefText(b: BriefInput): string {
  return [
    `Nouveau brief Jenial`,
    ``,
    `Format         : ${labelOf(b.projectType, PROJECT_TYPES)}`,
    `Besoins        : ${b.needs.map((n) => labelOf(n, NEEDS)).join(", ")}`,
    `Délai          : ${labelOf(b.deadline, DEADLINES)}`,
    `Budget         : ${labelOf(b.budget, BUDGETS)}`,
    ``,
    `Nom            : ${b.name}`,
    `Entreprise     : ${b.company || "—"}`,
    `E-mail         : ${b.email}`,
    `Téléphone      : ${b.phone || "—"}`,
    ...(b.lang ? [`Langue du site : ${LOCALE_INFO[b.lang].label}`] : []),
    ``,
    `Message :`,
    b.message || "—",
    ``,
    `À propos :`,
    b.about || "—",
  ].join("\n");
}
