"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Building2,
  Calendar,
  CarFront,
  Compass,
  FileCheck2,
  Luggage,
  MapPin,
  Search,
  Ship,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import DateRangePicker from "@/components/ui/DateRangePicker";
import GuestStepper, { type GuestValue } from "@/components/ui/GuestStepper";
import { allCities, hotelsCatalog, type ServiceKey } from "@/lib/catalog";
import { addDaysISO, formatShortDate } from "@/lib/format";
import { usePreferences } from "@/lib/preferences";

const TABS: { key: ServiceKey; label: string; route: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { key: "hotels", label: "Hotels", route: "/hotels", icon: Building2 },
  { key: "packages", label: "Packages", route: "/holiday-packages", icon: Luggage },
  { key: "transfers", label: "Transfers", route: "/transfers", icon: CarFront },
  { key: "tours", label: "Tours", route: "/services/tours-activities", icon: Compass },
  { key: "activities", label: "Activities", route: "/services/tours-activities", icon: Ticket },
  { key: "experiences", label: "Experiences", route: "/services/experiences", icon: Sparkles },
  { key: "cruises", label: "Cruises", route: "/cruises", icon: Ship },
  { key: "visa", label: "Visa", route: "/services/visa", icon: FileCheck2 },
];

export default function SearchPanel({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const { recentSearches, addRecentSearch } = usePreferences();

  const anchorRef = useRef<HTMLDivElement | null>(null);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [tabIndicator, setTabIndicator] = useState({ left: 0, width: 0 });

  const [tab, setTab] = useState<ServiceKey>("hotels");
  const [query, setQuery] = useState("");
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [checkIn, setCheckIn] = useState(() => addDaysISO(new Date(), 14));
  const [checkOut, setCheckOut] = useState(() => addDaysISO(new Date(), 18));
  const [guests, setGuests] = useState<GuestValue>({ rooms: 1, adults: 2, children: 0, childAges: [] });
  const [nationality, setNationality] = useState("Indian");
  const [priceRange, setPriceRange] = useState("any");

  // Extra service fields
  const [extraSelect, setExtraSelect] = useState("");
  const [extraDate, setExtraDate] = useState(() => addDaysISO(new Date(), 21));

  // Sheets / popovers
  const [dateSheetOpen, setDateSheetOpen] = useState(false);
  const [guestSheetOpen, setGuestSheetOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!anchorRef.current) return;
      const rect = anchorRef.current.getBoundingClientRect();
      setStickyVisible(rect.bottom < 72);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const selectedTab = tabListRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
      if (!selectedTab) return;
      setTabIndicator({ left: selectedTab.offsetLeft, width: selectedTab.offsetWidth });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [tab]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    const cityMatches = allCities
      .filter((c) => !q || c.toLowerCase().includes(q))
      .map((c) => ({ label: c, sub: "City destination", value: c }));
    const propMatches = hotelsCatalog
      .filter((h) => !q || `${h.title} ${h.place}`.toLowerCase().includes(q))
      .slice(0, 4)
      .map((h) => ({ label: h.title, sub: h.locality, value: h.place }));
    return [...cityMatches.slice(0, 4), ...propMatches.slice(0, 3)];
  }, [query]);

  const activeTab = TABS.find((t) => t.key === tab) || TABS[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) addRecentSearch(query.trim());
    const params = new URLSearchParams();
    if (query.trim()) params.set("destination", query.trim());
    if (tab === "hotels") {
      if (checkIn) params.set("checkIn", checkIn);
      if (checkOut) params.set("checkOut", checkOut);
      params.set("rooms", String(guests.rooms));
      params.set("adults", String(guests.adults));
      params.set("children", String(guests.children));
      if (guests.childAges.length) params.set("childAges", guests.childAges.join(","));
      if (nationality) params.set("nationality", nationality);
      if (priceRange !== "any") params.set("price", priceRange);
    } else if (extraSelect) {
      params.set(tab === "packages" ? "theme" : "filter", extraSelect);
    }
    const qs = params.toString();
    router.push(qs ? `${activeTab.route}?${qs}` : activeTab.route);
  };

  const guestSummary = `${guests.rooms} ${guests.rooms === 1 ? "Rm" : "Rms"} · ${guests.adults + guests.children} ${guests.adults + guests.children === 1 ? "Guest" : "Guests"}`;

  return (
    <>
      <div
        ref={anchorRef}
        className={`relative z-30 ${
          embedded ? "rw-hero-search-enter -translate-y-[69px] md:translate-y-0" : "-mt-16 md:-mt-20"
        }`}
      >
        <div className="rw-container">
          <div className="rw-hero-search-card rounded-[24px] border border-border bg-surface/95 p-3 shadow-[var(--shadow-raised)] backdrop-blur-xl sm:p-4 md:p-6">
            {/* Service tabs */}
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Choose a travel service"
              className="rw-hero-search-tabs no-scrollbar relative flex gap-1.5 overflow-x-auto border-b border-border pb-3.5"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-11 rounded-full bg-primary shadow-sm transition-[transform,width] duration-300 ease-[var(--ease-luxury)]"
                style={{ width: tabIndicator.width, transform: `translateX(${tabIndicator.left}px)` }}
              />
              {TABS.map((item) => {
                const Icon = item.icon;
                const selected = item.key === tab;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setTab(item.key);
                      setExtraSelect("");
                    }}
                    className={`relative z-10 flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold whitespace-nowrap transition-colors duration-200 md:text-[13px] ${
                      selected
                        ? "text-white"
                        : "text-text-muted hover:bg-sand hover:text-primary"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Search fields */}
            <form onSubmit={handleSearch} className="rw-hero-search-form pt-4">
              {tab === "hotels" ? (
                <div className="rw-hero-search-fields grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-2 lg:grid-cols-[1.45fr_1.1fr_0.95fr_0.75fr_auto] lg:items-end">
                  {/* City / Property autocomplete */}
                  <div className="relative col-span-2 lg:col-span-1">
                    <label htmlFor="hotel-dest-input" className="block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase mb-1.5">
                      City or property
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary" strokeWidth={1.6} />
                      <input
                        id="hotel-dest-input"
                        type="text"
                        value={query}
                        onFocus={() => setSuggestOpen(true)}
                        onBlur={() => window.setTimeout(() => setSuggestOpen(false), 160)}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Dubai, Bali, Kyoto…"
                        autoComplete="off"
                        className="h-[52px] w-full rounded-[12px] border border-border-input bg-canvas pr-3 pl-10 text-base font-medium text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
                      />
                    </div>
                    {suggestOpen && suggestions.length > 0 && (
                      <div
                        role="listbox"
                        className="absolute inset-x-0 top-[calc(100%+6px)] z-50 max-h-64 overflow-y-auto rounded-2xl border border-border bg-surface p-2 shadow-[var(--shadow-raised)]"
                      >
                        {suggestions.map((s) => (
                          <button
                            key={`${s.label}-${s.sub}`}
                            type="button"
                            onMouseDown={() => {
                              setQuery(s.value);
                              setSuggestOpen(false);
                            }}
                            className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-rose/60"
                          >
                            <span className="text-sm font-medium text-text">{s.label}</span>
                            <span className="text-[11px] text-text-muted">{s.sub}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Check-in / Check-out */}
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase">
                      Check-in · Check-out
                    </span>
                    <button
                      type="button"
                      onClick={() => setDateSheetOpen(true)}
                      className="flex h-[52px] w-full items-center gap-2.5 rounded-[12px] border border-border-input bg-canvas px-3.5 text-left text-sm font-medium text-text transition hover:border-primary"
                    >
                      <Calendar className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} />
                      <span className="truncate">
                        {formatShortDate(checkIn) || "Check-in"} — {formatShortDate(checkOut) || "Check-out"}
                      </span>
                    </button>
                  </div>

                  {/* Rooms & Guests */}
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase">
                      Rooms & guests
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuestSheetOpen(true)}
                      className="flex h-[52px] w-full items-center gap-2.5 rounded-[12px] border border-border-input bg-canvas px-3.5 text-left text-sm font-medium text-text transition hover:border-primary"
                    >
                      <Users className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} />
                      <span className="truncate">{guestSummary}</span>
                    </button>
                  </div>

                  {/* Price range */}
                  <div className="col-span-2 hidden sm:block lg:col-span-1">
                    <label htmlFor="hotel-price-range" className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase">
                      Budget / night
                    </label>
                    <select
                      id="hotel-price-range"
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="h-[52px] w-full rounded-[12px] border border-border-input bg-canvas px-3 text-base font-medium text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
                    >
                      <option value="any">Any budget</option>
                      <option value="0-20000">Under ₹20,000</option>
                      <option value="20000-30000">₹20k – ₹30k</option>
                      <option value="30000-999999">₹30,000+</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="rw-btn rw-btn-primary rw-btn-lg rw-shine col-span-2 w-full md:col-span-2 lg:col-span-1 lg:w-auto"
                  >
                    <Search className="h-4 w-4" strokeWidth={1.8} />
                    Search
                  </button>
                </div>
              ) : (
                <div className="rw-hero-search-fields grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
                  <div className="col-span-2 lg:col-span-1">
                    <label htmlFor="srv-dest-input" className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase">
                      {tab === "visa" ? "Destination country" : tab === "cruises" ? "Region or port" : "Destination or city"}
                    </label>
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary" strokeWidth={1.6} />
                      <input
                        id="srv-dest-input"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={
                          tab === "visa"
                            ? "UAE, Japan, Schengen…"
                            : tab === "transfers"
                              ? "Dubai Airport, Bali, Florence…"
                              : tab === "cruises"
                                ? "Dubai, Thailand, Greece, Norway…"
                                : "Where are you heading?"
                        }
                        className="h-[52px] w-full rounded-[12px] border border-border-input bg-canvas pr-3 pl-10 text-base font-medium text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="srv-option-select" className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase">
                      {tab === "packages"
                        ? "Holiday theme"
                        : tab === "transfers"
                          ? "Ride type"
                          : tab === "visa"
                            ? "Visa category"
                            : "Preference"}
                    </label>
                    <select
                      id="srv-option-select"
                      value={extraSelect}
                      onChange={(e) => setExtraSelect(e.target.value)}
                      className="h-[52px] w-full rounded-[12px] border border-border-input bg-canvas px-3 text-base font-medium text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
                    >
                      <option value="">All options</option>
                      {tab === "packages" && (
                        <>
                          <option value="Honeymoon">Honeymoon</option>
                          <option value="Family">Family</option>
                          <option value="Adventure">Adventure</option>
                          <option value="Luxury">Luxury</option>
                        </>
                      )}
                      {tab === "transfers" && (
                        <>
                          <option value="Airport & Point-to-Point">Airport / Station transfer</option>
                          <option value="Chauffeur Hire">Full-day or hourly chauffeur</option>
                        </>
                      )}
                      {tab === "visa" && (
                        <>
                          <option value="Tourist">Tourist / Visitor</option>
                          <option value="Business">Business</option>
                          <option value="Document Check">Document review only</option>
                        </>
                      )}
                      {(tab === "tours" || tab === "activities" || tab === "experiences" || tab === "cruises") && (
                        <>
                          <option value="Private">Private experience</option>
                          <option value="Shared">Shared / small group</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="srv-date-input" className="mb-1.5 block text-[11px] font-semibold tracking-[0.08em] text-gold-text uppercase">
                      Preferred date
                    </label>
                    <input
                      id="srv-date-input"
                      type="date"
                      value={extraDate}
                      onChange={(e) => setExtraDate(e.target.value)}
                      className="h-[52px] w-full rounded-[12px] border border-border-input bg-canvas px-3 text-base font-medium text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
                    />
                  </div>

                  <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine col-span-2 w-full md:col-span-2 lg:col-span-1 lg:w-auto">
                    <Search className="h-4 w-4" strokeWidth={1.8} />
                    Search {activeTab.label.toLowerCase()}
                  </button>
                </div>
              )}

              {/* Subtle secondary row: nationality + recent searches */}
              <div className="mt-3.5 hidden flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3 text-xs text-text-muted sm:flex">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-primary-dark">Nationality:</span>
                  <select
                    aria-label="Guest nationality"
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    className="rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-text"
                  >
                    <option value="Indian">Indian</option>
                    <option value="UAE">UAE Resident</option>
                    <option value="UK">United Kingdom</option>
                    <option value="USA">United States</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {recentSearches.length > 0 ? (
                    <>
                      <span>Recent:</span>
                      {recentSearches.slice(0, 3).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setQuery(s);
                            router.push(`/hotels?destination=${encodeURIComponent(s)}`);
                          }}
                          className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium text-text hover:bg-rose hover:text-primary"
                        >
                          {s}
                        </button>
                      ))}
                    </>
                  ) : (
                    <span>Sample preview rates shown · Taxes & cancellation stated upfront</span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Compact Sticky Search Bar (Desktop) */}
      <div
        aria-hidden={!stickyVisible}
        className={`fixed inset-x-0 top-[64px] z-[90] hidden border-b border-border bg-surface/96 py-2.5 shadow-sm backdrop-blur-md transition-all duration-300 md:block ${
          stickyVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <form onSubmit={handleSearch} className="rw-container flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <MapPin className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-primary" strokeWidth={1.6} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="City or hotel…"
              aria-label="Quick destination search"
              className="h-10 w-full rounded-[10px] border border-border-input bg-canvas pr-3 pl-9 text-sm text-text"
            />
          </div>
          <button
            type="button"
            onClick={() => setDateSheetOpen(true)}
            className="flex h-10 items-center gap-2 rounded-[10px] border border-border bg-canvas px-3 text-xs font-medium text-text hover:border-primary"
          >
            <Calendar className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
            {formatShortDate(checkIn)} – {formatShortDate(checkOut)}
          </button>
          <button
            type="button"
            onClick={() => setGuestSheetOpen(true)}
            className="flex h-10 items-center gap-2 rounded-[10px] border border-border bg-canvas px-3 text-xs font-medium text-text hover:border-primary"
          >
            <Users className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
            {guestSummary}
          </button>
          <button type="submit" className="rw-btn rw-btn-primary !min-h-[40px] !px-5 text-xs">
            Search stays
          </button>
        </form>
      </div>

      {/* Date Picker Sheet */}
      <BottomSheet
        open={dateSheetOpen}
        onClose={() => setDateSheetOpen(false)}
        title="Select travel dates"
        subtitle="Two months shown side by side on desktop"
        size="lg"
        footer={
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-text-muted">
              {checkIn ? formatShortDate(checkIn) : "—"} to {checkOut ? formatShortDate(checkOut) : "Select end"}
            </p>
            <button
              type="button"
              onClick={() => setDateSheetOpen(false)}
              className="rw-btn rw-btn-primary"
            >
              Apply dates
            </button>
          </div>
        }
      >
        <DateRangePicker
          checkIn={checkIn}
          checkOut={checkOut}
          onChange={(a, b) => {
            setCheckIn(a);
            setCheckOut(b);
          }}
        />
      </BottomSheet>

      {/* Guests Sheet */}
      <BottomSheet
        open={guestSheetOpen}
        onClose={() => setGuestSheetOpen(false)}
        title="Rooms & guests"
        subtitle="Add each child's age for accurate room pricing"
        footer={
          <button
            type="button"
            onClick={() => setGuestSheetOpen(false)}
            className="rw-btn rw-btn-primary w-full"
          >
            Done ({guestSummary})
          </button>
        }
      >
        <GuestStepper value={guests} onChange={setGuests} />
      </BottomSheet>
    </>
  );
}
