"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import BottomSheet from "@/components/ui/BottomSheet";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { FloatingInput, FloatingSelect } from "@/components/ui/FloatingField";
import GuestStepper, { type GuestValue } from "@/components/ui/GuestStepper";
import HotelCard from "@/components/ui/HotelCard";
import { hotelsCatalog } from "@/lib/catalog";
import { usePreferences } from "@/lib/preferences";

const swatches = [
  { name: "primary", hex: "#5B1325", text: "text-white" },
  { name: "primary-dark", hex: "#3D0B18", text: "text-white" },
  { name: "canvas", hex: "#FAF8F5", text: "text-text" },
  { name: "surface", hex: "#FFFFFF", text: "text-text" },
  { name: "sand", hex: "#F3EEE7", text: "text-text" },
  { name: "border", hex: "#E6E0D8", text: "text-text" },
  { name: "border-input", hex: "#8F8581", text: "text-white" },
  { name: "text", hex: "#1E191A", text: "text-white" },
  { name: "text-muted", hex: "#5A5254", text: "text-white" },
  { name: "gold", hex: "#C5A059", text: "text-primary-dark" },
  { name: "gold-text", hex: "#7A5C22", text: "text-white" },
  { name: "rose", hex: "#EEDCE0", text: "text-primary-dark" },
  { name: "success", hex: "#2E6F40", text: "text-white" },
  { name: "warning", hex: "#9C4E12", text: "text-white" },
  { name: "danger", hex: "#A62626", text: "text-white" },
];

export default function DesignSystemShowcase() {
  const { toast } = usePreferences();
  const [name, setName] = useState("Aarav Mehta");
  const [city, setCity] = useState("Dubai");
  const [checkIn, setCheckIn] = useState("2027-02-10");
  const [checkOut, setCheckOut] = useState("2027-02-14");
  const [guests, setGuests] = useState<GuestValue>({ rooms: 1, adults: 2, children: 1, childAges: [6] });
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="space-y-16">
      {/* Palette */}
      <section>
        <p className="rw-overline mb-2">01 · Colour Tokens</p>
        <h2 className="rw-h2 mb-6 text-primary-dark">Burgundy, Ivory & Antique Gold</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map((sw) => (
            <div key={sw.name} className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-resting)]">
              <div className={`flex h-20 items-end p-3 text-xs font-semibold ${sw.text}`} style={{ backgroundColor: sw.hex }}>
                {sw.hex}
              </div>
              <div className="p-3 text-xs font-medium text-text-muted">{sw.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="rounded-[24px] border border-border bg-surface p-8">
        <p className="rw-overline mb-2">02 · Typography</p>
        <div className="space-y-5">
          <p className="rw-hero-title text-primary-dark">Quiet luxury, arranged.</p>
          <p className="rw-h1 text-primary-dark">H1 — Cormorant Garamond 600</p>
          <p className="rw-h2 text-primary-dark">H2 — Section Heading Editorial</p>
          <p className="rw-h3 text-primary-dark">H3 — Card Title 28px</p>
          <p className="rw-prose text-base text-text-muted">
            Body copy uses Plus Jakarta Sans 400/500/600 capped at 65 characters per line for calm reading.
            Prices use tabular lining numerals in Indian format: <strong className="rw-price text-primary-dark">₹1,25,000</strong>.
          </p>
        </div>
      </section>

      {/* Buttons & Badges */}
      <section>
        <p className="rw-overline mb-2">03 · Actions & Status</p>
        <h2 className="rw-h2 mb-6 text-primary-dark">Buttons, Shine & Chips</h2>
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className="rw-btn rw-btn-primary rw-btn-lg rw-shine">Search hotels</button>
          <button type="button" className="rw-btn rw-btn-primary">Primary action</button>
          <button type="button" className="rw-btn rw-btn-secondary">Secondary outline</button>
          <div className="rounded-2xl bg-primary-dark p-3">
            <button type="button" className="rw-btn rw-btn-gold">Gold on burgundy</button>
          </div>
          <span className="rw-gold-badge inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.6} /> Concierge Pick
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
            <Check className="h-3.5 w-3.5" strokeWidth={1.8} /> Confirmed
          </span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="rw-btn rw-btn-secondary" onClick={() => toast("Saved to your wishlist", "success")}>
            Trigger success toast
          </button>
          <button type="button" className="rw-btn rw-btn-secondary" onClick={() => setSheetOpen(true)}>
            Open bottom sheet
          </button>
        </div>
      </section>

      {/* Form controls, Calendar & Steppers */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5 rounded-[24px] border border-border bg-surface p-6">
          <p className="rw-overline">04 · Fields & Steppers</p>
          <FloatingInput label="Full name as per ID" value={name} onChange={setName} required />
          <FloatingSelect
            label="Preferred destination"
            value={city}
            onChange={setCity}
            options={[
              { value: "Dubai", label: "Dubai" },
              { value: "Maldives", label: "Maldives" },
              { value: "Kyoto", label: "Kyoto" },
            ]}
          />
          <FloatingInput label="Inline error state" value="" onChange={() => {}} error="Enter a valid passport number." />
          <div className="pt-2">
            <GuestStepper value={guests} onChange={setGuests} />
          </div>
        </div>
        <div className="rounded-[24px] border border-border bg-surface p-6">
          <p className="rw-overline mb-4">05 · Date Range Calendar</p>
          <DateRangePicker
            checkIn={checkIn}
            checkOut={checkOut}
            onChange={(a, b) => {
              setCheckIn(a);
              setCheckOut(b);
            }}
          />
        </div>
      </section>

      {/* Hotel Card & Skeleton */}
      <section>
        <p className="rw-overline mb-2">06 · Hotel Card & Skeleton Shimmer</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <HotelCard hotel={hotelsCatalog[0]} />
          <HotelCard hotel={hotelsCatalog[4]} />
          <div className="overflow-hidden rounded-2xl border border-border bg-surface p-4 space-y-3">
            <div className="rw-skeleton aspect-[4/3] w-full rounded-xl" />
            <div className="rw-skeleton h-5 w-2/3 rounded-md" />
            <div className="rw-skeleton h-4 w-1/2 rounded-md" />
            <div className="rw-skeleton h-10 w-full rounded-xl" />
          </div>
        </div>
      </section>

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Sample bottom sheet"
        subtitle="Swipe down or press Escape to dismiss"
      >
        <p className="text-sm text-text-muted">
          Native iOS-style bottom sheets power date selection, guest steppers, filter drawers and quick search on mobile.
        </p>
      </BottomSheet>
    </div>
  );
}
