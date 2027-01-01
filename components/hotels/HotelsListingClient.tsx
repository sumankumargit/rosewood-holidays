"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  CheckCircle2,
  List,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import HotelCard from "@/components/ui/HotelCard";
import { allCities, hotelsCatalog, type HotelDetail } from "@/lib/catalog";
import { usePreferences } from "@/lib/preferences";

const propertyTypes = Array.from(new Set(hotelsCatalog.map((h) => h.propertyType)));
const allAmenities = ["Pool", "Spa", "Restaurant", "Private beach", "Garden", "Concierge"];

export default function HotelsListingClient() {
  const { formatPrice } = usePreferences();
  const sp = useSearchParams();
  const initialDest = sp.get("destination") || "";
  const initialPrice = sp.get("price") || "any";

  const [query, setQuery] = useState(initialDest);
  const [selectedCity, setSelectedCity] = useState<string>(
    allCities.find((c) => c.toLowerCase() === initialDest.toLowerCase()) || "All"
  );
  const [priceBucket, setPriceBucket] = useState(initialPrice);
  const [minStars, setMinStars] = useState(0);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "stars">("recommended");
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [activeMapHotel, setActiveMapHotel] = useState<HotelDetail>(hotelsCatalog[0]);
  const [page, setPage] = useState(1);
  const perPage = 6;

  const toggleArr = (arr: string[], val: string, setFn: (next: string[]) => void) => {
    setPage(1);
    setFn(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCity("All");
    setPriceBucket("any");
    setMinStars(0);
    setSelectedTypes([]);
    setSelectedAmenities([]);
    setFreeCancelOnly(false);
    setSortBy("recommended");
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = [...hotelsCatalog];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((h) =>
        `${h.title} ${h.place} ${h.locality} ${h.propertyType} ${h.summary}`.toLowerCase().includes(q)
      );
    }
    if (selectedCity !== "All") {
      list = list.filter((h) => h.place === selectedCity);
    }
    if (priceBucket !== "any") {
      const [lo, hi] = priceBucket.split("-").map(Number);
      list = list.filter((h) => h.pricePerNight >= (lo || 0) && h.pricePerNight <= (hi || 9999999));
    }
    if (minStars > 0) {
      list = list.filter((h) => h.stars >= minStars);
    }
    if (selectedTypes.length) {
      list = list.filter((h) => selectedTypes.includes(h.propertyType));
    }
    if (selectedAmenities.length) {
      list = list.filter((h) =>
        selectedAmenities.every((am) =>
          h.onPropertyAmenities.some((p) => p.toLowerCase().includes(am.toLowerCase()))
        )
      );
    }
    if (freeCancelOnly) {
      list = list.filter((h) => h.cancellation.toLowerCase().includes("free"));
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    else if (sortBy === "price-desc") list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    else if (sortBy === "stars") list.sort((a, b) => b.stars - a.stars || a.pricePerNight - b.pricePerNight);

    return list;
  }, [query, selectedCity, priceBucket, minStars, selectedTypes, selectedAmenities, freeCancelOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const activeChips: { label: string; clear: () => void }[] = [
    ...(query.trim() ? [{ label: `"${query.trim()}"`, clear: () => setQuery("") }] : []),
    ...(selectedCity !== "All" ? [{ label: selectedCity, clear: () => setSelectedCity("All") }] : []),
    ...(priceBucket !== "any"
      ? [
          {
            label: `Budget: ${priceBucket
              .split("-")
              .map((part) => formatPrice(Number(part)))
              .join(" – ")}`,
            clear: () => setPriceBucket("any"),
          },
        ]
      : []),
    ...(minStars > 0 ? [{ label: `${minStars}★ & above`, clear: () => setMinStars(0) }] : []),
    ...(freeCancelOnly ? [{ label: "Free cancellation", clear: () => setFreeCancelOnly(false) }] : []),
    ...selectedTypes.map((t) => ({ label: t, clear: () => toggleArr(selectedTypes, t, setSelectedTypes) })),
    ...selectedAmenities.map((a) => ({ label: a, clear: () => toggleArr(selectedAmenities, a, setSelectedAmenities) })),
  ];

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-sm font-semibold tracking-wide text-primary-dark uppercase">
          Filter stays
        </h2>
        {activeChips.length > 0 && (
          <button type="button" onClick={resetFilters} className="text-xs font-semibold text-primary hover:underline">
            Clear all
          </button>
        )}
      </div>

      {/* City */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Destination</p>
        <div className="flex flex-wrap gap-1.5">
          {["All", ...allCities].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setSelectedCity(c);
                setPage(1);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                selectedCity === c
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-canvas text-text hover:bg-rose/60"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Price per night</p>
        <div className="space-y-2">
          {[
            { val: "any", label: "Any budget" },
            { val: "0-20000", label: `Under ${formatPrice(20000)}` },
            { val: "20000-30000", label: `${formatPrice(20000)} – ${formatPrice(30000)}` },
            { val: "30000-999999", label: `${formatPrice(30000)} and above` },
          ].map((opt) => (
            <label key={opt.val} className="flex cursor-pointer items-center gap-2.5 text-sm text-text">
              <input
                type="radio"
                name="priceBucket"
                checked={priceBucket === opt.val}
                onChange={() => {
                  setPriceBucket(opt.val);
                  setPage(1);
                }}
                className="h-4 w-4 accent-primary"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {/* Stars */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Star rating</p>
        <div className="flex gap-2">
          {[0, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setMinStars(s);
                setPage(1);
              }}
              className={`inline-flex h-9 items-center gap-1 rounded-[10px] border px-3 text-xs font-semibold transition ${
                minStars === s
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-canvas text-text hover:bg-rose/50"
              }`}
            >
              {s === 0 ? "Any" : <>{s} <Star className="h-3 w-3 fill-current" strokeWidth={1.5} /></>}
            </button>
          ))}
        </div>
      </div>

      {/* Property type */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Property type</p>
        <div className="space-y-2">
          {propertyTypes.map((t) => (
            <label key={t} className="flex cursor-pointer items-center gap-2.5 text-sm text-text">
              <input
                type="checkbox"
                checked={selectedTypes.includes(t)}
                onChange={() => toggleArr(selectedTypes, t, setSelectedTypes)}
                className="h-4 w-4 rounded accent-primary"
              />
              {t}
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <p className="mb-2.5 text-xs font-semibold text-text-muted uppercase tracking-wider">Amenities</p>
        <div className="flex flex-wrap gap-1.5">
          {allAmenities.map((am) => (
            <button
              key={am}
              type="button"
              onClick={() => toggleArr(selectedAmenities, am, setSelectedAmenities)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                selectedAmenities.includes(am)
                  ? "border-primary bg-rose text-primary-dark font-semibold"
                  : "border-border bg-canvas text-text hover:bg-sand"
              }`}
            >
              {am}
            </button>
          ))}
        </div>
      </div>

      {/* Cancellation */}
      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-canvas p-3 text-sm font-medium text-text">
        <input
          type="checkbox"
          checked={freeCancelOnly}
          onChange={(e) => {
            setFreeCancelOnly(e.target.checked);
            setPage(1);
          }}
          className="h-4 w-4 accent-primary"
        />
        <CheckCircle2 className="h-4 w-4 text-success" strokeWidth={1.6} />
        Free cancellation only
      </label>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Compact top search & toolbar */}
      <div className="rounded-[20px] border border-border bg-surface p-4 shadow-[var(--shadow-resting)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary" strokeWidth={1.6} />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by city, locality or property name…"
              aria-label="Search hotels"
              className="h-12 w-full rounded-[12px] border border-border-input bg-canvas pr-4 pl-10 text-base text-text md:text-sm focus:border-primary focus:outline-2 focus:outline-gold-text"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterSheetOpen(true)}
              className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-border bg-canvas px-4 text-sm font-semibold text-primary-dark lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
              Filters
              {activeChips.length > 0 && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] text-white">
                  {activeChips.length}
                </span>
              )}
            </button>

            <select
              aria-label="Sort hotels"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-12 rounded-[12px] border border-border-input bg-canvas px-3.5 text-sm font-medium text-text"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stars">Star Rating</option>
            </select>

            <div className="flex rounded-[12px] border border-border bg-canvas p-1" role="group" aria-label="View mode">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                className={`inline-flex h-10 items-center gap-1.5 rounded-[9px] px-3 text-xs font-semibold transition ${
                  viewMode === "list" ? "bg-primary text-white" : "text-text-muted hover:text-text"
                }`}
              >
                <List className="h-4 w-4" strokeWidth={1.6} />
                List
              </button>
              <button
                type="button"
                onClick={() => setViewMode("map")}
                aria-pressed={viewMode === "map"}
                className={`inline-flex h-10 items-center gap-1.5 rounded-[9px] px-3 text-xs font-semibold transition ${
                  viewMode === "map" ? "bg-primary text-white" : "text-text-muted hover:text-text"
                }`}
              >
                <MapPin className="h-4 w-4" strokeWidth={1.6} />
                Locations
              </button>
            </div>
          </div>
        </div>

        {/* Active filter chips */}
        {activeChips.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
            {activeChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 rounded-full bg-rose px-3 py-1 text-xs font-semibold text-primary-dark hover:bg-primary hover:text-white transition"
              >
                {chip.label}
                <X className="h-3 w-3" strokeWidth={2} />
              </button>
            ))}
            <button type="button" onClick={resetFilters} className="text-xs font-semibold text-primary hover:underline">
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Main layout: Sidebar + Results */}
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="hidden h-fit sticky top-[88px] rounded-[20px] border border-border bg-surface p-5 shadow-[var(--shadow-resting)] lg:block">
          {FilterPanel}
        </aside>

        <div className="min-w-0 space-y-5">
          <div className="flex items-center justify-between text-sm text-text-muted">
            <p>
              Showing <strong className="text-primary-dark">{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "stay" : "stays"} · Sample rates, indicative conversion
            </p>
          </div>

          {viewMode === "map" ? (
            <div className="grid gap-5 rounded-[24px] border border-border bg-surface p-5 md:grid-cols-[1.2fr_1fr]">
              <div className="space-y-3">
                <p className="rw-overline">Curated Location Pins (Preview)</p>
                <p className="text-xs text-text-muted">
                  Interactive map pin selector. Connect Mapbox or Google Maps API key before live production for street-level tiles.
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {filtered.map((h) => {
                    const active = activeMapHotel.slug === h.slug;
                    return (
                      <button
                        key={h.slug}
                        type="button"
                        onClick={() => setActiveMapHotel(h)}
                        className={`flex items-start gap-2.5 rounded-2xl border p-3.5 text-left transition ${
                          active
                            ? "border-primary bg-rose/45"
                            : "border-border bg-canvas hover:border-gold/60"
                        }`}
                      >
                        <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${active ? "text-primary" : "text-gold-text"}`} strokeWidth={1.7} />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-primary-dark">{h.title}</p>
                          <p className="truncate text-xs text-text-muted">{h.locality}</p>
                          <p className="rw-price mt-1 text-xs text-primary">{formatPrice(h.pricePerNight)}/night</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border bg-canvas">
                <div className="relative aspect-[16/10] w-full bg-sand">
                  <Image src={activeMapHotel.image} alt={activeMapHotel.title} fill sizes="420px" className="object-cover" />
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-serif text-2xl font-semibold text-primary-dark">{activeMapHotel.title}</h3>
                  <p className="text-xs text-text-muted">{activeMapHotel.locality}</p>
                  <ul className="space-y-1 pt-2 text-xs text-text-muted">
                    {activeMapHotel.distances.slice(0, 3).map((d) => (
                      <li key={d.label} className="flex justify-between">
                        <span>{d.label}</span>
                        <span className="font-medium text-text">{d.value}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/hotels/${activeMapHotel.slug}`} className="rw-btn rw-btn-primary mt-3 w-full">
                    Open hotel details
                  </Link>
                </div>
              </div>
            </div>
          ) : paginated.length > 0 ? (
            <div className="space-y-4">
              {paginated.map((hotel, idx) => (
                <HotelCard key={hotel.slug} hotel={hotel} layout="horizontal" priority={idx < 2} />
              ))}
            </div>
          ) : (
            <div className="rounded-[24px] border border-dashed border-border-input bg-surface p-12 text-center">
              <p className="font-serif text-2xl font-semibold text-primary-dark">No hotels match your current filters</p>
              <p className="mt-2 text-sm text-text-muted">Try adjusting the budget range, star rating or destination keyword.</p>
              <button type="button" onClick={resetFilters} className="rw-btn rw-btn-primary mt-5">
                Reset all filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && viewMode === "list" && (
            <nav aria-label="Pagination" className="flex items-center justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-current={p === page ? "page" : undefined}
                  onClick={() => setPage(p)}
                  className={`h-11 w-11 rounded-[10px] border text-sm font-semibold transition ${
                    p === page
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-text hover:bg-rose/50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Tablet & Phone filter sheet */}
      <BottomSheet
        open={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        title="Filter hotels"
        subtitle={`${filtered.length} matching stays`}
        size="lg"
        footer={
          <button
            type="button"
            onClick={() => setFilterSheetOpen(false)}
            className="rw-btn rw-btn-primary w-full"
          >
            Show {filtered.length} stays
          </button>
        }
      >
        {FilterPanel}
      </BottomSheet>
    </div>
  );
}
