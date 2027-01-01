"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type RegionOption = {
  id: string;
  label: string;
  flag: string;
  currency: string;
  locale: string;
};

export const REGIONS: RegionOption[] = [
  { id: "ae", label: "United Arab Emirates", flag: "AE", currency: "AED", locale: "en-AE" },
  { id: "mv", label: "Maldives", flag: "MV", currency: "MVR", locale: "en-MV" },
  { id: "th", label: "Thailand", flag: "TH", currency: "THB", locale: "en-TH" },
  { id: "mu", label: "Mauritius", flag: "MU", currency: "MUR", locale: "en-MU" },
  { id: "id", label: "Indonesia", flag: "ID", currency: "IDR", locale: "en-ID" },
  { id: "us", label: "International", flag: "US", currency: "USD", locale: "en-US" },
  { id: "in", label: "India", flag: "IN", currency: "INR", locale: "en-IN" },
];

const STORAGE_KEY = "rw-region";

type CurrencyContextValue = {
  region: RegionOption;
  regions: RegionOption[];
  setRegion: (id: string) => void;
  /** Formats an amount in the selected currency. `baseIn` is the currency the amount is quoted in. */
  format: (amount: number, baseIn?: string) => string;
  /** Amount converted from its base currency into the selected currency. */
  convert: (amount: number, baseIn?: string) => number;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

const TIMEZONE_REGION: Record<string, string> = {
  "Asia/Dubai": "ae",
  "Indian/Maldives": "mv",
  "Asia/Bangkok": "th",
  "Asia/Phuket": "th",
  "Indian/Mauritius": "mu",
  "Asia/Jakarta": "id",
  "Asia/Bali": "id",
  "Asia/Kolkata": "in",
};

// Approximate display rates relative to USD — quotes are indicative, verified by the desk.
const USD_RATES: Record<string, number> = {
  AED: 3.6725,
  MVR: 15.42,
  THB: 34.5,
  MUR: 46.3,
  IDR: 15950,
  USD: 1,
  INR: 84.2,
};

function detectRegionId(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_REGION[tz]) return TIMEZONE_REGION[tz];
    const locale = typeof navigator !== "undefined" ? navigator.language : "en-US";
    const country = locale.split("-")[1]?.toUpperCase();
    const match = REGIONS.find((r) => r.flag === country);
    if (match) return match.id;
  } catch {
    // fall through to default
  }
  return "us";
}

function loadSavedRegion(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [regionId, setRegionId] = useState<string>("us");
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    const saved = loadSavedRegion();
    setRegionId(saved && REGIONS.some((r) => r.id === saved) ? saved : detectRegionId());
    setDetected(true);
  }, []);

  const region = REGIONS.find((r) => r.id === regionId) ?? REGIONS[5];

  const setRegion = useCallback((id: string) => {
    setRegionId(id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore
    }
  }, []);

  const convert = useCallback(
    (amount: number, baseIn = "USD") => {
      const rateFrom = USD_RATES[baseIn] ?? 1;
      const rateTo = USD_RATES[region.currency] ?? 1;
      const inUsd = amount / rateFrom;
      return inUsd * rateTo;
    },
    [region.currency]
  );

  const format = useCallback(
    (amount: number, baseIn = "USD") => {
      const value = convert(amount, baseIn);
      try {
        return new Intl.NumberFormat(region.locale, {
          style: "currency",
          currency: region.currency,
          maximumFractionDigits: region.currency === "IDR" || region.currency === "MVR" ? 0 : 0,
        }).format(value);
      } catch {
        return `${region.currency} ${Math.round(value).toLocaleString()}`;
      }
    },
    [convert, region]
  );

  const value = useMemo(
    () => ({ region, regions: REGIONS, setRegion, format, convert }),
    [region, setRegion, format, convert]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within CurrencyProvider");
  }
  return ctx;
}
