"use client";

import Image from "next/image";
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
  Plane,
  ReceiptText,
  ShieldCheck,
  Ship,
  Sparkles,
  Ticket,
  Wind,
} from "lucide-react";
import MotionReveal from "@/components/ui/MotionReveal";
import Fly from "@/components/ui/Fly";
import FlightDeck from "@/components/home/FlightDeck";
import {
  activitiesCatalog,
  cruisesCatalog,
  hotelsCatalog,
  packagesCatalog,
  toursCatalog,
  type HotelDetail,
} from "@/lib/catalog";
import { destinationMosaic, guestReviews, holidayThemes, vipEvents } from "@/lib/content";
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
      <div className={align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl"}>
        <p className={`rw-overline mb-5 ${light ? "rw-overline-light" : ""}`}>{overline}</p>
        <h2 className={`rw-h2 text-balance ${light ? "text-white" : "text-primary-dark"}`}>{title}</h2>
        {description && (
          <p
            className={`mt-5 max-w-xl text-[15px] leading-relaxed md:text-base ${
              light ? "text-white/75" : "text-text-muted"
            } ${align === "center" ? "mx-auto" : ""}`}
          >
            {description}
          </p>
        )}
      </div>
      {href && hrefLabel && (
        <Link
          href={href}
          className={`group inline-flex shrink-0 items-center gap-3 text-[11.5px] font-bold tracking-[0.2em] uppercase active:scale-95 ${
            light ? "text-gold-light" : "text-primary"
          }`}
        >
          <span className="rw-link">{hrefLabel}</span>
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition duration-500 ease-[var(--ease-luxury)] group-hover:translate-x-1 group-hover:scale-105 ${
              light
                ? "border-gold-light/45 group-hover:bg-gold-light group-hover:text-primary-dark"
                : "border-primary/25 group-hover:border-primary group-hover:bg-primary group-hover:text-canvas"
            }`}
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </span>
        </Link>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Gold marquee ribbon                                                 */
/* ------------------------------------------------------------------ */
const MARQUEE_ITEMS = [
  "Handpicked stays",
  "Curated holidays",
  "Private transfers",
  "VIP event access",
  "Voyages at sea",
  "Visa guidance",
];

function MarqueeBand() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-gold-light/25 [background-image:var(--grad-burgundy)] py-5 md:py-6"
    >
      <div className="rw-marquee-track items-center gap-0">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="px-6 font-serif text-[26px] leading-none text-canvas italic md:px-9 md:text-[38px]">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Editorial intro                                                     */
/* ------------------------------------------------------------------ */
function AtelierSection() {
  const facts = [
    { k: "Est. 2014", v: "A dozen years composing private journeys" },
    { k: "24 hrs", v: "Designer reply on every enquiry" },
    { k: "1 reference", v: "Stays, transfers and tickets under one desk" },
  ];

  return (
    <section className="relative overflow-hidden bg-canvas py-20 md:py-32">
      <div className="rw-container grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <MotionReveal className="lg:col-span-6 xl:col-span-5">
          <p className="rw-overline mb-5">The RoseWood standard</p>
          <h2 className="rw-h2 text-balance text-primary-dark">
            Travel, composed with <span className="rw-italic rw-rose-text">quiet precision.</span>
          </h2>
          <p className="rw-prose mt-6 text-[16px] leading-relaxed text-text-muted">
            One desk for stays, holiday packages, private transfers, tours, cruises, event tickets and visa preparation.
            Every detail arrives on a single reference — planned around your pace, not a brochure checklist.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/about" className="rw-btn rw-btn-primary rw-shine">
              Our approach
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
            <Link href="/services" className="rw-btn rw-btn-secondary">
              Explore services
            </Link>
          </div>
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-border pt-7 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.k}>
                <dt className="font-serif text-[32px] leading-none text-primary-dark">{fact.k}</dt>
                <dd className="mt-2.5 text-[13px] leading-snug text-text-muted">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </MotionReveal>

        <div className="relative lg:col-span-6 xl:col-span-7">
          <div className="relative ml-auto w-[84%] pb-16">
            <Fly y={64}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[32px] bg-sand shadow-[var(--shadow-raised)]">
                <Image
                  src="/images/hero/hero-mauritius.webp"
                  alt="Le Morne lagoon in Mauritius at midday"
                  fill
                  sizes="(max-width: 1024px) 84vw, 42vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxury)] group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(26_5_14_/_0.55))]" />
                <span className="absolute bottom-6 left-6 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-white uppercase">
                  <MapPin className="h-4 w-4 text-glacier" strokeWidth={1.6} />
                  Le Morne · Mauritius
                </span>
              </div>
            </Fly>

            <Fly y={-96} x={42} className="absolute -bottom-2 -left-4 w-[44%] sm:-left-10">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[26px] border-[6px] border-canvas bg-sand shadow-[var(--shadow-raised)] transition-transform duration-700 hover:scale-[1.03]">
                <Image
                  src="/images/hero/hero-thailand.webp"
                  alt="Limestone islands of Phang Nga Bay, Thailand"
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxury)] group-hover:scale-[1.08]"
                />
              </div>
            </Fly>

            <Fly y={150} className="absolute top-6 right-2 hidden sm:block lg:right-6">
              <div className="rw-glass-light max-w-[240px] rounded-[20px] px-5 py-4">
                <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-gold-text uppercase">
                  <Plane className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Private transfer
                </p>
                <p className="mt-2 font-serif text-[23px] leading-[1.05] text-primary-dark">
                  Flight tracked. Car waiting.
                </p>
              </div>
            </Fly>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Destinations                                                        */
/* ------------------------------------------------------------------ */
function DestinationCard({ dest, idx }: { dest: (typeof destinationMosaic)[number]; idx: number }) {
  return (
    <Link href={dest.href} className="group/card absolute inset-0 block">
      <Image
        src={dest.image}
        alt={`${dest.name} — ${dest.subtitle}`}
        fill
        sizes="(max-width: 1024px) 80vw, 32vw"
        className="object-cover object-[50%_66%] transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover/card:scale-[1.06] group-hover:scale-[1.06]"
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_5_14_/_0.05)_0%,rgb(26_5_14_/_0.16)_42%,rgb(26_5_14_/_0.92)_100%)]" />
      <span className="absolute top-5 left-5 inline-flex max-w-[calc(100%-76px)] items-center gap-2 overflow-hidden text-[10.5px] font-semibold tracking-[0.2em] whitespace-nowrap text-white/80 uppercase">
        <span className="shrink-0 text-glacier">0{idx + 1}</span>
        <span className="hidden max-w-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:inline-block group-hover:max-w-[15rem] group-hover:opacity-100">
          {dest.note}
        </span>
      </span>
      <span className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white backdrop-blur-md transition duration-500 group-hover:border-glacier group-hover:bg-glacier group-hover:text-primary-dark">
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-6 md:p-7">
        <span className="block font-serif text-[40px] leading-[0.92] text-white transition-all duration-700 ease-[var(--ease-luxury)] group-hover/card:-translate-y-1 group-hover/card:text-gold-light md:text-[46px]">
          {dest.name}
        </span>
        <span className="mt-2 block translate-y-2 text-[13px] leading-relaxed text-white/80 opacity-90 transition-all duration-500 ease-[var(--ease-luxury)] group-hover/card:translate-y-0 group-hover/card:opacity-100">
          {dest.subtitle}
        </span>
        <span className="mt-3 block h-px w-10 origin-left scale-x-0 bg-gold-light transition-transform duration-500 ease-[var(--ease-luxury)] group-hover/card:scale-x-100" />
      </span>
    </Link>
  );
}

function DestinationsSection() {
  return (
    <section id="destinations" className="relative overflow-hidden bg-surface py-20 md:py-28">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Where you'll wake up"
            title={
              <>
                Five destinations, <span className="rw-italic rw-rose-text">one exacting standard.</span>
              </>
            }
            description="From the UAE's desert skylines to Bali's green interiors — each journey is composed around your pace, your table, your view."
            href="/services/packages"
            hrefLabel="Explore holidays"
          />
        </MotionReveal>
      </div>

      {/* Desktop: expanding photographic panels with drifting parallax */}
      <div className="rw-container mt-14 hidden lg:block">
        <div className="flex h-[600px] gap-3.5">
          {destinationMosaic.map((dest, idx) => (
            <Fly
              key={dest.name}
              y={idx % 2 === 0 ? 64 : -64}
              className="group relative min-w-0 flex-1 overflow-hidden rounded-[28px] bg-primary-dark transition-[flex-grow] duration-700 ease-[var(--ease-luxury)] hover:flex-[2.8] focus-within:flex-[2.8]"
            >
              <DestinationCard dest={dest} idx={idx} />
            </Fly>
          ))}
        </div>
      </div>

      {/* Mobile & tablet: snap rail */}
      <div className="no-scrollbar rw-container mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:hidden">
        {destinationMosaic.map((dest, idx) => (
          <div
            key={dest.name}
            className="relative h-[440px] w-[78vw] max-w-[340px] shrink-0 snap-start overflow-hidden rounded-[26px] bg-primary-dark"
          >
            <DestinationCard dest={dest} idx={idx} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VIP Events spotlight                                                */
/* ------------------------------------------------------------------ */
function VipEventsSection() {
  return (
    <section className="relative overflow-hidden bg-canvas py-20 md:py-28">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="VIP events & sporting access"
            title={
              <>
                The <span className="rw-italic rw-rose-text">main event</span>, arranged to the minute.
              </>
            }
            description="Football match tickets and Formula 1 Grand Prix weekends — seats, hospitality, transfers and stays confirmed on one reference."
            href="/services/experiences"
            hrefLabel="All experiences & events"
          />
        </MotionReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {vipEvents.map((event, idx) => (
            <MotionReveal key={event.id} delay={idx * 0.08}>
              <Fly y={idx === 0 ? 40 : -40}>
                <Link
                  href={event.href}
                  className="group relative isolate flex min-h-[500px] flex-col justify-end overflow-hidden rounded-[30px] bg-primary-dark p-7 transition-transform duration-500 ease-[var(--ease-luxury)] active:scale-[0.985] md:min-h-[580px] md:p-10"
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_5_14_/_0.18)_0%,rgb(26_5_14_/_0.42)_50%,rgb(26_5_14_/_0.95)_100%)]" />
                  <span className="rw-glass-dark absolute top-6 left-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-glacier uppercase">
                    <Ticket className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {event.kicker}
                  </span>
                  <div className="relative">
                    <h3 className="font-serif text-[40px] leading-[0.95] text-white md:text-[58px]">{event.title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 md:text-[15px]">{event.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {event.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/18 bg-white/[0.07] px-3.5 py-1.5 text-[11.5px] font-medium text-white/90 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2.5 text-[11.5px] font-semibold tracking-[0.18em] text-glacier uppercase">
                      {event.cta}
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-glacier/50 transition group-hover:translate-x-1 group-hover:bg-glacier group-hover:text-primary-dark">
                        <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                      </span>
                    </span>
                  </div>
                </Link>
              </Fly>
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
    <Link href={`/hotels/${hotel.slug}`} className="rw-card group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-sand">
        <Image
          src={hotel.image}
          alt={hotel.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="rw-card-img object-cover"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-primary-dark uppercase shadow-sm backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-gold-text" strokeWidth={1.7} />
          {hotel.place}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[10.5px] font-semibold tracking-[0.18em] text-gold-text uppercase">
          {hotel.propertyType} · {hotel.stars}-Star
        </p>
        <h3 className="mt-2 font-serif text-[28px] leading-[1.05] text-primary-dark transition group-hover:text-primary">
          {hotel.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-text-muted">{hotel.summary}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {hotel.includes.slice(0, 3).map((inc) => (
            <span key={inc} className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-text">
              {inc}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-border pt-5">
          <span className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">View stay</span>
          <ArrowUpRight
            className="h-[18px] w-[18px] text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.7}
          />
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
                Stays chosen <span className="rw-italic rw-rose-text">door to view.</span>
              </>
            }
            description="Every property is visited or vetted by our desk — transparent terms, considered rooms and a location that does the work for you."
            href="/hotels"
            hrefLabel="Browse all hotels"
          />
        </MotionReveal>

        <div className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Hotels by destination">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={destination === tab}
              onClick={() => setDestination(tab)}
              className={`h-11 shrink-0 rounded-full border px-5 text-[11.5px] font-semibold tracking-[0.12em] uppercase transition duration-300 active:scale-95 ${
                destination === tab
                  ? "border-primary bg-primary text-canvas shadow-[var(--shadow-glow)]"
                  : "border-border bg-canvas text-text-muted hover:-translate-y-0.5 hover:border-gold hover:bg-rose hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {hotels.map((hotel) => (
            <HotelTile key={hotel.slug} hotel={hotel} />
          ))}
          {hotels.length < 3 && (
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[20px] [background-image:var(--grad-burgundy)] p-8 text-canvas md:p-9">
              <div>
                <p className="rw-overline rw-overline-light mb-4">Travel designer&apos;s note</p>
                <p className="font-serif text-[28px] leading-snug text-white">
                  &ldquo;We keep a short list for {destination} — rooms we would send our own family to.&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-glacier uppercase">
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
            overline="Tours & activities"
            title={
              <>
                Landmarks by day. <span className="rw-italic rw-rose-text">Adrenaline by choice.</span>
              </>
            }
            description="Two distinct ways to see a place — curated sightseeing tours and high-adrenaline adventures, booked in one desk."
            href="/services/tours-activities"
            hrefLabel="All tours & activities"
          />
        </MotionReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Tours */}
          <MotionReveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[30px] border border-border bg-surface shadow-[var(--shadow-resting)]">
              <div className="relative h-[280px] w-full overflow-hidden bg-primary-dark md:h-[340px]">
                <Image
                  src="/images/hero/hero-uae.webp"
                  alt="Dubai skyline at blue hour"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgb(26_5_14_/_0.9)_100%)]" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3.5 text-white">
                  <span className="rw-glass-dark flex h-11 w-11 items-center justify-center rounded-full text-glacier">
                    <Landmark className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-glacier uppercase">Sightseeing</p>
                    <h3 className="font-serif text-[38px] leading-none text-white">Tours</h3>
                  </div>
                </div>
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-border px-6">
                {tourList.map((tour) => (
                  <li key={tour.slug}>
                    <Link
                      href={`/services/tours-activities/${tour.slug}`}
                      className="group -mx-4 flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors duration-300 active:scale-[0.99] hover:bg-sand/60"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image
                          src={tour.image}
                          alt={tour.title}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-[22px] leading-tight text-primary-dark group-hover:text-primary">
                          {tour.title}
                        </p>
                        <p className="text-xs text-text-muted">
                          {tour.place} · {tour.length}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition group-hover:text-primary" strokeWidth={1.6} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          {/* Activities */}
          <MotionReveal delay={0.08}>
            <div className="flex h-full flex-col overflow-hidden rounded-[30px] bg-primary-dark text-canvas shadow-[var(--shadow-raised)]">
              <div className="relative h-[280px] w-full overflow-hidden md:h-[340px]">
                <Image
                  src="/images/editorial/activity-skydiving.png"
                  alt="Skydiver in freefall above an island coastline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_5_14_/_0.1)_0%,rgb(26_5_14_/_0.94)_100%)]" />
                <div className="absolute bottom-6 left-6 flex items-center gap-3.5">
                  <span className="rw-glass-dark flex h-11 w-11 items-center justify-center rounded-full text-glacier">
                    <Wind className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-glacier uppercase">Thrill & adventure</p>
                    <h3 className="font-serif text-[38px] leading-none text-white">Activities</h3>
                  </div>
                </div>
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-white/10 px-6">
                {activityList.map((activity) => (
                  <li key={activity.slug}>
                    <Link
                      href={`/services/tours-activities/${activity.slug}`}
                      className="group -mx-4 flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors duration-300 active:scale-[0.99] hover:bg-white/[0.06]"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-white/10">
                        <Image
                          src={activity.image}
                          alt={activity.title}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <span className="absolute top-1 left-1 rounded-full bg-glacier px-1.5 py-0.5 text-[8px] font-bold tracking-wider text-primary-dark uppercase">
                          Thrill
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-[22px] leading-tight text-white group-hover:text-glacier">
                          {activity.title}
                        </p>
                        <p className="text-xs text-white/60">
                          {activity.place} · {activity.length}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-glacier transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.6}
                      />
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
/* Transfers (dark editorial split)                                    */
/* ------------------------------------------------------------------ */
function TransfersSection() {
  return (
    <section className="rw-ink-section relative overflow-hidden py-20 text-canvas md:py-32">
      <div className="rw-container grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Fly y={70}>
            <div className="group relative aspect-[4/3] overflow-hidden rounded-[32px] border border-gold-light/15 shadow-[0_50px_100px_-50px_rgb(0_0_0_/_0.9)]">
              <Image
                src="/images/travel/photo-1449965408869-eaa3f722e40d.jpg"
                alt="Private chauffeur car on a coastal road"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxury)] group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(26_5_14_/_0.72))]" />
            </div>
          </Fly>
          <Fly y={-120} className="relative z-10 -mt-10 ml-auto mr-4 w-max">
            <div className="rw-glass-dark flex items-center gap-3 rounded-2xl px-5 py-4">
              <CalendarDays className="h-5 w-5 shrink-0 text-glacier" strokeWidth={1.5} />
              <p className="text-[13px] leading-snug text-white/85">
                Live flight tracking · meet &amp; greet · child seats on request
              </p>
            </div>
          </Fly>
        </div>

        <MotionReveal className="lg:col-span-6">
          <p className="rw-overline rw-overline-light mb-5">Seamless arrivals</p>
          <h2 className="rw-h2 text-balance text-white">
            Private transfers that <span className="rw-italic rw-gold-text">already know</span> your flight.
          </h2>
          <p className="rw-prose mt-5 text-[15px] leading-relaxed text-white/75 md:text-base">
            Airport meet-and-greet, luggage help and chauffeurs who know the route — for a single journey or a full day of
            stops.
          </p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-1">
            {[
              { icon: CarFront, text: "Sedans, SUVs and luxury class with English-speaking drivers" },
              { icon: ShieldCheck, text: "Fixed quoted fares with tolls, parking and taxes shown upfront" },
              { icon: Headset, text: "One WhatsApp thread with your driver and our desk" },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-4 text-[15px] text-white/90">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-glacier/35 bg-white/[0.05] text-glacier">
                  <item.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                </span>
                <span className="pt-2">{item.text}</span>
              </li>
            ))}
          </ul>
          <Link href="/transfers" className="rw-btn rw-btn-gold rw-btn-lg rw-shine mt-10">
            Explore transfers
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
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
    <section className="rw-section bg-surface">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Holiday packages"
            title={
              <>
                Itineraries written like <span className="rw-italic rw-rose-text">stories.</span>
              </>
            }
            description="Day-by-day journeys with space to breathe — built around the destination's best hours, not a checklist."
            href="/services/packages"
            hrefLabel="View all packages"
          />
        </MotionReveal>

        <div className="no-scrollbar mt-9 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Packages by destination">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={destination === tab}
              onClick={() => setDestination(tab)}
              className={`h-11 shrink-0 rounded-full border px-5 text-[11.5px] font-semibold tracking-[0.12em] uppercase transition duration-300 active:scale-95 ${
                destination === tab
                  ? "border-primary bg-primary text-canvas shadow-[var(--shadow-glow)]"
                  : "border-border bg-canvas text-text-muted hover:-translate-y-0.5 hover:border-gold hover:bg-rose hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {featured ? (
          <div className="mt-9 grid gap-6 lg:grid-cols-12">
            <MotionReveal className="lg:col-span-7">
              <Link
                href={`/services/packages/${featured.slug}`}
                className="group relative isolate flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[30px] bg-primary-dark p-8 transition-transform duration-500 ease-[var(--ease-luxury)] active:scale-[0.985] md:min-h-[580px] md:p-10"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover:scale-[1.05]"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_5_14_/_0.12)_0%,rgb(26_5_14_/_0.35)_45%,rgb(26_5_14_/_0.94)_100%)]" />
                <span className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-glacier px-4 py-1.5 text-[10px] font-bold tracking-[0.18em] text-primary-dark uppercase">
                  {featured.theme} · {featured.nights} nights
                </span>
                <div className="relative">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-glacier uppercase">{featured.place}</p>
                  <h3 className="mt-2 max-w-xl font-serif text-[40px] leading-[0.95] text-white md:text-[56px]">
                    {featured.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/80 md:text-[15px]">{featured.summary}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {featured.highlights.slice(0, 4).map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-white/18 bg-white/[0.07] px-3.5 py-1.5 text-[11.5px] text-white/90 backdrop-blur-sm"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 flex items-center gap-3 text-[11.5px] font-semibold tracking-[0.18em] text-glacier uppercase">
                    View itinerary
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-glacier/50 transition group-hover:bg-glacier group-hover:text-primary-dark">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                  </div>
                </div>
              </Link>
            </MotionReveal>

            <div className="flex flex-col gap-6 lg:col-span-5">
              {rest.slice(0, 2).map((pkg, i) => (
                <MotionReveal key={pkg.slug} delay={i * 0.06}>
                  <Fly y={i === 0 ? 26 : -26}>
                    <Link
                      href={`/services/packages/${pkg.slug}`}
                      className="rw-card group grid h-full grid-cols-[140px_1fr] overflow-hidden sm:grid-cols-[200px_1fr]"
                    >
                      <div className="relative min-h-[160px] w-full overflow-hidden bg-sand">
                        <Image src={pkg.image} alt={pkg.title} fill sizes="200px" className="rw-card-img object-cover" />
                      </div>
                      <div className="flex flex-col justify-center p-5 md:p-6">
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-gold-text uppercase">
                          {pkg.place} · {pkg.nights} nights
                        </p>
                        <h3 className="mt-1.5 font-serif text-[26px] leading-[1.05] text-primary-dark transition group-hover:text-primary md:text-[30px]">
                          {pkg.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-text-muted">{pkg.summary}</p>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                          Explore <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" strokeWidth={1.7} />
                        </span>
                      </div>
                    </Link>
                  </Fly>
                </MotionReveal>
              ))}

              <MotionReveal>
                <div className="rounded-[22px] border border-border bg-canvas p-6">
                  <p className="text-[10.5px] font-semibold tracking-[0.2em] text-gold-text uppercase">Travel by mood</p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {holidayThemes.map((theme) => (
                      <Link
                        key={theme.label}
                        href={theme.href}
                        className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-primary-dark transition hover:border-gold hover:bg-rose"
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
          <p className="mt-8 text-sm text-text-muted">
            New itineraries for this destination are being written — speak to our desk for a custom plan.
          </p>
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
    <section className="relative isolate overflow-hidden bg-primary-dark py-20 text-canvas md:py-32">
      <Image
        src="/images/hero/cruise-yacht.webp"
        alt="Private superyacht anchored in a turquoise lagoon"
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(26_5_14_/_0.96)_0%,rgb(26_5_14_/_0.78)_52%,rgb(26_5_14_/_0.35)_100%)]" />
      <div className="rw-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-5">
            <p className="rw-overline rw-overline-light mb-5">Ocean & river sailings</p>
            <h2 className="rw-h2 text-balance text-white">
              Wake up{" "}
              <span
                className="rw-italic rw-photo-word"
                style={
                  {
                    "--word-image": "url(/images/hero/cruise-yacht.webp)",
                    "--word-pos": "50% 42%",
                    "--word-size": "140vw auto",
                  } as React.CSSProperties
                }
              >
                somewhere
              </span>{" "}
              <span className="rw-italic rw-gold-text">new</span> every morning.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
              Sunset dinners on Dubai Creek, private superyacht charters in the Maldives and overnight heritage voyages —
              with ports, decks and shore days planned for you.
            </p>
            <Link href="/cruises" className="rw-btn rw-btn-gold rw-btn-lg rw-shine mt-9">
              Explore cruises
              <Ship className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {cruisesCatalog.slice(0, 4).map((cruise, idx) => (
              <MotionReveal key={cruise.slug} delay={idx * 0.06}>
                <Link
                  href={`/cruises/${cruise.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[22px] border border-white/14 bg-white/[0.06] p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-glacier/60 hover:bg-white/[0.11]"
                >
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-glacier uppercase">
                      {cruise.place} · {cruise.length}
                    </p>
                    <h3 className="mt-2.5 font-serif text-[28px] leading-[1.05] text-white">{cruise.title}</h3>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-white/85 uppercase">
                    View sailing
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" strokeWidth={1.7} />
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
    <section className="rw-section bg-canvas">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline="Why RoseWood"
            title={
              <>
                Quiet luxury, <span className="rw-italic rw-rose-text">loud clarity.</span>
              </>
            }
            description="A travel atelier should feel calm. We handle the moving parts so you only make the enjoyable decisions."
          />
        </MotionReveal>
        <MotionReveal staggerSelector=".rw-pillar" className="mt-14">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rw-pillar group relative border-t border-primary/20 pt-6 transition duration-500 ease-[var(--ease-luxury)] hover:-translate-y-1.5 hover:border-gold"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-surface text-gold-text transition duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-canvas">
                    <pillar.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                  <span className="font-serif text-[26px] rw-rose-text">0{idx + 1}</span>
                </div>
                <h3 className="mt-6 font-serif text-[27px] leading-[1.05] text-primary-dark">{pillar.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-text-muted">{pillar.body}</p>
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
    <section className="rw-section bg-sand">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            align="center"
            overline="Guest reviews"
            title={
              <>
                Told best by the people <span className="rw-italic rw-rose-text">who travelled.</span>
              </>
            }
          />
        </MotionReveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {guestReviews.map((review, idx) => (
            <MotionReveal key={review.name} delay={idx * 0.06}>
              <Fly y={idx === 1 ? 36 : -22}>
                <figure className="flex h-full flex-col rounded-[26px] border border-border bg-surface p-7 shadow-[var(--shadow-resting)] transition duration-500 ease-[var(--ease-luxury)] hover:-translate-y-2 hover:border-gold/70 hover:shadow-[var(--shadow-raised)] md:p-8">
                  <span aria-hidden="true" className="rw-rose-text font-serif text-[64px] leading-[0.7]">
                    &ldquo;
                  </span>
                  <blockquote className="mt-3 flex-1 font-serif text-[24px] leading-[1.35] text-primary-dark">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-serif text-lg text-primary">
                      {review.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-[12px] font-semibold tracking-[0.12em] text-primary-dark uppercase">
                        {review.name}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-text-muted">
                        {review.trip} · {review.place}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Fly>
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

  const field =
    "h-12 w-full rounded-[12px] border border-white/20 bg-white/[0.06] px-4 text-sm text-white placeholder:text-white/40 focus:border-glacier focus:outline-2 focus:outline-glacier";
  const label = "mb-1.5 block text-[10px] font-semibold tracking-[0.2em] text-glacier uppercase";

  return (
    <section id="inquiry" className="rw-section bg-canvas">
      <div className="rw-container">
        <div className="relative overflow-hidden rounded-[34px] [background-image:var(--grad-burgundy)] px-6 py-12 text-canvas md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_90%_0%,rgb(168_233_238_/_0.16),transparent_60%)]"
          />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="rw-overline rw-overline-light mb-5">Plan with our desk</p>
              <h2 className="rw-h2 text-balance text-white">
                Tell us the feeling. <span className="rw-italic rw-gold-text">We&apos;ll compose the trip.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
                Share a few details and a RoseWood travel designer will reply within 24 hours with a tailored plan — no
                obligation, no payment now.
              </p>
              <ul className="mt-9 space-y-3.5 text-sm text-white/90">
                {["Tailored itinerary & transparent quote", "Multi-service trip bundling", "WhatsApp updates if you opt in"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-glacier/15 text-glacier">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="lg:col-span-7">
              {status === "done" ? (
                <div className="flex h-full flex-col items-center justify-center rounded-[24px] border border-glacier/35 bg-white/[0.05] p-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-glacier text-primary-dark">
                    <Sparkles className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-serif text-[34px] text-white">Inquiry received</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/75">
                    Your reference is <strong className="text-glacier">{reference || "RWH-PENDING"}</strong>. A travel
                    designer will reach out shortly.
                  </p>
                  <button type="button" onClick={() => setStatus("idle")} className="rw-btn rw-btn-gold mt-6">
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="inq-name" className={label}>
                      Full name
                    </label>
                    <input id="inq-name" name="name" required maxLength={80} className={field} placeholder="As per passport" />
                  </div>
                  <div>
                    <label htmlFor="inq-email" className={label}>
                      Email
                    </label>
                    <input id="inq-email" name="email" type="email" required maxLength={120} className={field} placeholder="you@example.com" />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className={label}>
                      Phone / WhatsApp
                    </label>
                    <input id="inq-phone" name="phone" type="tel" required maxLength={30} className={field} placeholder="+91 98xxx xxxxx" />
                  </div>
                  <div>
                    <label htmlFor="inq-dest" className={label}>
                      Destination
                    </label>
                    <select id="inq-dest" name="destination" defaultValue="UAE" className={`${field} appearance-none`}>
                      {["UAE", "Maldives", "Thailand", "Mauritius", "Indonesia", "Not sure yet"].map((d) => (
                        <option key={d} value={d} className="text-primary-dark">
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-service" className={label}>
                      What can we arrange?
                    </label>
                    <select id="inq-service" name="service" defaultValue="Holiday package" className={`${field} appearance-none`}>
                      {[
                        "Holiday package",
                        "Hotel stay",
                        "Flights & tickets",
                        "Football match tickets",
                        "Formula 1 Grand Prix",
                        "Tours & activities",
                        "Transfers",
                        "Cruise",
                        "Visa support",
                      ].map((s) => (
                        <option key={s} value={s} className="text-primary-dark">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="inq-date" className={label}>
                      Travel month
                    </label>
                    <input id="inq-date" name="travelDate" type="month" className={`${field} [color-scheme:dark]`} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="inq-msg" className={label}>
                      Tell us about your trip
                    </label>
                    <textarea
                      id="inq-msg"
                      name="message"
                      rows={4}
                      maxLength={1500}
                      className="w-full rounded-[12px] border border-white/20 bg-white/[0.06] p-4 text-sm text-white placeholder:text-white/40 focus:border-glacier focus:outline-2 focus:outline-glacier"
                      placeholder="Travellers, dates, occasions, the kind of stay you have in mind…"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="rounded-xl bg-white/10 px-4 py-3 text-sm text-[#f4ece6] sm:col-span-2">
                      {error}
                    </p>
                  )}
                  <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] text-white/60">
                      By sending you agree to be contacted about this inquiry only.
                    </p>
                    <button type="submit" disabled={status === "sending"} className="rw-btn rw-btn-gold rw-btn-lg rw-shine shrink-0 disabled:opacity-60">
                      {status === "sending" ? "Sending…" : "Send inquiry"}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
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
      <AtelierSection />
      <MarqueeBand />
      {enabled("destinations") && <DestinationsSection />}
      <FlightDeck />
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
