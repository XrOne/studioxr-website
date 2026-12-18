"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLocale } from "@/i18n/useLocale";
import { localePath } from "@/i18n/config";
import { BRIEF_FORM_COPY, BRIEF_MESSAGES, briefOptions } from "@/i18n/content/brief";
import {
  LIMITS,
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
  about: "",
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
  const locale = useLocale();
  const t = BRIEF_FORM_COPY[locale];
  const opts = briefOptions(locale);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // « Parler de votre workflow » (accueil) arrive avec ?sujet=workflow :
  // on coche Workflow dès la question 1 et dans les besoins, la question 2
  // reste modifiable.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("sujet") !== "workflow") return;
    setForm((f) => ({
      ...f,
      projectType: f.projectType || "workflow",
      needs: f.needs.includes("workflow-ia") ? f.needs : [...f.needs, "workflow-ia"],
    }));
  }, []);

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
    const check = validateBrief(form, BRIEF_MESSAGES[locale]);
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
        body: JSON.stringify({ ...form, lang: locale }),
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
      // Les messages du serveur sont en français : ailleurs, on les remplace.
      if (json.errors && locale === "fr") setErrors(json.errors);
      setServerError(
        res.status === 429
          ? t.errorRateLimit
          : res.status === 502
            ? t.errorDelivery
            : (locale === "fr" && json.error) || t.errorGeneric
      );
      setStatus("error");
    } catch {
      setServerError(t.errorNetwork);
      setStatus("error");
    }
  }

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    t.mailSubject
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
          {t.sentEyebrow}
        </span>
        <h2 className="display" style={{ fontSize: "clamp(40px, 6vw, 72px)" }}>
          {t.thanks(form.name.split(" ")[0].toUpperCase())}
        </h2>
        <p>{t.sentBody}</p>
        <p>
          <strong>{t.sentFaster}</strong> {t.sentFasterBody}
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
          {bookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-lg"
            >
              {t.bookSlot}
            </a>
          ) : (
            <a href={mailtoHref} className="cta-btn cta-btn-lg">
              {t.proposeSlot}
            </a>
          )}
          <Link href={localePath(locale, "/")} className="brief-link">
            {t.backHome}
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
      aria-label={t.formAria}
    >
      <ChoiceGroup
        name="projectType"
        legend={t.q1}
        options={opts.projectTypes}
        value={form.projectType}
        error={errors.projectType}
        onChange={(v) => set("projectType", v)}
      />
      <ChoiceGroup
        name="needs"
        legend={t.q2}
        hint={t.q2Hint}
        options={opts.needs}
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
        legend={t.q3}
        options={opts.deadlines}
        value={form.deadline}
        error={errors.deadline}
        onChange={(v) => set("deadline", v)}
      />
      <ChoiceGroup
        name="budget"
        legend={t.q4}
        hint={t.q4Hint}
        options={opts.budgets}
        value={form.budget}
        error={errors.budget}
        onChange={(v) => set("budget", v)}
      />

      <div className="brief-field">
        <label htmlFor="brief-message" className="brief-legend">
          {t.q5}
          <span className="brief-hint">{t.q5Hint}</span>
        </label>
        <textarea
          id="brief-message"
          rows={4}
          maxLength={LIMITS.message}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          placeholder={t.q5Placeholder}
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
        <legend className="brief-legend">{t.q6}</legend>
        <div className="brief-contact-grid">
          {(
            [
              ["name", t.name, "text", "name", true],
              ["email", t.email, "email", "email", true],
              ["company", t.company, "text", "organization", false],
              ["phone", t.phone, "tel", "tel", false],
            ] as const
          ).map(([key, label, type, autoComplete, required]) => (
            <div key={key} className="brief-field">
              <label htmlFor={`brief-${key}`} className="brief-label">
                {label}
                {!required && <span className="brief-optional">{t.optional}</span>}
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
        <div className="brief-field">
          <label htmlFor="brief-about" className="brief-label">
            {t.about}
            <span className="brief-optional">{t.optional}</span>
          </label>
          <span className="brief-hint">{t.aboutHint}</span>
          <textarea
            id="brief-about"
            rows={3}
            maxLength={LIMITS.about}
            value={form.about}
            onChange={(e) => set("about", e.target.value)}
            aria-invalid={!!errors.about}
            aria-describedby={errors.about ? "about-error" : undefined}
          />
          {errors.about && (
            <p id="about-error" className="brief-error" role="alert">
              {errors.about}
            </p>
          )}
        </div>
      </fieldset>

      {/* Honeypot anti-spam : invisible pour les humains */}
      <div className="brief-hp" aria-hidden="true">
        <label htmlFor="brief-website">{t.honeypot}</label>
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
            {t.consent}{" "}
            <Link href={localePath(locale, "/confidentialite")} className="brief-link">
              {t.privacy}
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
          {status === "sending" ? t.sending : t.submit}
        </button>
        <span style={{ color: "var(--muted)", fontSize: 14 }}>
          {t.responseTime}
        </span>
      </div>
    </form>
  );
}
