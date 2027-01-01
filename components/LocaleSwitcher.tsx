"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Globe } from "lucide-react";
import {
  COUNTRIES,
  COUNTRY_ORDER,
  CURRENCIES,
  CURRENCY_ORDER,
  LANGUAGES,
  LANGUAGE_ORDER,
} from "@/lib/locale";
import { usePreferences } from "@/lib/preferences";

type SwitcherProps = {
  /** "popover" for the navbar, "inline" for the mobile drawer. */
  variant?: "popover" | "inline";
  tone?: "light" | "dark";
  className?: string;
};

export default function LocaleSwitcher({ variant = "popover", tone = "light", className = "" }: SwitcherProps) {
  const { country, currency, language, localeAuto, setCountry, setCurrency, setLanguage, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || variant !== "popover") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, variant]);

  const panel = (
    <div className="grid grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">Region</p>
        {localeAuto && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] text-gold-text uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-ruby" />
            {t("locale.auto")}
          </span>
        )}
      </div>

      <div role="radiogroup" aria-label="Region" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {COUNTRY_ORDER.map((code) => {
          const meta = COUNTRIES[code];
          const active = code === country;
          return (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setCountry(code);
                if (variant === "popover") setOpen(false);
              }}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-[12.5px] font-medium transition duration-300 active:scale-[0.97] ${
                active
                  ? "border-primary bg-primary text-canvas shadow-[var(--shadow-glow)]"
                  : "border-border bg-canvas text-text hover:-translate-y-0.5 hover:border-gold hover:bg-rose"
              }`}
            >
              <span className="truncate">{meta.name}</span>
              <span className={`text-[10px] font-bold tracking-[0.14em] ${active ? "text-gold-light" : "text-gold-text"}`}>
                {meta.code}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">{t("locale.currency")}</p>
          <div role="radiogroup" aria-label="Currency" className="grid grid-cols-1 gap-1">
            {CURRENCY_ORDER.map((code) => {
              const meta = CURRENCIES[code];
              const active = code === currency;
              return (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setCurrency(code)}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[13px] transition duration-200 ${
                    active ? "bg-rose font-semibold text-primary" : "text-text hover:bg-sand"
                  }`}
                >
                  <span className="truncate">
                    <span className="mr-2 font-semibold text-gold-text">{meta.symbol}</span>
                    {meta.label}
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.2} />}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase">{t("locale.language")}</p>
          <div role="radiogroup" aria-label="Language" className="grid grid-cols-1 gap-1">
            {LANGUAGE_ORDER.map((code) => {
              const meta = LANGUAGES[code];
              const active = code === language;
              return (
                <button
                  key={code}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setLanguage(code)}
                  className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-[13px] transition duration-200 ${
                    active ? "bg-rose font-semibold text-primary" : "text-text hover:bg-sand"
                  }`}
                >
                  <span className="truncate">
                    {meta.native}
                    <span className="ml-2 text-[11px] text-text-muted">{meta.label}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.2} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="border-t border-border pt-3 text-[11px] leading-relaxed text-text-muted">
        Prices are shown in {CURRENCIES[currency].label}. Rates are indicative; your final quote is confirmed by the desk.
      </p>
    </div>
  );

  if (variant === "inline") {
    return <div className={className}>{panel}</div>;
  }

  const toneButton =
    tone === "dark"
      ? "border-gold-light/25 bg-white/5 text-canvas hover:border-gold-light/60"
      : "border-border bg-surface/70 text-primary-dark hover:border-gold hover:bg-rose";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label="Region, currency and language"
        className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold tracking-[0.1em] uppercase transition duration-300 active:scale-95 ${toneButton}`}
      >
        <Globe className="h-[15px] w-[15px]" strokeWidth={1.6} />
        <span>{country}</span>
        <span className="text-gold-text">·</span>
        <span>{currency}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Region, currency and language"
          className="rw-pop absolute top-[calc(100%+10px)] right-0 z-[130] w-[min(90vw,520px)] rounded-[24px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)]"
        >
          {panel}
        </div>
      )}
    </div>
  );
}
