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
import { usePreferences } from "@/lib/preferences";
import type { CopyKey } from "@/lib/locale";

type TabKey = "hotels" | "packages" | "transfers" | "experiences" | "cruises" | "visa";

type TabDef = {
  key: TabKey;
  labelKey: CopyKey;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  route: string;
};

const TABS: TabDef[] = [
  { key: "hotels", labelKey: "search.tab.stays", icon: Building2, route: "/hotels" },
  { key: "packages", labelKey: "search.tab.holidays", icon: Luggage, route: "/services/packages" },
  { key: "experiences", labelKey: "search.tab.events", icon: Ticket, route: "/services/experiences" },
  { key: "transfers", labelKey: "search.tab.transfers", icon: CarFront, route: "/transfers" },
  { key: "cruises", labelKey: "search.tab.cruises", icon: Ship, route: "/cruises" },
  { key: "visa", labelKey: "search.tab.visa", icon: FileCheck2, route: "/services/visa" },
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
  "h-12 w-full rounded-[14px] border border-border bg-canvas/80 px-4 text-sm text-text transition duration-300 hover:border-gold focus:border-primary focus:bg-surface focus:outline-2 focus:outline-gold-text";
const labelClass = "mb-1.5 block text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase";

export default function SearchPanel({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const { t } = usePreferences();
  const [tab, setTab] = useState<TabKey>("hotels");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [extra, setExtra] = useState("");
  const idPrefix = useId();

  const activeTab = TABS.find((tabItem) => tabItem.key === tab) || TABS[0];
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
          ? "mx-auto w-full max-w-[1220px] rounded-[28px] border border-border bg-surface/95 p-5 shadow-[0_44px_90px_-52px_rgb(43_10_21/0.6)] backdrop-blur-xl md:p-7"
          : "rounded-[28px] border border-border bg-surface p-6 shadow-[var(--shadow-raised)] md:p-8"
      }`}
    >
      <div role="tablist" aria-label="Choose a service" className="rw-rail -mx-1 gap-1 !snap-none px-1">
        {TABS.map((tabItem) => {
          const Icon = tabItem.icon;
          const selected = tabItem.key === tab;
          return (
            <button
              key={tabItem.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setTab(tabItem.key);
                setDestination("");
                setExtra("");
              }}
              className={`relative flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-[11.5px] font-semibold tracking-[0.12em] uppercase transition duration-300 active:scale-95 ${
                selected
                  ? "bg-primary text-canvas shadow-[0_16px_30px_-18px_rgb(94_19_39/0.8)]"
                  : "text-text-muted hover:bg-rose hover:text-primary"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.6} />
              {t(tabItem.labelKey)}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSearch} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor={`${idPrefix}-dest`} className={labelClass}>
            {tab === "visa" ? "Destination country" : tab === "experiences" ? "Choose event" : t("search.destination")}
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
            {tab === "visa" ? "Travel date" : tab === "experiences" ? "Event date" : t("search.date")}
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
            {config.extraOptions?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="rw-btn rw-btn-primary rw-btn-lg rw-shine h-12 sm:col-span-2 lg:col-span-1 lg:min-h-[48px]"
        >
          {t("search.button")}
          <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </form>

      <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-text-muted">
        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-text" strokeWidth={1.5} />
        {t("search.note")}
      </p>
    </div>
  );
}
