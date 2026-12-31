"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  Check,
  Headset,
  Landmark,
  MapPin,
  Wind,
  ReceiptText,
  ShieldCheck,
  Ship,
  Sparkles,
  Ticket,
} from "lucide-react";
import MotionReveal from "@/components/ui/MotionReveal";
import {
  activitiesCatalog,
  cruisesCatalog,
  hotelsCatalog,
  packagesCatalog,
  toursCatalog,
  type HotelDetail,
} from "@/lib/catalog";
import {
  destinationMosaic,
  guestReviews,
  holidayThemes,
  vipEvents,
} from "@/lib/content";
import { usePreferences } from "@/lib/preferences";

const DESTINATION_ORDER = ["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia"];

const DESTINATION_MATCH: Record<string, string[]> = {
  UAE: ["Dubai", "Abu Dhabi"],
  Maldives: ["Maldives"],
  Thailand: ["Phuket", "Krabi", "Bangkok", "Thailand"],
  Mauritius: ["Mauritius"],
  Indonesia: ["Bali", "Ubud", "Indonesia"],
};

function hotelsForDestination(destination: string): HotelDetail[] {
  if (destination === "All") return hotelsCatalog.slice(0, 6);
  const match = DESTINATION_MATCH[destination] ?? [destination];
  return hotelsCatalog.filter((h) => match.some((m) => h.place.toLowerCase().includes(m.toLowerCase())));
}

function packagesForDestination(destination: string) {
  if (destination === "All") return packagesCatalog.slice(0, 3);
  return packagesCatalog.filter((p) => p.place.toLowerCase() === destination.toLowerCase());
}

function SectionHeading({
  overline,
  title,
  description,
  href,
  hrefLabel,
  light = false,
  align = "left",
}: {
  overline: string;
  title: React.ReactNode;
  description?: string;
  href?: string;
  hrefLabel?: string;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
        align === "center" ? "text-center md:flex-col md:items-center" : ""
      }`}
    >
      <div className={align === "center" ? "max-w-3xl" : "max-w-2xl"}>
        <p className={`rw-overline mb-4 ${light ? "rw-overline-light" : ""}`}>{overline}</p>
        <h2 className={`rw-h2 text-balance ${light ? "text-canvas" : "text-primary-dark"}`}>{title}</h2>
        {description && (
          <p className={`mt-4 max-w-xl text-[15px] leading-relaxed ${light ? "text-[#e9ddd2]" : "text-text-muted"}`}>
            {description}
          </p>
        )}
      </div>
      {href && hrefLabel && (
        <Link
          href={href}
          className={`group inline-flex shrink-0 items-center gap-2.5 text-[12px] font-bold tracking-[0.16em] uppercase ${
            light ? "text-[#e6c98d]" : "text-primary"
          }`}
        >
          {hrefLabel}
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition group-hover:translate-x-1 ${
              light ? "border-[#e6c98d]/50" : "border-primary/30"
            }`}
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          </span>
        </Link>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Destinations                                                        */
