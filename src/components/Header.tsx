"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { asLocaleParam, getDictionary, localePath, type Dictionary } from "@/i18n/client";
import { LanguageMenu, LanguagePills } from "./LanguageSwitcher";

// Libellés dans src/i18n/dictionaries/* (clé nav.*), chemins en français :
// localePath() ajoute le préfixe de langue (/en, /es, /ar).
const NAV_ITEMS: { key: keyof Dictionary["nav"]; href: string }[] = [
  { key: "studio", href: "/#pionniers" },
  { key: "parcours", href: "/#capacities" },
  { key: "process", href: "/#process" },
  { key: "etudes", href: "/parcours/prepa-prod#realisations" },
  { key: "logiciels", href: "/#logiciels" },
  { key: "manifeste", href: "/manifeste" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const locale = asLocaleParam(useParams<{ lang?: string }>()?.lang);
  const t = getDictionary(locale);
  const nav = NAV_ITEMS.map((item) => ({
    label: t.nav[item.key],
    href: localePath(locale, item.href),
  }));

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{
        background: "rgba(248,251,252,0.85)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div className="container-x">
        <nav
          aria-label={t.a11y.mainNav}
          className="flex items-center justify-between h-[72px]"
        >
          <Link
            href={localePath(locale, "/")}
            aria-label={t.a11y.home}
            className="display"
            style={{ fontSize: 24, letterSpacing: "0.04em" }}
          >
            <img src="/brand/jenial-logo-fond-clair.svg" alt="Jenial" width={145} height={34} style={{ display: "block", height: 34, width: "auto" }} />
          </Link>

          <div
            className="hidden md:flex"
            style={{
              gap: 24,
              fontSize: 14,
              fontWeight: 500,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{
                  color: "var(--muted)",
                  transition: "color .2s",
                  padding: "14px 4px",
                  minHeight: 44,
                  display: "inline-flex",
                  alignItems: "center",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--fg)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--muted)")
                }
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex" style={{ alignItems: "center", gap: 12 }}>
            <LanguageMenu />
            <Link
              href={localePath(locale, "/brief")}
              className="cta-btn"
              aria-label={t.nav.briefAria}
            >
              {t.nav.brief}
            </Link>
          </div>

          <div className="flex md:hidden items-center" style={{ marginInlineStart: "auto" }}>
            <LanguageMenu />
          </div>

          <button
            type="button"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="md:hidden"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 12,
              minWidth: 44,
              minHeight: 44,
              color: "var(--fg)",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </nav>

        {open && (
          <div
            id="mobile-menu"
            className="md:hidden"
            style={{
              padding: "16px 0 24px",
              borderTop: "1px solid var(--line)",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  color: "var(--fg)",
                  fontSize: 16,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  fontWeight: 500,
                  padding: "14px 0",
                  minHeight: 44,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={localePath(locale, "/brief")}
              className="cta-btn"
              aria-label={t.nav.briefAria}
              onClick={() => setOpen(false)}
              style={{ alignSelf: "flex-start", marginTop: 12 }}
            >
              {t.nav.brief}
            </Link>
            <LanguagePills onSelect={() => setOpen(false)} />
          </div>
        )}
      </div>
    </header>
  );
}
