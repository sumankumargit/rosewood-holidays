"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Printer,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { FloatingInput, FloatingSelect, FloatingTextarea } from "@/components/ui/FloatingField";
import GuestStepper, { type GuestValue } from "@/components/ui/GuestStepper";
import {
  cruisesCatalog,
  experiencesCatalog,
  hotelsCatalog,
  packagesCatalog,
  toursCatalog,
  transfersCatalog,
  visaCatalog,
} from "@/lib/catalog";
import { addDaysISO, diffNights, formatShortDate, isPassportValidSixMonths } from "@/lib/format";
import { usePreferences, type DemoTrip } from "@/lib/preferences";

const DEMO_COUPONS: Record<string, number> = {
  RWSTAYDEMO: 1500,
  RWPACKDEMO: 5000,
  RWRIDEDEMO: 800,
  RWSAILDEMO: 2000,
  RWVISADEMO: 500,
};

export default function BookingFlowClient() {
  const sp = useSearchParams();
  const { addTrip, toast, formatPrice } = usePreferences();

  const service = sp.get("service") || "hotels";
  const slug = sp.get("slug") || hotelsCatalog[0].slug;
  const roomId = sp.get("room") || "";

  const resolved = useMemo(() => {
    if (service === "hotels") {
      const h = hotelsCatalog.find((x) => x.slug === slug) || hotelsCatalog[0];
      const room = h.rooms.find((r) => r.id === roomId) || h.rooms[0];
      return {
        label: "Hotel Stay",
        title: h.title,
        subtitle: `${room.name} · ${room.mealPlan}`,
        place: h.place,
        image: h.image,
        unitPrice: room.rate,
        gstPercent: h.gstPercent,
        perNight: true,
        cancellation: room.cancellation,
      };
    }
    const listMap: Record<string, { label: string; list: { slug: string; title: string; place: string; image: string; priceFrom: number; gstPercent: number; cancellation?: string }[]; perNight: boolean }> = {
      packages: { label: "Holiday Package", list: packagesCatalog, perNight: false },
      transfers: { label: "Transfer", list: transfersCatalog, perNight: false },
      tours: { label: "Tour / Activity", list: toursCatalog, perNight: false },
      experiences: { label: "Experience / Event", list: experiencesCatalog, perNight: false },
      cruises: { label: "Cruise Sailing", list: cruisesCatalog, perNight: false },
      visa: { label: "Visa Support", list: visaCatalog, perNight: false },
    };
    const group = listMap[service] || listMap.packages;
    const item = group.list.find((x) => x.slug === slug) || group.list[0];
    return {
      label: group.label,
      title: item.title,
      subtitle: item.place,
      place: item.place,
      image: item.image,
      unitPrice: item.priceFrom,
      gstPercent: item.gstPercent,
      perNight: group.perNight,
      cancellation: item.cancellation || "Confirmed on official quotation",
    };
  }, [service, slug, roomId]);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [nationality, setNationality] = useState("Indian");
  const [checkIn, setCheckIn] = useState(() => addDaysISO(new Date(), 14));
  const [checkOut, setCheckOut] = useState(() => addDaysISO(new Date(), 18));
  const [guests, setGuests] = useState<GuestValue>({ rooms: 1, adults: 2, children: 0, childAges: [] });
  const [requests, setRequests] = useState("");
  const [accessibility, setAccessibility] = useState("");

  // Service-specific fields
  const [flightNo, setFlightNo] = useState("");
  const [pickupPoint, setPickupPoint] = useState("");
  const [placardName, setPlacardName] = useState("");
  const [passportExpiry, setPassportExpiry] = useState("");
  const [cruiseDeck, setCruiseDeck] = useState("Mid Deck Balcony");
  const [timeSlot, setTimeSlot] = useState("09:30 AM");

  // Coupon & confirmation
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [confirmedTrip, setConfirmedTrip] = useState<DemoTrip | null>(null);

  const nights = resolved.perNight ? diffNights(checkIn, checkOut) : 1;
  const multiplier = resolved.perNight ? nights * guests.rooms : 1;
  const baseAmount = resolved.unitPrice * multiplier;
  const discountAmount = appliedCoupon ? Math.min(baseAmount, DEMO_COUPONS[appliedCoupon] || 0) : 0;
  const taxable = Math.max(0, baseAmount - discountAmount);
  const taxAmount = Math.round((taxable * resolved.gstPercent) / 100);
  const totalAmount = taxable + taxAmount;

  const passportValid = service === "visa" ? isPassportValidSixMonths(passportExpiry, checkOut) : null;

  const handleCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code in DEMO_COUPONS) {
      setAppliedCoupon(code);
      toast(`Applied sample code ${code}`, "success");
    } else {
      toast("Invalid sample code — try RWSTAYDEMO", "error");
    }
  };

  const nextToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your full name (as per ID), email and phone number.");
      return;
    }
    setError("");
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const completeDemoBooking = () => {
    const created = addTrip({
      service: resolved.label,
      title: resolved.title,
      place: resolved.place,
      image: resolved.image,
      checkIn,
      checkOut: resolved.perNight ? checkOut : undefined,
      guests: `${guests.adults} Adult${guests.adults === 1 ? "" : "s"}${guests.children ? `, ${guests.children} Child (ages: ${guests.childAges.join(", ")})` : ""}`,
      totalAmount,
      baseAmount,
      taxAmount,
      discountAmount,
      status: "Confirmed (Demo)",
      guestName: fullName.trim(),
      guestEmail: email.trim(),
      guestPhone: `${countryCode} ${phone.trim()}`,
    });
    setConfirmedTrip(created);
    setStep(4);
    toast(`Demo booking ${created.id} created`, "success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (step === 4 && confirmedTrip) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-[24px] border border-border bg-surface p-8 text-center shadow-[var(--shadow-raised)]">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success/12">
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
              <path
                d="M7 18l7 7 13-15"
                stroke="#2E6F40"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rw-draw-tick"
              />
            </svg>
          </div>
          <p className="rw-overline text-success">Demo Reservation Confirmed</p>
          <h1 className="rw-h1 mt-2 text-primary-dark">Reference {confirmedTrip.id}</h1>
          <p className="mt-2 text-sm text-text-muted">
            No real payment was charged. This voucher previews how confirmed RoseWood trips appear inside My Trips.
          </p>
        </div>

        {/* Printable Voucher & Invoice */}
        <div className="rounded-[24px] border border-border bg-surface p-6 md:p-8 shadow-[var(--shadow-resting)]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="rw-overline">Voucher & Sample Invoice</p>
              <h2 className="rw-h2 text-primary-dark">{confirmedTrip.title}</h2>
              <p className="text-sm text-text-muted">{confirmedTrip.service} · {confirmedTrip.place}</p>
            </div>
            <button type="button" onClick={() => window.print()} className="no-print rw-btn rw-btn-secondary">
              <Printer className="h-4 w-4" strokeWidth={1.6} />
              Print voucher
            </button>
          </div>

          <dl className="grid gap-4 py-6 text-sm sm:grid-cols-2">
            <div><dt className="text-text-muted">Primary Traveller</dt><dd className="font-semibold text-text">{confirmedTrip.guestName}</dd></div>
            <div><dt className="text-text-muted">Contact</dt><dd className="font-semibold text-text">{confirmedTrip.guestEmail} · {confirmedTrip.guestPhone}</dd></div>
            <div><dt className="text-text-muted">Travel Dates</dt><dd className="font-semibold text-text">{formatShortDate(confirmedTrip.checkIn)}{confirmedTrip.checkOut ? ` – ${formatShortDate(confirmedTrip.checkOut)}` : ""}</dd></div>
            <div><dt className="text-text-muted">Travellers</dt><dd className="font-semibold text-text">{confirmedTrip.guests}</dd></div>
          </dl>

          <div className="space-y-2 rounded-2xl bg-canvas p-5 text-sm">
            <div className="flex justify-between"><span className="text-text-muted">Base fare (sample)</span><span className="rw-price">{formatPrice(confirmedTrip.baseAmount)}</span></div>
            {confirmedTrip.discountAmount > 0 && (
              <div className="flex justify-between text-success"><span>Sample coupon discount</span><span className="rw-price">− {formatPrice(confirmedTrip.discountAmount)}</span></div>
            )}
            <div className="flex justify-between"><span className="text-text-muted">GST ({resolved.gstPercent}%)</span><span className="rw-price">{formatPrice(confirmedTrip.taxAmount)}</span></div>
            <div className="flex justify-between border-t border-border pt-2.5 text-base font-semibold text-primary-dark">
              <span>Total (Demo)</span>
              <span className="rw-price">{formatPrice(confirmedTrip.totalAmount)}</span>
            </div>
          </div>

          <div className="no-print mt-6 flex flex-wrap gap-3">
            <Link href="/my-trips" className="rw-btn rw-btn-primary">View in My Trips</Link>
            <Link href="/" className="rw-btn rw-btn-secondary">Back to homepage</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        Cancel and return
      </Link>

      {/* Progress steps */}
      <ol className="flex items-center gap-3 text-xs font-semibold">
        {[
          { n: 1, label: "1. Traveller details" },
          { n: 2, label: "2. Review & taxes" },
          { n: 3, label: "3. Hosted checkout" },
        ].map((s) => (
          <li
            key={s.n}
            className={`rounded-full px-3.5 py-1.5 ${
              step === s.n
                ? "bg-primary text-white"
                : step > s.n
                  ? "bg-success/12 text-success"
                  : "bg-sand text-text-muted"
            }`}
          >
            {s.label}
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="rounded-[24px] border border-border bg-surface p-6 md:p-8 shadow-[var(--shadow-resting)]">
          {step === 1 && (
            <form onSubmit={nextToReview} className="space-y-6">
              <div>
                <p className="rw-overline mb-1">{resolved.label}</p>
                <h2 className="rw-h2 text-primary-dark">Traveller details</h2>
                <p className="text-sm text-text-muted">Names should match government photo ID / passport exactly.</p>
              </div>

              {error && (
                <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                  {error}
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <FloatingInput label="Full name as per ID" value={fullName} onChange={setFullName} required />
                <FloatingInput label="Email address" type="email" value={email} onChange={setEmail} required />
              </div>

              <div className="grid gap-4 sm:grid-cols-[140px_1fr_1fr]">
                <FloatingSelect
                  label="Code"
                  value={countryCode}
                  onChange={setCountryCode}
                  options={[
                    { value: "+91", label: "India (+91)" },
                    { value: "+971", label: "UAE (+971)" },
                    { value: "+44", label: "UK (+44)" },
                    { value: "+1", label: "USA (+1)" },
                  ]}
                />
                <FloatingInput label="Mobile number" type="tel" value={phone} onChange={setPhone} required />
                <FloatingSelect
                  label="Nationality"
                  value={nationality}
                  onChange={setNationality}
                  options={[
                    { value: "Indian", label: "Indian" },
                    { value: "UAE", label: "UAE" },
                    { value: "UK", label: "United Kingdom" },
                    { value: "USA", label: "United States" },
                    { value: "Other", label: "Other" },
                  ]}
                />
              </div>

              <label className="flex items-center gap-2.5 text-sm text-text">
                <input
                  type="checkbox"
                  checked={whatsappOptIn}
                  onChange={(e) => setWhatsappOptIn(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Send itinerary & quote updates on WhatsApp
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <FloatingInput label={resolved.perNight ? "Check-in date" : "Preferred travel date"} type="date" value={checkIn} onChange={setCheckIn} required />
                {resolved.perNight && (
                  <FloatingInput label="Check-out date" type="date" value={checkOut} onChange={setCheckOut} required />
                )}
              </div>

              {/* Service-specific smart fields */}
              {service === "transfers" && (
                <div className="grid gap-4 rounded-2xl bg-sand p-4 sm:grid-cols-3">
                  <FloatingInput label="Flight / Train No." value={flightNo} onChange={setFlightNo} />
                  <FloatingInput label="Pickup address" value={pickupPoint} onChange={setPickupPoint} />
                  <FloatingInput label="Placard name" value={placardName} onChange={setPlacardName} />
                </div>
              )}

              {(service === "tours" || service === "experiences") && (
                <FloatingSelect
                  label="Preferred time slot"
                  value={timeSlot}
                  onChange={setTimeSlot}
                  options={[
                    { value: "09:30 AM", label: "Morning (09:30 AM)" },
                    { value: "02:00 PM", label: "Afternoon (02:00 PM)" },
                    { value: "06:30 PM", label: "Evening / Sunset (06:30 PM)" },
                  ]}
                />
              )}

              {service === "cruises" && (
                <FloatingSelect
                  label="Cabin preference"
                  value={cruiseDeck}
                  onChange={setCruiseDeck}
                  options={[
                    { value: "Interior Cabin", label: "Interior Cabin" },
                    { value: "Oceanview Window", label: "Oceanview Window" },
                    { value: "Mid Deck Balcony", label: "Mid Deck Balcony" },
                    { value: "Suite", label: "Suite Class" },
                  ]}
                />
              )}

              {service === "visa" && (
                <div className="space-y-3 rounded-2xl bg-sand p-4">
                  <FloatingInput label="Passport expiry date" type="date" value={passportExpiry} onChange={setPassportExpiry} />
                  {passportValid === false && (
                    <p className="flex items-start gap-2 text-xs font-medium text-warning">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.7} />
                      Your passport appears to expire within 6 months of travel. Most destinations require 6+ months validity.
                    </p>
                  )}
                  {passportValid === true && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-success">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.7} />
                      Meets the general 6-month passport validity check. Approval still rests solely with the embassy.
                    </p>
                  )}
                </div>
              )}

              <div className="rounded-2xl border border-border bg-canvas p-5">
                <p className="mb-3 text-xs font-semibold tracking-wider text-gold-text uppercase">
                  Guests & dynamic child ages
                </p>
                <GuestStepper value={guests} onChange={setGuests} showRooms={resolved.perNight} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FloatingTextarea label="Special requests (optional)" value={requests} onChange={setRequests} />
                <FloatingTextarea label="Accessibility notes (optional)" value={accessibility} onChange={setAccessibility} />
              </div>

              <button type="submit" className="rw-btn rw-btn-primary rw-btn-lg rw-shine w-full sm:w-auto">
                Continue to review
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="rw-overline mb-1">Step 2 of 3</p>
                <h2 className="rw-h2 text-primary-dark">Review booking & apply sample code</h2>
              </div>

              <div className="rounded-2xl bg-canvas p-5 space-y-2 text-sm">
                <p><strong>Traveller:</strong> {fullName} ({nationality})</p>
                <p><strong>Contact:</strong> {email} · {countryCode} {phone} {whatsappOptIn ? "· WhatsApp enabled" : ""}</p>
                <p><strong>Dates:</strong> {formatShortDate(checkIn)}{resolved.perNight ? ` – ${formatShortDate(checkOut)} (${nights} nights)` : ""}</p>
                <p><strong>Guests:</strong> {guests.adults} Adult(s){guests.children > 0 ? `, ${guests.children} Child(ren) ages ${guests.childAges.join(", ")}` : ""}</p>
                <p className="text-success font-medium">{resolved.cancellation}</p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-gold-text" strokeWidth={1.6} />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Sample code (e.g. RWSTAYDEMO)"
                    className="h-12 w-full rounded-[10px] border border-border-input bg-canvas pr-4 pl-10 text-sm uppercase"
                  />
                </div>
                <button type="button" onClick={handleCoupon} className="rw-btn rw-btn-secondary">
                  Apply code
                </button>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button type="button" onClick={() => setStep(1)} className="rw-btn rw-btn-secondary">
                  Edit details
                </button>
                <button type="button" onClick={() => setStep(3)} className="rw-btn rw-btn-primary rw-btn-lg rw-shine">
                  Proceed to hosted checkout
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <p className="rw-overline mb-1">Step 3 of 3 · Preview Mode</p>
                <h2 className="rw-h2 text-primary-dark">Hosted payment gateway handoff</h2>
              </div>
              <div className="rounded-2xl border border-gold/45 bg-sand p-6 space-y-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-primary-dark">
                  <ShieldCheck className="h-5 w-5 text-success" strokeWidth={1.7} />
                  Zero card storage in RoseWood forms
                </p>
                <p className="text-sm leading-relaxed text-text-muted">
                  Production payments route exclusively through a verified hosted checkout (such as Razorpay) with server-side signature verification. No card numbers, CVVs or UPI PINs are ever entered here.
                </p>
                <p className="text-xs font-semibold text-gold-text uppercase tracking-wider">
                  Click below to simulate a successful test-mode payment and generate voucher #RWH-XXXX.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => setStep(2)} className="rw-btn rw-btn-secondary">
                  Back
                </button>
                <button type="button" onClick={completeDemoBooking} className="rw-btn rw-btn-primary rw-btn-lg rw-shine">
                  Confirm test booking ({formatPrice(totalAmount)})
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Side summary */}
        <aside className="h-fit sticky top-[88px] rounded-[24px] border border-border bg-surface p-5 shadow-[var(--shadow-raised)] space-y-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-sand">
            <Image src={resolved.image} alt={resolved.title} fill sizes="340px" className="object-cover" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-gold-text uppercase">{resolved.label}</p>
            <h3 className="font-serif text-2xl font-semibold text-primary-dark">{resolved.title}</h3>
            <p className="text-xs text-text-muted">{resolved.subtitle}</p>
          </div>
          <div className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">
                {resolved.perNight ? `${nights} night(s) × ${guests.rooms} rm` : "Sample base fare"}
              </span>
              <span className="rw-price">{formatPrice(baseAmount)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-success">
                <span>Coupon ({appliedCoupon})</span>
                <span className="rw-price">− {formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-text-muted">GST ({resolved.gstPercent}%)</span>
              <span className="rw-price">{formatPrice(taxAmount)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold text-primary-dark">
              <span>Total payable</span>
              <span className="rw-price">{formatPrice(totalAmount)}</span>
            </div>
          </div>
          <p className="text-[11px] text-text-muted">Sample preview figures only. Final rates confirmed prior to live charge.</p>
        </aside>
      </div>
    </div>
  );
}