/* ------------------------------------------------------------------ */
function DestinationsSection() {
  return (
    <section id="destinations" className="rw-section bg-canvas">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Where you’ll wake up"
            title={
              <>
                Five destinations, <span className="rw-italic text-ruby">one exacting standard.</span>
              </>
            }
            description="From the UAE’s desert skylines to Bali’s green interiors — each journey is composed around your pace, your table, your view."
            href="/services/packages"
            hrefLabel="Explore holidays"
          />
        </MotionReveal>

        <MotionReveal staggerSelector=".rw-dest-card" className="mt-12">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            {destinationMosaic.map((dest, idx) => {
              const layout =
                idx === 0
                  ? "md:col-span-7 md:min-h-[560px]"
                  : idx === 1
                    ? "md:col-span-5 md:min-h-[560px]"
                    : "md:col-span-4 md:min-h-[400px]";
              const arch = idx === 1 ? "rounded-t-[999px] rounded-b-[28px]" : "rounded-[28px]";
              return (
                <Link
                  key={dest.name}
                  href={dest.href}
                  className={`rw-dest-card group relative isolate col-span-1 flex min-h-[380px] overflow-hidden bg-primary-dark ${layout} ${arch}`}
                >
                  <Image
                    src={dest.image}
                    alt={`${dest.name} — ${dest.subtitle}`}
                    fill
                    sizes={idx < 2 ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 33vw"}
                    className="object-cover transition duration-[1200ms] ease-[var(--ease-luxury)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.32)_0%,transparent_35%,rgb(26_6_14_/_0.88)_100%)]" />
                  <div className={`absolute flex items-center gap-2.5 ${idx === 1 ? "top-8 left-1/2 -translate-x-1/2 whitespace-nowrap" : "top-5 left-5"}`}>
                    <span className="font-serif text-sm text-[#e6c98d] italic">0{idx + 1}</span>
                    <span className="h-px w-6 bg-[#e6c98d]/70" />
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/85 uppercase">{dest.note}</span>
                  </div>
                  <div className={`absolute ${idx === 1 ? "bottom-24 right-6" : "top-5 right-5"} flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition duration-500 group-hover:border-[#e6c98d] group-hover:bg-[#e6c98d] group-hover:text-primary-dark`}>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <h3 className={`font-serif leading-none text-white ${idx < 2 ? "text-[42px] md:text-[58px]" : "text-[34px] md:text-[42px]"}`}>
                      {dest.name}
                    </h3>
                    <p className="mt-2 font-serif text-base text-[#f0e0cf] italic md:text-lg">{dest.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VIP Events spotlight                                                */
/* ------------------------------------------------------------------ */
function VipEventsSection() {
  return (
    <section className="relative overflow-hidden bg-primary-dark py-20 text-canvas md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgb(198_161_90_/_0.16),transparent_40%),radial-gradient(circle_at_88%_100%,rgb(142_33_65_/_0.4),transparent_45%)]"
      />
      <div className="rw-container relative">
        <MotionReveal>
          <SectionHeading
            light
            overline="VIP Events & Sporting Access"
            title={
              <>
                The <span className="rw-italic text-[#e6c98d]">main event</span>, arranged to the minute.
              </>
            }
            description="Football match tickets and Formula 1 Grand Prix weekends — seats, hospitality, transfers and stays confirmed on one reference."
            href="/services/experiences"
            hrefLabel="All experiences & events"
          />
        </MotionReveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {vipEvents.map((event, idx) => (
            <MotionReveal key={event.id} delay={idx * 0.08}>
              <Link
                href={event.href}
                className="group relative isolate flex min-h-[500px] flex-col justify-end overflow-hidden rounded-[30px] border border-white/12 p-7 md:min-h-[560px] md:p-9"
              >
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_5_11_/_0.25)_0%,rgb(20_5_11_/_0.55)_55%,rgb(20_5_11_/_0.94)_100%)]" />
                <span className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full border border-[#e6c98d]/45 bg-primary-dark/60 px-4 py-1.5 text-[10px] font-bold tracking-[0.2em] text-[#e6c98d] uppercase backdrop-blur-md">
                  <Ticket className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {event.kicker}
                </span>
                <div className="relative">
                  <h3 className="font-serif text-[42px] leading-[0.95] text-white md:text-[56px]">{event.title}</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#e9ddd2]">{event.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {event.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/18 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#f3e9de] backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2.5 text-[12px] font-bold tracking-[0.16em] text-[#e6c98d] uppercase">
                    {event.cta}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6c98d]/50 transition group-hover:translate-x-1 group-hover:bg-[#e6c98d] group-hover:text-primary-dark">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </span>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hotels by destination                                               */
/* ------------------------------------------------------------------ */
function HotelTile({ hotel }: { hotel: HotelDetail }) {
  return (
    <Link
      href={`/hotels/${hotel.slug}`}
      className="rw-card group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-sand">
        <Image
          src={hotel.image}
          alt={hotel.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="rw-card-img object-cover"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-canvas/92 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-primary-dark uppercase backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-gold-text" strokeWidth={1.6} />
          {hotel.place}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold tracking-[0.16em] text-gold-text uppercase">
          {hotel.propertyType} · {hotel.stars}-Star
        </p>
        <h3 className="mt-2 font-serif text-[28px] leading-tight text-primary-dark transition group-hover:text-primary">
          {hotel.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">{hotel.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {hotel.includes.slice(0, 3).map((inc) => (
            <span key={inc} className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-text">
              {inc}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-[12px] font-bold tracking-[0.14em] text-primary uppercase">View stay</span>
          <ArrowUpRight className="h-4.5 w-4.5 text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.6} />
        </div>
      </div>
    </Link>
  );
}

function HotelsSection() {
  const [destination, setDestination] = useState("UAE");
  const hotels = useMemo(() => hotelsForDestination(destination), [destination]);
  const tabs = ["UAE", ...DESTINATION_ORDER.slice(1)];

  return (
    <section className="rw-section border-y border-border/70 bg-surface">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Destination-wise hotel collection"
            title={
              <>
                Stays chosen <span className="rw-italic text-ruby">door to view.</span>
              </>
            }
            description="Every property is visited or vetted by our desk — transparent terms, considered rooms and a location that does the work for you."
            href="/hotels"
            hrefLabel="Browse all hotels"
          />
        </MotionReveal>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Hotels by destination">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={destination === tab}
              onClick={() => setDestination(tab)}
              className={`h-11 shrink-0 rounded-full border px-5 text-[12px] font-bold tracking-[0.1em] uppercase transition ${
                destination === tab
                  ? "border-primary bg-primary text-canvas"
                  : "border-border bg-canvas text-text-muted hover:border-gold hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {hotels.map((hotel, idx) => (
            <HotelTile key={hotel.slug} hotel={hotel} />
          ))}
          {hotels.length < 3 && (
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[22px] [background-image:var(--grad-burgundy)] p-8 text-canvas md:p-9">
              <div>
                <p className="rw-overline rw-overline-light mb-4">Travel designer’s note</p>
                <p className="font-serif text-[28px] leading-snug text-white">
                  “We keep a short list for {destination} — rooms we would send our own family to.”
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#e6c98d] uppercase">
                  RoseWood concierge desk
                </span>
                <Link href="/contact" className="rw-btn rw-btn-gold shrink-0">
                  Ask for options
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Tours & Activities preview                                          */
/* ------------------------------------------------------------------ */
function ToursPreviewSection() {
  const tourList = toursCatalog.slice(0, 3);
  const activityList = activitiesCatalog.slice(0, 3);
  return (
    <section className="rw-section bg-canvas">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Tours & Activities"
            title={
              <>
                Landmarks by day. <span className="rw-italic text-ruby">Adrenaline by choice.</span>
              </>
            }
            description="Two distinct ways to see a place — curated sightseeing tours and high-adrenaline adventures, booked in one desk."
            href="/services/tours-activities"
            hrefLabel="All tours & activities"
          />
        </MotionReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Tours */}
          <MotionReveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[30px] border border-border bg-surface shadow-[var(--shadow-resting)]">
              <div className="relative h-[280px] w-full overflow-hidden bg-primary-dark md:h-[320px]">
                <Image
                  src="/images/travel/photo-1512453979798-5ea266f8880c.jpg"
                  alt="Burj Khalifa and Dubai skyline at golden hour"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgb(26_6_14_/_0.88)_100%)]" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3 text-white">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm">
                    <Landmark className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#e6c98d] uppercase">Sightseeing</p>
                    <h3 className="font-serif text-[34px] leading-none text-white">Tours</h3>
                  </div>
                </div>
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-border px-6">
                {tourList.map((tour) => (
                  <li key={tour.slug}>
                    <Link href={`/services/tours-activities/${tour.slug}`} className="group flex items-center gap-4 py-4">
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image src={tour.image} alt={tour.title} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-xl text-primary-dark group-hover:text-primary">{tour.title}</p>
                        <p className="text-xs text-text-muted">
                          {tour.place} · {tour.length}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition group-hover:text-primary" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          {/* Activities */}
          <MotionReveal delay={0.08}>
            <div className="flex h-full flex-col overflow-hidden rounded-[30px] border border-border bg-primary-dark text-canvas shadow-[var(--shadow-resting)]">
              <div className="relative h-[280px] w-full overflow-hidden md:h-[320px]">
                <Image
                  src="/images/editorial/activity-skydiving.png"
                  alt="Skydiver in freefall above an island coastline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.2)_0%,rgb(26_6_14_/_0.92)_100%)]" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e6c98d]/50 bg-primary-dark/40 text-[#e6c98d] backdrop-blur-sm">
                    <Wind className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#e6c98d] uppercase">Thrill & adventure</p>
                    <h3 className="font-serif text-[34px] leading-none text-white">Activities</h3>
                  </div>
                </div>
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-white/10 px-6">
                {activityList.map((activity) => (
                  <li key={activity.slug}>
                    <Link href={`/services/tours-activities/${activity.slug}`} className="group flex items-center gap-4 py-4">
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-white/10">
                        <Image src={activity.image} alt={activity.title} fill sizes="80px" className="object-cover" />
                        <span className="absolute top-1 left-1 rounded-full bg-[#e6c98d] px-1.5 py-0.5 text-[8px] font-bold tracking-wider text-primary-dark uppercase">
                          Thrill
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-xl text-white group-hover:text-[#e6c98d]">{activity.title}</p>
                        <p className="text-xs text-[#d9c9bb]">
                          {activity.place} · {activity.length}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#e6c98d] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Transfers                                                           */
/* ------------------------------------------------------------------ */
function TransfersSection() {
  return (
    <section className="rw-section bg-sand">
      <div className="rw-container grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <MotionReveal className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-primary-dark shadow-[var(--shadow-raised)]">
            <Image
              src="/images/travel/photo-1449965408869-eaa3f722e40d.jpg"
              alt="Private chauffeur car on a coastal road"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-primary-dark/70 px-4 py-3 text-canvas backdrop-blur-md">
              <CalendarDays className="h-5 w-5 text-[#e6c98d]" strokeWidth={1.5} />
              <p className="text-[13px] leading-snug">
                Live flight tracking · meet &amp; greet · child seats on request
              </p>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal className="lg:col-span-6">
          <p className="rw-overline mb-4">Seamless arrivals</p>
          <h2 className="rw-h2 text-primary-dark text-balance">
            Private transfers that <span className="rw-italic text-ruby">already know</span> your flight.
          </h2>
          <p className="rw-prose mt-4 text-[15px] leading-relaxed text-text-muted">
            Airport meet-and-greet, luggage help and chauffeurs who know the route — for a single journey or a full day of stops.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              { icon: CarFront, text: "Sedans, SUVs and luxury class with English-speaking drivers" },
              { icon: ShieldCheck, text: "Fixed quoted fares with tolls, parking and taxes shown upfront" },
              { icon: Headset, text: "One WhatsApp thread with your driver and our desk" },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3 text-[15px] text-text">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-surface text-gold-text">
                  <item.icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
          <Link href="/transfers" className="rw-btn rw-btn-primary rw-btn-lg rw-shine mt-8">
            Explore transfers
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Holiday packages (magazine)                                         */
/* ------------------------------------------------------------------ */
function PackagesSection() {
  const [destination, setDestination] = useState("All");
  const list = useMemo(() => packagesForDestination(destination), [destination]);
  const featured = list[0];
  const rest = list.slice(1);
  const tabs = ["All", ...DESTINATION_ORDER];

  return (
    <section className="rw-section bg-canvas">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Holiday packages"
            title={
              <>
                Itineraries written like <span className="rw-italic text-ruby">stories.</span>
              </>
            }
            description="Day-by-day journeys with space to breathe — built around the destination’s best hours, not a checklist."
            href="/services/packages"
            hrefLabel="View all packages"
          />
        </MotionReveal>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Packages by destination">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={destination === tab}
              onClick={() => setDestination(tab)}
              className={`h-11 shrink-0 rounded-full border px-5 text-[12px] font-bold tracking-[0.1em] uppercase transition ${
                destination === tab
                  ? "border-primary bg-primary text-canvas"
                  : "border-border bg-surface text-text-muted hover:border-gold hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {featured ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-7">
              <Link
                href={`/services/packages/${featured.slug}`}
                className="group relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[30px] bg-primary-dark p-8 md:min-h-[560px] md:p-10"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_6_14_/_0.25)_0%,rgb(26_6_14_/_0.45)_45%,rgb(26_6_14_/_0.94)_100%)]" />
                <span className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-[#e6c98d] px-4 py-1.5 text-[10px] font-bold tracking-[0.18em] text-primary-dark uppercase">
                  {featured.theme} · {featured.nights} nights
                </span>
                <div className="relative">
                  <p className="text-[11px] font-bold tracking-[0.2em] text-[#e6c98d] uppercase">{featured.place}</p>
                  <h3 className="mt-2 max-w-xl font-serif text-[38px] leading-[0.98] text-white md:text-[52px]">
                    {featured.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#e9ddd2]">{featured.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {featured.highlights.slice(0, 4).map((h) => (
                      <span key={h} className="rounded-full border border-white/18 bg-white/5 px-3 py-1 text-[11px] text-[#f3e9de] backdrop-blur-sm">
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex items-center gap-3 text-[12px] font-bold tracking-[0.16em] text-[#e6c98d] uppercase">
                    View itinerary
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6c98d]/50 transition group-hover:bg-[#e6c98d] group-hover:text-primary-dark">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </div>
                </div>
              </Link>
            </MotionReveal>

            <div className="flex flex-col gap-6 lg:col-span-5">
              {rest.slice(0, 2).map((pkg) => (
                <MotionReveal key={pkg.slug}>
                  <Link
                    href={`/services/packages/${pkg.slug}`}
                    className="rw-card group grid h-full grid-cols-[140px_1fr] overflow-hidden sm:grid-cols-[200px_1fr]"
                  >
                    <div className="relative min-h-[160px] w-full overflow-hidden bg-sand">
                      <Image src={pkg.image} alt={pkg.title} fill sizes="200px" className="rw-card-img object-cover" />
                    </div>
                    <div className="flex flex-col justify-center p-5 md:p-6">
                      <p className="text-[10px] font-bold tracking-[0.18em] text-gold-text uppercase">
                        {pkg.place} · {pkg.nights} nights
                      </p>
                      <h3 className="mt-1.5 font-serif text-[24px] leading-tight text-primary-dark transition group-hover:text-primary md:text-[28px]">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-text-muted">{pkg.summary}</p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-primary uppercase">
                        Explore <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" strokeWidth={1.6} />
                      </span>
                    </div>
                  </Link>
                </MotionReveal>
              ))}

              <MotionReveal>
                <div className="rounded-[26px] border border-dashed border-gold/60 bg-sand/60 p-6">
                  <p className="text-[11px] font-bold tracking-[0.18em] text-gold-text uppercase">Travel by mood</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {holidayThemes.map((theme) => (
                      <Link
                        key={theme.label}
                        href={theme.href}
                        className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary-dark transition hover:border-gold hover:bg-rose"
                      >
                        {theme.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>
        ) : (
          <p className="mt-8 text-sm text-text-muted">New itineraries for this destination are being written — speak to our desk for a custom plan.</p>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cruises teaser                                                      */
/* ------------------------------------------------------------------ */
function CruisesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark py-20 text-canvas md:py-28">
      <Image
        src="/images/travel/photo-1548574505-5e239809ee19.jpg"
        alt="Cruise ship sailing open turquoise waters"
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(26_6_14_/_0.95)_0%,rgb(26_6_14_/_0.7)_55%,rgb(26_6_14_/_0.35)_100%)]" />
      <div className="rw-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-5">
            <p className="rw-overline rw-overline-light mb-4">Ocean & river sailings</p>
            <h2 className="rw-h2 text-white text-balance">
              Wake up somewhere <span className="rw-italic text-[#e6c98d]">new</span> every morning.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#e9ddd2]">
              Sunset dinners on Dubai Creek, private superyacht charters in the Maldives and overnight heritage voyages — with ports, decks and shore days planned for you.
            </p>
            <Link href="/cruises" className="rw-btn rw-btn-gold rw-btn-lg rw-shine mt-8">
              Explore cruises
              <Ship className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {cruisesCatalog.slice(0, 4).map((cruise, idx) => (
              <MotionReveal key={cruise.slug} delay={idx * 0.06}>
                <Link
                  href={`/cruises/${cruise.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[22px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition hover:border-[#e6c98d]/70 hover:bg-white/[0.1]"
                >
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#e6c98d] uppercase">
                      {cruise.place} · {cruise.length}
                    </p>
                    <h3 className="mt-2 font-serif text-[26px] leading-tight text-white">{cruise.title}</h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#f3e9de] uppercase">
                    View sailing
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" strokeWidth={1.6} />
                  </span>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */
function TrustSection() {
  const pillars = [
    {
      icon: ReceiptText,
      title: "Terms before you commit",
      body: "Taxes, cancellation cutoffs and inclusions are itemised on every quotation — no surprises after payment.",
    },
    {
      icon: Headset,
      title: "One desk, one reference",
      body: "Stays, transfers, tours, tickets and visas travel under a single RoseWood reference and one point of contact.",
    },
    {
      icon: ShieldCheck,
      title: "Hosted payments only",
      body: "Card details are never entered or stored in our forms. Live checkout runs through a verified gateway.",
    },
    {
      icon: BadgeCheck,
      title: "Honest visa preparation",
      body: "Checklists, validity checks and form review — with no false promises. Approval always rests with the authority.",
    },
  ];

  return (
    <section className="rw-section bg-sand">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Why RoseWood"
            title={
              <>
                Quiet luxury, <span className="rw-italic text-ruby">loud clarity.</span>
              </>
            }
            description="A travel atelier should feel calm. We handle the moving parts so you only make the enjoyable decisions."
          />
        </MotionReveal>
        <MotionReveal staggerSelector=".rw-pillar" className="mt-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="rw-pillar rounded-[24px] border border-border bg-surface p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold-text">
                  <pillar.icon className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <h3 className="mt-5 font-serif text-[24px] leading-tight text-primary-dark">{pillar.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-text-muted">{pillar.body}</p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */
function ReviewsSection() {
  return (
    <section className="rw-section bg-canvas">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            align="center"
            overline="Guest reviews"
            title={
              <>
                Told best by the people <span className="rw-italic text-ruby">who travelled.</span>
              </>
            }
          />
        </MotionReveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {guestReviews.map((review, idx) => (
            <MotionReveal key={review.name} delay={idx * 0.06}>
              <figure className="flex h-full flex-col rounded-[26px] border border-border bg-surface p-7 shadow-[var(--shadow-resting)] md:p-8">
                <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold/60">
                  “
                </span>
                <blockquote className="-mt-4 flex-1 font-serif text-[22px] leading-[1.4] text-primary-dark">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="text-[13px] font-bold tracking-[0.1em] text-primary uppercase">{review.name}</p>
                  <p className="mt-1 text-[13px] text-text-muted">
                    {review.trip} · {review.place}
                  </p>
                </figcaption>
              </figure>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quick inquiry                                                       */
/* ------------------------------------------------------------------ */
function InquirySection() {
  const { toast } = usePreferences();
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          serviceKey: "contact",
          details: {
            destination: String(data.destination || ""),
            service: String(data.service || ""),
            travelDate: String(data.travelDate || ""),
          },
          source: "Homepage quick inquiry",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not send your inquiry.");
      setReference(json.reference || "");
      setStatus("done");
      toast("Inquiry received — our desk will respond within 24 hours.", "success");
      form.reset();
    } catch (err) {
      setStatus("idle");
      setError((err as Error).message);
    }
  };

  const field = "h-12 w-full rounded-[12px] border border-white/25 bg-white/[0.07] px-4 text-sm text-canvas placeholder:text-canvas/45 focus:border-[#e6c98d] focus:outline-2 focus:outline-[#e6c98d]";
  const label = "mb-1.5 block text-[10px] font-bold tracking-[0.18em] text-[#e6c98d] uppercase";

  return (
    <section id="inquiry" className="rw-section bg-canvas pb-24">
      <div className="rw-container">
        <div className="relative overflow-hidden rounded-[34px] [background-image:var(--grad-burgundy)] px-6 py-12 text-canvas md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full border border-[#e6c98d]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-28 h-72 w-72 rounded-full border border-[#e6c98d]/12"
          />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="rw-overline rw-overline-light mb-4">Plan with our desk</p>
              <h2 className="rw-h2 text-white text-balance">
                Tell us the feeling. <span className="rw-italic text-[#e6c98d]">We’ll compose the trip.</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#e9ddd2]">
                Share a few details and a RoseWood travel designer will reply within 24 hours with a tailored plan — no obligation, no payment now.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-[#f3e9de]">
                {["Tailored itinerary & transparent quote", "Multi-service trip bundling", "WhatsApp updates if you opt in"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e6c98d]/20 text-[#e6c98d]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              {status === "done" ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[24px] border border-[#e6c98d]/35 bg-white/[0.06] p-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6c98d] text-primary-dark">
                    <Sparkles className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-serif text-3xl text-white">Inquiry received</h3>
                  <p className="mt-2 max-w-sm text-sm text-[#e9ddd2]">
                    Your reference is <strong className="text-[#e6c98d]">{reference || "RWH-PENDING"}</strong>. A travel designer will reach out shortly.
                  </p>
                  <button type="button" onClick={() => setStatus("idle")} className="rw-btn rw-btn-gold mt-6">
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-name" className={label}>Full name</label>
                    <input id="inq-name" name="name" required maxLength={80} className={field} placeholder="As per passport" />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className={label}>Email</label>
                    <input id="inq-email" name="email" type="email" required maxLength={120} className={field} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className={label}>Phone / WhatsApp</label>
                    <input id="inq-phone" name="phone" type="tel" required maxLength={30} className={field} placeholder="+91 98xxx xxxxx" />
                  </div>
                  <div>
                    <label htmlFor="inq-dest" className={label}>Destination</label>
                    <select id="inq-dest" name="destination" defaultValue="UAE" className={`${field} appearance-none`}>
                      {["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia", "Not sure yet"].map((d) => (
                        <option key={d} value={d} className="text-primary-dark">{d}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-service" className={label}>What can we arrange?</label>
                    <select id="inq-service" name="service" defaultValue="Holiday package" className={`${field} appearance-none`}>
                      {["Holiday package", "Hotel stay", "Flights & tickets", "Football match tickets", "Formula 1 Grand Prix", "Tours & activities", "Transfers", "Cruise", "Visa support"].map((s) => (
                        <option key={s} value={s} className="text-primary-dark">{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-date" className={label}>Travel month</label>
                    <input id="inq-date" name="travelDate" type="month" className={`${field} [color-scheme:dark]`} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inq-msg" className={label}>Tell us about your trip</label>
                    <textarea
                      id="inq-msg"
                      name="message"
                      rows={4}
                      maxLength={1500}
                      className="w-full rounded-[12px] border border-white/25 bg-white/[0.07] p-4 text-sm text-canvas placeholder:text-canvas/45 focus:border-[#e6c98d] focus:outline-2 focus:outline-[#e6c98d]"
                      placeholder="Travellers, dates, occasions, the kind of stay you have in mind…"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="sm:col-span-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-[#ffd9d9]">
                      {error}
                    </p>
                  )}
                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] text-[#d9c9bb]">
                      By sending you agree to be contacted about this inquiry only.
                    </p>
                    <button type="submit" disabled={status === "sending"} className="rw-btn rw-btn-gold rw-btn-lg rw-shine shrink-0 disabled:opacity-60">
                      {status === "sending" ? "Sending…" : "Send inquiry"}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeSections() {
  const { homeSections } = usePreferences();
  const enabled = (id: string) => {
    const match = homeSections.find((s) => s.id === id);
    return match ? match.enabled : true;
  };

  return (
    <>
      {enabled("destinations") && <DestinationsSection />}
      {enabled("vipEvents") && <VipEventsSection />}
      {enabled("hotels") && <HotelsSection />}
      {enabled("tours") && <ToursPreviewSection />}
      {enabled("transfers") && <TransfersSection />}
      {enabled("packages") && <PackagesSection />}
      {enabled("cruises") && <CruisesSection />}
      {enabled("trust") && <TrustSection />}
      {enabled("reviews") && <ReviewsSection />}
      {enabled("inquiry") && <InquirySection />}
    </>
  );
}
