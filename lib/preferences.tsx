"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { defaultHomeSections, type HomeSectionConfig } from "./content";
import {
  COUNTRIES,
  LANGUAGES,
  detectCountryFromBrowser,
  formatMoney,
  isCountryCode,
  isCurrencyCode,
  isLangCode,
  translate,
  type CountryCode,
  type CopyKey,
  type CurrencyCode,
  type LangCode,
} from "./locale";

export type DemoTrip = {
  id: string;
  service: string;
  title: string;
  place: string;
  image: string;
  checkIn?: string;
  checkOut?: string;
  guests: string;
  totalAmount: number;
  baseAmount: number;
  taxAmount: number;
  discountAmount: number;
  status: "Confirmed (Demo)" | "Quote Requested" | "Cancelled";
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  createdAt: string;
};

export type RecentItem = {
  slug: string;
  href: string;
  title: string;
  place: string;
  image: string;
  kind: string;
  price?: number;
};

export type ToastItem = {
  id: string;
  message: string;
  tone?: "default" | "success" | "error";
};

type DemoUser = { name: string; email: string } | null;

type PreferencesContextValue = {
  wishlist: string[];
  toggleWishlist: (href: string, title?: string) => void;
  isWishlisted: (href: string) => boolean;
  recent: RecentItem[];
  trackRecent: (item: RecentItem) => void;
  recentSearches: string[];
  addRecentSearch: (q: string) => void;
  trips: DemoTrip[];
  addTrip: (trip: Omit<DemoTrip, "id" | "createdAt">) => DemoTrip;
  user: DemoUser;
  loginDemo: (name: string, email: string) => void;
  logoutDemo: () => void;
  homeSections: HomeSectionConfig[];
  setHomeSections: (next: HomeSectionConfig[]) => void;
  toast: (message: string, tone?: ToastItem["tone"]) => void;
  /** Market + display settings, auto-detected from the visitor's location. */
  country: CountryCode;
  currency: CurrencyCode;
  language: LangCode;
  localeAuto: boolean;
  setCountry: (next: CountryCode) => void;
  setCurrency: (next: CurrencyCode) => void;
  setLanguage: (next: LangCode) => void;
  formatPrice: (amountInr: number) => string;
  t: (key: CopyKey) => string;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function mergeHomeSections(saved: unknown): HomeSectionConfig[] {
  const defaults = defaultHomeSections;
  if (!Array.isArray(saved) || saved.length === 0) return defaults;
  return defaults.map((item) => {
    const match = (saved as { id?: string; enabled?: boolean }[]).find((s) => s?.id === item.id);
    return match && typeof match.enabled === "boolean" ? { ...item, enabled: match.enabled } : item;
  });
}

function safeLoad<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

type SavedLocale = { country?: string; currency?: string; language?: string };

export function PreferencesProvider({
  children,
  initialCountry,
}: {
  children: React.ReactNode;
  initialCountry?: string;
}) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [country, setCountryState] = useState<CountryCode>("IN");
  const [currency, setCurrencyState] = useState<CurrencyCode>("INR");
  const [language, setLanguageState] = useState<LangCode>("en");
  const [localeAuto, setLocaleAuto] = useState(true);
  const [recent, setRecent] = useState<RecentItem[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [trips, setTrips] = useState<DemoTrip[]>([]);
  const [user, setUser] = useState<DemoUser>(null);
  const [homeSections, setHomeSectionsState] = useState<HomeSectionConfig[]>(defaultHomeSections);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setWishlist(safeLoad("rw-wishlist", []));
      setRecent(safeLoad("rw-recent", []));
      setRecentSearches(safeLoad("rw-recent-searches", []));
      setTrips(safeLoad("rw-demo-trips", []));
      setUser(safeLoad("rw-demo-user", null));
      setHomeSectionsState(mergeHomeSections(safeLoad<string[]>("rw-home-sections", [])));
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Location-aware defaults: saved choice first, then edge geo, then browser timezone.
  useEffect(() => {
    const saved = safeLoad<SavedLocale | null>("rw-locale", null);
    const edgeCountry = isCountryCode(initialCountry) ? initialCountry : null;
    const detected = edgeCountry ?? detectCountryFromBrowser();
    const home = COUNTRIES[detected];

    if (isCountryCode(saved?.country)) {
      setCountryState(saved.country);
      setLocaleAuto(false);
    } else {
      setCountryState(detected);
      setLocaleAuto(true);
    }
    setCurrencyState(
      isCurrencyCode(saved?.currency) ? saved.currency : (saved?.country && isCountryCode(saved.country) ? COUNTRIES[saved.country].currency : home.currency)
    );
    setLanguageState(
      isLangCode(saved?.language) ? saved.language : (saved?.country && isCountryCode(saved.country) ? COUNTRIES[saved.country].lang : home.lang)
    );
  }, [initialCountry]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = LANGUAGES[language].dir;
  }, [language]);

  // Ask the edge which country the request came from; only refine when the
  // visitor has not saved an explicit choice.
  useEffect(() => {
    const saved = safeLoad<SavedLocale | null>("rw-locale", null);
    if (isCountryCode(saved?.country)) return;
    let cancelled = false;
    fetch("/api/geo")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { country?: string | null } | null) => {
        if (cancelled || !isCountryCode(data?.country)) return;
        const meta = COUNTRIES[data.country];
        setCountryState(data.country);
        setCurrencyState(meta.currency);
        setLanguageState(meta.lang);
        setLocaleAuto(true);
      })
      .catch(() => {
        // keep the browser-derived guess
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persistLocale = useCallback((next: SavedLocale) => {
    try {
      window.localStorage.setItem("rw-locale", JSON.stringify(next));
    } catch {
      // ignore storage failures
    }
  }, []);

  const setCountry = useCallback(
    (next: CountryCode) => {
      const meta = COUNTRIES[next];
      setCountryState(next);
      setCurrencyState(meta.currency);
      setLanguageState(meta.lang);
      setLocaleAuto(false);
      persistLocale({ country: next, currency: meta.currency, language: meta.lang });
    },
    [persistLocale]
  );

  const setCurrency = useCallback(
    (next: CurrencyCode) => {
      setCurrencyState(next);
      setLocaleAuto(false);
      persistLocale({ country, currency: next, language });
    },
    [country, language, persistLocale]
  );

  const setLanguage = useCallback(
    (next: LangCode) => {
      setLanguageState(next);
      persistLocale({ country, currency, language: next });
    },
    [country, currency, persistLocale]
  );

  const formatPrice = useCallback((amountInr: number) => formatMoney(amountInr, currency), [currency]);
  const t = useCallback((key: CopyKey) => translate(language, key), [language]);

  const localeValue = useMemo(
    () => ({ country, currency, language, localeAuto, setCountry, setCurrency, setLanguage, formatPrice, t }),
    [country, currency, language, localeAuto, setCountry, setCurrency, setLanguage, formatPrice, t]
  );

  const toast = useCallback((message: string, tone: ToastItem["tone"] = "default") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const toggleWishlist = useCallback(
    (href: string, title?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(href);
        const next = exists ? prev.filter((item) => item !== href) : [href, ...prev];
        if (hydrated) window.localStorage.setItem("rw-wishlist", JSON.stringify(next));
        toast(
          exists
            ? `Removed ${title || "item"} from wishlist`
            : `Saved ${title || "item"} to wishlist`,
          exists ? "default" : "success"
        );
        return next;
      });
    },
    [hydrated, toast]
  );

  const isWishlisted = useCallback((href: string) => wishlist.includes(href), [wishlist]);

  const trackRecent = useCallback(
    (item: RecentItem) => {
      setRecent((prev) => {
        const next = [item, ...prev.filter((r) => r.href !== item.href)].slice(0, 6);
        try {
          window.localStorage.setItem("rw-recent", JSON.stringify(next));
        } catch {
          // ignore quota error
        }
        return next;
      });
    },
    []
  );

  const addRecentSearch = useCallback((q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const next = [trimmed, ...prev.filter((s) => s.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5);
      try {
        window.localStorage.setItem("rw-recent-searches", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const addTrip = useCallback(
    (trip: Omit<DemoTrip, "id" | "createdAt">) => {
      const id = `RWH-${Math.floor(2000 + Math.random() * 7999)}`;
      const full: DemoTrip = {
        ...trip,
        id,
        createdAt: new Date().toISOString(),
      };
      setTrips((prev) => {
        const next = [full, ...prev];
        try {
          window.localStorage.setItem("rw-demo-trips", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      return full;
    },
    []
  );

  const loginDemo = useCallback(
    (name: string, email: string) => {
      const next = { name: name.trim() || "Traveller", email: email.trim() };
      setUser(next);
      try {
        window.localStorage.setItem("rw-demo-user", JSON.stringify(next));
      } catch {
        // ignore
      }
      toast(`Welcome, ${next.name} (demo session)`, "success");
    },
    [toast]
  );

  const logoutDemo = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem("rw-demo-user");
    } catch {
      // ignore
    }
    toast("Signed out of demo account");
  }, [toast]);

  const setHomeSections = useCallback((next: HomeSectionConfig[]) => {
    setHomeSectionsState(next);
    try {
      window.localStorage.setItem("rw-home-sections", JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        recent,
        trackRecent,
        recentSearches,
        addRecentSearch,
        trips,
        addTrip,
        user,
        loginDemo,
        logoutDemo,
        homeSections,
        setHomeSections,
        toast,
        ...localeValue,
      }}
    >
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-4 bottom-24 z-[180] flex flex-col items-center gap-2 md:inset-x-auto md:right-6 md:bottom-6 md:items-end"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            role="status"
            className={`rw-fade-enter pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-[var(--shadow-raised)] ${
              item.tone === "success"
                ? "border-success/25 bg-surface text-success"
                : item.tone === "error"
                  ? "border-danger/25 bg-surface text-danger"
                  : "border-border bg-primary-dark text-white"
            }`}
          >
            {item.message}
          </div>
        ))}
      </div>
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
