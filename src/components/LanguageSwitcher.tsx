"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import {
  LOCALES,
  LOCALE_INFO,
  getDictionary,
  isPublished,
  localePath,
  splitLocale,
  asLocaleParam,
  type Locale,
} from "@/i18n/client";

/**
 * En production, seules les langues publiées sont proposées ; sur les
 * aperçus Vercel et en local, toutes (pour relire les traductions).
 */
function visibleLocales(): Locale[] {
  const isProd = process.env.NEXT_PUBLIC_VERCEL_ENV === "production";
  return LOCALES.filter((l) => !isProd || isPublished(l));
}

/** Même page dans une autre langue, ancre conservée. */
function useTargetHref() {
  const pathname = usePathname() || "/";
  const { path } = splitLocale(pathname);
  return (target: Locale) => localePath(target, path);
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function go(href: string) {
  // L'ancre (#process…) n'est pas dans usePathname : on la garde à la main.
  window.location.assign(href + (window.location.hash || ""));
}

/** Menu déroulant compact pour l'en-tête desktop : « 🌐 FR ▾ ». */
export function LanguageMenu() {
  const locale = asLocaleParam(useParams<{ lang?: string }>()?.lang);
  const t = getDictionary(locale).language;
  const hrefFor = useTargetHref();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const locales = visibleLocales();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (locales.length < 2) return null;

  return (
    <div className="lang-menu" ref={ref}>
      <button
        type="button"
        className="lang-menu__button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t.choose} (${LOCALE_INFO[locale].label})`}
        onClick={() => setOpen((v) => !v)}
      >
        <GlobeIcon />
        <span>{LOCALE_INFO[locale].short}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      {open && (
        <ul className="lang-menu__list" aria-label={t.label}>
          {locales.map((l) => {
            const current = l === locale;
            return (
              <li key={l}>
                <a
                  href={hrefFor(l)}
                  hrefLang={LOCALE_INFO[l].hreflang}
                  lang={LOCALE_INFO[l].hreflang}
                  dir={LOCALE_INFO[l].dir}
                  aria-current={current ? "true" : undefined}
                  className="lang-menu__item"
                  onClick={(e) => {
                    e.preventDefault();
                    if (!current) go(hrefFor(l));
                    setOpen(false);
                  }}
                >
                  <span>{LOCALE_INFO[l].label}</span>
                  <span className="lang-menu__code">{LOCALE_INFO[l].short}</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Rangée de pastilles pour le menu mobile : FR · EN · ES · العربية. */
export function LanguagePills({ onSelect }: { onSelect?: () => void }) {
  const locale = asLocaleParam(useParams<{ lang?: string }>()?.lang);
  const t = getDictionary(locale).language;
  const hrefFor = useTargetHref();
  const locales = visibleLocales();
  if (locales.length < 2) return null;

  return (
    <nav className="lang-pills" aria-label={t.choose}>
      <span className="lang-pills__label">
        <GlobeIcon /> {t.label}
      </span>
      <div className="lang-pills__row">
        {locales.map((l) => {
          const current = l === locale;
          return (
            <a
              key={l}
              href={hrefFor(l)}
              hrefLang={LOCALE_INFO[l].hreflang}
              lang={LOCALE_INFO[l].hreflang}
              aria-current={current ? "true" : undefined}
              className="lang-pill"
              onClick={(e) => {
                e.preventDefault();
                onSelect?.();
                if (!current) go(hrefFor(l));
              }}
            >
              {l === "ar" ? LOCALE_INFO[l].label : LOCALE_INFO[l].short}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
