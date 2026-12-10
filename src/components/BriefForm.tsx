"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  BUDGETS,
  DEADLINES,
  LIMITS,
  PROJECT_TYPES,
  NEEDS,
  validateBrief,
  type BriefErrors,
  type BriefField,
  type BriefOption,
} from "@/lib/brief";

interface BriefFormProps {
  contactEmail: string;
  /** URL de prise de RDV (Calendly, Cal.com…). Absente → repli mailto. */
  bookingUrl?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

const EMPTY = {
  projectType: "",
  needs: [] as string[],
  deadline: "",
  budget: "",
  message: "",
  name: "",
  company: "",
  email: "",
  phone: "",
  consent: false,
  website: "",
};

type FormState = typeof EMPTY;

function ChoiceGroup({
  name,
  legend,
  hint,
  options,
  value,
  multiple = false,
  error,
  onChange,
}: {
  name: BriefField;
  legend: string;
  hint?: string;
  options: BriefOption[];
  /** Choix unique (string) ou multiple (string[]). */
  value: string | string[];
  multiple?: boolean;
  error?: string;
  onChange: (v: string) => void;
}) {
  const isOn = (v: string) =>
    Array.isArray(value) ? value.includes(v) : value === v;
  return (
    <fieldset
      className="brief-fieldset"
      aria-describedby={error ? `${name}-error` : undefined}
    >
      <legend className="brief-legend">
        {legend}
        {hint && <span className="brief-hint">{hint}</span>}
      </legend>
      <div className="brief-chips">
        {options.map((o) => (
          <label
            key={o.value}
            className={`brief-chip${isOn(o.value) ? " is-selected" : ""}`}
          >
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={o.value}
              checked={isOn(o.value)}
              onChange={() => onChange(o.value)}
            />
            {o.label}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="brief-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default function BriefForm({ contactEmail, bookingUrl }: BriefFormProps) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Après envoi : ramener la confirmation dans le viewport et y placer le focus
  useEffect(() => {
    if (status !== "sent" || !successRef.current) return;
    successRef.current.scrollIntoView?.({ behavior: "smooth", block: "center" });
    successRef.current.focus({ preventScroll: true });
  }, [status]);

  const set = <K extends keyof FormState>(key: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: v }));
    if (errors[key as BriefField])
      setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError("");
    const check = validateBrief(form);
    if (!check.ok) {
      setErrors(check.errors);
      // Focus sur le premier champ en erreur
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>(
          ".brief-error"
        );
        first?.closest("fieldset, .brief-field")
          ?.querySelector<HTMLElement>("input, textarea")
          ?.focus();
      });
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: BriefErrors;
      };
      if (res.ok && json.ok) {
        setStatus("sent");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setServerError(
        json.error ||
          "Une erreur est survenue. Réessayez, ou écrivez-nous par e-mail."
      );
      setStatus("error");
    } catch {
      setServerError(
        "Connexion impossible. Réessayez, ou écrivez-nous par e-mail."
      );
      setStatus("error");
    }
  }

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    "Brief Jenial"
  )}`;

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="brief-success"
        role="status"
        aria-live="polite"
      >
        <span className="mono" style={{ color: "var(--lagon-text)" }}>
          ↳ BRIEF REÇU
        </span>
        <h2 className="display" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
          MERCI, {form.name.split(" ")[0].toUpperCase()}.
        </h2>
        <p>
          On lit votre brief et on revient vers vous sous 48 h ouvrées avec une
          première proposition.
        </p>
        <p>
          <strong>Vous voulez aller plus vite ?</strong> Réservez directement
          30 minutes avec l&apos;équipe.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
          {bookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-lg"
            >
              Réserver un créneau
            </a>
          ) : (
            <a href={mailtoHref} className="cta-btn cta-btn-lg">
              Proposer un créneau
            </a>
          )}
          <Link href="/" className="brief-link">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="brief-form"
      aria-label="Formulaire de brief projet"
    >
      <ChoiceGroup
        name="projectType"
        legend="1. Quel est votre projet ?"
        options={PROJECT_TYPES}
        value={form.projectType}
        error={errors.projectType}
        onChange={(v) => set("projectType", v)}
      />
      <ChoiceGroup
        name="needs"
        legend="2. De quoi avez-vous besoin ?"
        hint="Plusieurs choix possibles."
        options={NEEDS}
        value={form.needs}
        multiple
        error={errors.needs}
        onChange={(v) =>
          set(
            "needs",
            form.needs.includes(v)
              ? form.needs.filter((n) => n !== v)
              : [...form.needs, v]
          )
        }
      />
      <ChoiceGroup
        name="deadline"
        legend="3. Pour quand ?"
        options={DEADLINES}
        value={form.deadline}
        error={errors.deadline}
        onChange={(v) => set("deadline", v)}
      />
      <ChoiceGroup
        name="budget"
        legend="4. Quel budget envisagez-vous ?"
        hint="Une fourchette suffit. Elle nous aide à vous proposer la bonne approche."
        options={BUDGETS}
        value={form.budget}
        error={errors.budget}
        onChange={(v) => set("budget", v)}
      />

      <div className="brief-field">
        <label htmlFor="brief-message" className="brief-legend">
          5. En deux phrases, votre idée
          <span className="brief-hint">Facultatif. Un lien de référence est bienvenu.</span>
        </label>
        <textarea
          id="brief-message"
          rows={4}
          maxLength={LIMITS.message}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder="Ex. : série 6 × 52 min pour une plateforme, 15 plans d’effets à prévisualiser avant le tournage de mars."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="brief-error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <fieldset className="brief-fieldset">
        <legend className="brief-legend">6. Comment vous joindre ?</legend>
        <div className="brief-contact-grid">
          {(
            [
              ["name", "Nom et prénom", "text", "name", true],
              ["email", "E-mail professionnel", "email", "email", true],
              ["company", "Entreprise", "text", "organization", false],
              ["phone", "Téléphone", "tel", "tel", false],
            ] as const
          ).map(([key, label, type, autoComplete, required]) => (
            <div key={key} className="brief-field">
              <label htmlFor={`brief-${key}`} className="brief-label">
                {label}
                {!required && <span className="brief-optional"> (facultatif)</span>}
              </label>
              <input
                id={`brief-${key}`}
                type={type}
                autoComplete={autoComplete}
                required={required}
                maxLength={LIMITS[key]}
                value={form[key]}
                onChange={(e) => set(key, e.target.value)}
                aria-invalid={!!errors[key]}
                aria-describedby={errors[key] ? `${key}-error` : undefined}
              />
              {errors[key] && (
                <p id={`${key}-error`} className="brief-error" role="alert">
                  {errors[key]}
                </p>
              )}
            </div>
          ))}
        </div>
      </fieldset>

      {/* Honeypot anti-spam : invisible pour les humains */}
      <div className="brief-hp" aria-hidden="true">
        <label htmlFor="brief-website">Site web</label>
        <input
          id="brief-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      <div className="brief-field">
        <label className="brief-consent">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>
            J&apos;accepte que Jenial utilise ces informations pour me
            recontacter au sujet de mon projet.{" "}
            <Link href="/confidentialite" className="brief-link">
              Confidentialité
            </Link>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="brief-error" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {serverError && (
        <p className="brief-server-error" role="alert">
          {serverError}{" "}
          <a href={mailtoHref} className="brief-link">
            {contactEmail}
          </a>
        </p>
      )}

      <div className="brief-submit">
        <button
          type="submit"
          className="cta-btn cta-btn-lg"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
        >
          {status === "sending" ? "Envoi…" : "Envoyer mon brief"}
        </button>
        <span style={{ color: "var(--muted)", fontSize: 14 }}>
          Réponse sous 48 h ouvrées. Sans engagement.
        </span>
      </div>
    </form>
  );
}
