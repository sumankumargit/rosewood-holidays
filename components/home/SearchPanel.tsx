"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import {
  ArrowRight,
  Building2,
  CarFront,
  Compass,
  FileCheck2,
  Luggage,
  Ship,
  Ticket,
} from "lucide-react";

type TabKey = "hotels" | "packages" | "transfers" | "experiences" | "cruises" | "visa";

type TabDef = {
  key: TabKey;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  route: string;
};

const TABS: TabDef[] = [
  { key: "hotels", label: "Stays", icon: Building2, route: "/hotels" },
  { key: "packages", label: "Holidays", icon: Luggage, route: "/services/packages" },
  { key: "experiences", label: "Events", icon: Ticket, route: "/services/experiences" },
  { key: "transfers", label: "Transfers", icon: CarFront, route: "/transfers" },
  { key: "cruises", label: "Cruises", icon: Ship, route: "/cruises" },
  { key: "visa", label: "Visa", icon: FileCheck2, route: "/services/visa" },
];

const OPTIONS: Record<TabKey, { destination: string[]; extraLabel?: string; extraOptions?: string[] }> = {
  hotels: { destination: ["Dubai", "Abu Dhabi", "Maldives", "Phuket", "Mauritius", "Bali"], extraLabel: "Guests", extraOptions: ["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"] },
  packages: { destination: ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"], extraLabel: "Theme", extraOptions: ["Honeymoon", "Family", "Adventure", "Luxury", "Any theme"] },
  transfers: { destination: ["Dubai", "Abu Dhabi", "Maldives", "Phuket", "Mauritius", "Bali"], extraLabel: "Vehicle", extraOptions: ["Sedan", "SUV", "Chauffeur full day", "Luxury class"] },
  experiences: { destination: ["Football match", "Formula 1 Grand Prix", "Luxury cruise party", "VIP gala"], extraLabel: "Tickets", extraOptions: ["1 ticket", "2 tickets", "4 tickets", "Group of 6+"] },
  cruises: { destination: ["Dubai", "Thailand", "Maldives", "Indonesia", "International"], extraLabel: "Cabin", extraOptions: ["Interior", "Oceanview", "Balcony", "Suite"] },
  visa: { destination: ["UAE", "Thailand", "Indonesia", "Mauritius", "Maldives"], extraLabel: "Visa type", extraOptions: ["Tourist visa", "Business visa", "Family / group", "Document review only"] },
};

const inputClass =
  "h-12 w-full rounded-[12px] border border-border-input/50 bg-canvas/70 px-3.5 text-sm text-text transition focus:border-primary focus:bg-canvas focus:outline-2 focus:outline-gold-text";
const labelClass = "mb-1.5 block text-[10px] font-bold tracking-[0.18em] text-text-muted uppercase";

export default function SearchPanel({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("hotels");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [extra, setExtra] = useState("");
  const idPrefix = useId();

  const activeTab = TABS.find((t) => t.key === tab) || TABS[0];
  const config = OPTIONS[tab];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set(tab === "experiences" ? "event" : "destination", destination);
    if (date) params.set("date", date);
    if (extra && tab === "packages") params.set("theme", extra);
    if (extra && tab !== "packages") params.set("option", extra);
    const qs = params.toString();
    router.push(qs ? `${activeTab.route}?${qs}` : activeTab.route);
  };

  return (
    <div
      className={`relative z-30 ${
        embedded
          ? "mx-auto w-full max-w-[1180px] rounded-t-[26px] border border-b-0 border-gold/45 bg-surface/95 px-5 pt-5 pb-6 shadow-[0_-30px_80px_-30px_rgb(20_4_10_/_0.7)] backdrop-blur-xl before:pointer-events-none before:absolute before:inset-x-6 before:top-0 before:h-px before:bg-[linear-gradient(90deg,transparent,rgb(195_154_83/0.85),transparent)] md:px-8 md:pt-6 md:pb-7"
          : "rounded-[28px] border border-border bg-surface p-6 shadow-[var(--shadow-raised)] md:p-8"
      }`}
    >
      <div
        role="tablist"
        aria-label="Choose a service"
        className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto border-b border-border pb-4"
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const selected = t.key === tab;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setTab(t.key);
                setDestination("");
                setExtra("");
              }}
              className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[12px] font-semibold tracking-wide transition duration-300 active:scale-95 ${
                selected
                  ? "bg-primary text-canvas shadow-[0_10px_24px_-12px_rgb(42_7_19_/_0.8)]"
                  : "text-text-muted hover:bg-rose hover:text-primary"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.6} />
              {t.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSearch} className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor={`${idPrefix}-dest`} className={labelClass}>
            {tab === "visa" ? "Destination country" : tab === "experiences" ? "Choose event" : "Destination"}
          </label>
          <input
            id={`${idPrefix}-dest`}
            list={`${idPrefix}-list`}
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder={tab === "experiences" ? "e.g. Formula 1 Grand Prix" : tab === "transfers" ? "Pickup city" : "Anywhere"}
            className={inputClass}
          />
          <datalist id={`${idPrefix}-list`}>
            {config.destination.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-date`} className={labelClass}>
            {tab === "visa" ? "Travel date" : tab === "experiences" ? "Event date" : "Preferred date"}
          </label>
          <input
            id={`${idPrefix}-date`}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-extra`} className={labelClass}>
            {config.extraLabel}
          </label>
          <select
            id={`${idPrefix}-extra`}
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Any</option>
            {config.extraOptions?.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="rw-btn rw-btn-primary rw-btn-lg rw-shine h-12 sm:col-span-2 lg:col-span-1 lg:min-h-[48px]"
        >
          Search
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </form>

      <p className="mt-3 flex items-center gap-2 text-[11px] text-text-muted">
        <Compass className="h-3.5 w-3.5 text-gold-text" strokeWidth={1.5} />
        No payment now — every enquiry is confirmed by a RoseWood travel designer within 24 hours.
      </p>
    </div>
  );
}
