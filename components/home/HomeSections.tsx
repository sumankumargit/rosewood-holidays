"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Headset,
  Landmark,
  MapPin,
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

/* Cursor-following spotlight used on interactive cards */
function spotlightMove(event: React.PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  target.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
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
        <p className={`rw-overline mb-4 ${light ? "rw-overline-light" : ""}`}>{overline}</p>
        <h2 dir="ltr" className={`rw-h2 text-balance ${light ? "text-white" : "text-primary-dark"}`}>{title}</h2>
        {description && (
          <p
            dir="ltr"
            className={`mt-5 max-w-xl text-[15px] leading-relaxed md:text-[16px] ${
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
          className={`group inline-flex shrink-0 items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase active:scale-95 ${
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
      className="relative overflow-hidden border-y border-gold-light/25 [background-image:var(--grad-burgundy)] py-5 md:py-7"
    >
      <div dir="ltr" className="rw-marquee-track items-center gap-0">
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
  const { t } = usePreferences();
  const facts = [
    { k: "2014", v: "Composing private journeys since" },
    { k: "24 hrs", v: "Designer reply on every enquiry" },
    { k: "1 ref", v: "Stays, transfers and tickets on one desk" },
  ];

  return (
    <section className="relative overflow-hidden bg-canvas py-20 md:py-32">
      <div className="rw-container grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <MotionReveal className="lg:col-span-6 xl:col-span-5">
          <p className="rw-overline mb-5">{t("section.std")}</p>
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
          <dl className="mt-12 grid grid-cols-3 gap-5 border-t border-border pt-7">
            {facts.map((fact) => (
              <div key={fact.k} className="group">
                <dt className="font-serif text-[30px] leading-none text-primary transition-transform duration-500 group-hover:-translate-y-0.5 md:text-[36px]">
                  {fact.k}
                </dt>
                <dd className="mt-2.5 text-[12.5px] leading-snug text-text-muted">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </MotionReveal>

        <div className="relative lg:col-span-6 xl:col-span-7">
          <div className="relative ml-auto w-[86%] pb-20 sm:pb-24">
            <Fly y={64}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[200px_200px_28px_28px] bg-sand shadow-[var(--shadow-raised)]">
                <Image
                  src="/images/hero/hero-mauritius.webp"
                  alt="Le Morne lagoon in Mauritius at midday"
                  fill
                  sizes="(max-width: 1024px) 86vw, 42vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxury)] group-hover:scale-[1.07]"
                />
              </div>
            </Fly>

            <Fly y={-96} x={42} className="absolute -bottom-2 -left-2 w-[46%] sm:-left-10">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] border-[7px] border-canvas bg-sand shadow-[var(--shadow-raised)] transition-transform duration-700 ease-[var(--ease-luxury)] hover:scale-[1.04]">
                <Image
                  src="/images/hero/hero-thailand.webp"
                  alt="Limestone islands of Phang Nga Bay, Thailand"
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxury)] group-hover:scale-[1.08]"
                />
              </div>
            </Fly>

            <Fly y={150} className="absolute top-8 right-0 hidden sm:block lg:-right-2">
              <div className="rw-glass-light max-w-[250px] rounded-[22px] px-5 py-4">
                <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-gold-text uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-ruby" />
                  Private transfer
                </p>
                <p className="mt-2 font-serif text-[24px] leading-[1.04] text-primary-dark">
                  Flight tracked.
                  <br />
                  <span className="italic">Car waiting.</span>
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
function DestinationCard({ dest, idx, expanded = false }: { dest: (typeof destinationMosaic)[number]; idx: number; expanded?: boolean }) {
  return (
    <Link href={dest.href} className="group/card absolute inset-0 block" onPointerMove={spotlightMove}>
      <Image
        src={dest.image}
        alt={`${dest.name} — ${dest.subtitle}`}
        fill
        sizes={expanded ? "(max-width: 1024px) 80vw, 34vw" : "(max-width: 1024px) 80vw, 20vw"}
        className="object-cover object-[50%_62%] transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover/card:scale-[1.07]"
      />
      <span className="absolute top-5 left-5 font-serif text-[26px] leading-none text-white/85 drop-shadow-[0_2px_12px_rgb(28_7_16/0.45)]">
        {String(idx + 1).padStart(2, "0")}
      </span>
      <span className="absolute top-5 right-5 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full border border-white/40 bg-canvas/90 text-primary opacity-0 transition duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100">
        <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
      </span>

      {/* Ivory plaque replaces any colour wash over the photograph */}
      <span className="absolute inset-x-3 bottom-3 block rounded-[20px] bg-canvas/95 p-5 backdrop-blur-md transition duration-500 ease-[var(--ease-luxury)] group-hover/card:bg-canvas md:inset-x-4 md:bottom-4 md:p-6">
        <span className="block truncate text-[9.5px] font-semibold tracking-[0.2em] text-gold-text uppercase">{dest.note}</span>
        <span className="mt-1.5 block font-serif text-[32px] leading-[0.95] text-primary-dark md:text-[36px]">
          {dest.name}
        </span>
        <span className="mt-2 flex items-end justify-between gap-3 lg:max-h-0 lg:opacity-0 lg:transition-all lg:duration-500 lg:ease-[var(--ease-luxury)] lg:group-hover/card:max-h-24 lg:group-hover/card:opacity-100">
          <span className="block max-w-[22ch] text-[13px] leading-snug text-text-muted">{dest.subtitle}</span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-canvas transition duration-500 group-hover/card:translate-x-1">
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </span>
        </span>
      </span>
    </Link>
  );
}

function DestinationsSection() {
  const { t } = usePreferences();
  return (
    <section id="destinations" className="relative overflow-hidden bg-surface py-20 md:py-28">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline={t("section.destinations")}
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

      {/* Desktop: expanding photographic panels */}
      <div className="rw-container mt-14 hidden lg:block">
        <div className="flex h-[600px] gap-3.5">
          {destinationMosaic.map((dest, idx) => (
            <Fly
              key={dest.name}
              y={idx % 2 === 0 ? 56 : -56}
              className="rw-panel"
            >
              <div className="relative h-full w-full">
                <DestinationCard dest={dest} idx={idx} expanded />
              </div>
            </Fly>
          ))}
        </div>
      </div>

      {/* Mobile & tablet: snap rail */}
      <div className="rw-rail rw-container mt-10 lg:hidden">
        {destinationMosaic.map((dest, idx) => (
          <div
            key={dest.name}
            className="relative h-[460px] w-[80vw] max-w-[340px] shrink-0 overflow-hidden rounded-[26px] bg-primary-dark"
          >
            <DestinationCard dest={dest} idx={idx} />
          </div>
        ))}
      </div>
      <p className="rw-container mt-5 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-text-muted uppercase lg:hidden">
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
        Swipe to explore
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* VIP Events spotlight                                                */
/* ------------------------------------------------------------------ */
function VipEventsSection() {
  const { t } = usePreferences();
  return (
    <section className="relative overflow-hidden bg-canvas py-20 md:py-28">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline={t("section.events")}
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

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {vipEvents.map((event, idx) => (
            <MotionReveal key={event.id} delay={idx * 0.08}>
              <Fly y={idx === 0 ? 40 : -40}>
                <Link
                  href={event.href}
                  onPointerMove={spotlightMove}
                  className="rw-card rw-spot group flex h-full flex-col overflow-hidden rounded-[28px] active:scale-[0.99]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="rw-card-img object-cover"
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-canvas/95 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-primary uppercase backdrop-blur">
                      <Ticket className="h-3.5 w-3.5 text-gold-text" strokeWidth={1.7} />
                      {event.kicker}
                    </span>
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="font-serif text-[34px] leading-[0.98] text-primary-dark transition-colors duration-500 group-hover:text-primary md:text-[44px]">
                      {event.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[14px] leading-relaxed text-text-muted md:text-[15px]">
                      {event.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {event.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-canvas px-3.5 py-1.5 text-[11.5px] font-medium text-text transition duration-300 group-hover:border-gold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-7 inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                      {event.cta}
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 transition duration-500 group-hover:translate-x-1 group-hover:border-primary group-hover:bg-primary group-hover:text-canvas">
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
    <Link
      href={`/hotels/${hotel.slug}`}
      onPointerMove={spotlightMove}
      className="rw-card rw-spot group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-sand">
        <Image
          src={hotel.image}
          alt={hotel.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="rw-card-img object-cover"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-canvas/95 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-primary-dark uppercase backdrop-blur-sm">
          <MapPin className="h-3 w-3 text-gold-text" strokeWidth={1.7} />
          {hotel.place}
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col p-6 md:p-7">
        <p className="text-[10.5px] font-semibold tracking-[0.18em] text-gold-text uppercase">
          {hotel.propertyType} · {hotel.stars}-Star
        </p>
        <h3 className="mt-2 font-serif text-[28px] leading-[1.02] text-primary-dark transition-colors duration-500 group-hover:text-primary">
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
            className="h-[18px] w-[18px] text-primary transition duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.7}
          />
        </div>
      </div>
    </Link>
  );
}

function HotelsSection() {
  const { t } = usePreferences();
  const [destination, setDestination] = useState("UAE");
  const hotels = useMemo(() => hotelsForDestination(destination), [destination]);
  const tabs = DESTINATION_ORDER;

  return (
    <section className="rw-section border-y border-border/70 bg-surface">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline={t("section.hotels")}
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

        <div className="rw-rail -mx-1 mt-9 px-1 pb-1">
          <div role="tablist" aria-label="Hotels by destination" className="rw-segment shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={destination === tab}
                onClick={() => setDestination(tab)}
                className="rw-segment-btn"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div key={destination} className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {hotels.map((hotel, index) => (
            <div
              key={hotel.slug}
              className="rw-fade-up flex"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <HotelTile hotel={hotel} />
            </div>
          ))}
          {hotels.length < 3 && (
            <div className="rw-fade-up relative flex flex-col justify-between overflow-hidden rounded-[22px] [background-image:var(--grad-burgundy)] p-8 text-canvas md:p-9">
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
                  {t("cta.click")}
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
  const { t } = usePreferences();
  const tourList = toursCatalog.slice(0, 3);
  const activityList = activitiesCatalog.slice(0, 3);
  return (
    <section className="rw-section bg-canvas">
      <div className="rw-container">
        <MotionReveal>
          <SectionHeading
            overline={t("section.tours")}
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

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Tours */}
          <MotionReveal>
            <div className="flex h-full flex-col overflow-hidden rounded-[30px] border border-border bg-surface shadow-[var(--shadow-resting)] transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-raised)]">
              <div className="relative h-[260px] w-full overflow-hidden bg-primary-dark md:h-[320px]">
                <Image
                  src="/images/hero/hero-uae.webp"
                  alt="Dubai skyline at blue hour"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rw-card-img object-cover"
                />
                <span className="absolute bottom-5 left-5 flex items-center gap-3.5 rounded-full bg-canvas/95 py-2.5 pr-6 pl-3 backdrop-blur">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose text-primary">
                    <Landmark className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-[9px] font-semibold tracking-[0.22em] text-gold-text uppercase">Sightseeing</span>
                    <span className="block font-serif text-[26px] leading-none text-primary-dark">Tours</span>
                  </span>
                </span>
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-border px-6">
                {tourList.map((tour) => (
                  <li key={tour.slug}>
                    <Link
                      href={`/services/tours-activities/${tour.slug}`}
                      className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 active:scale-[0.99] hover:bg-rose/70"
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
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-text-muted transition duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                        strokeWidth={1.6}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          {/* Activities */}
          <MotionReveal delay={0.08}>
            <div className="flex h-full flex-col overflow-hidden rounded-[30px] bg-primary-dark text-canvas shadow-[var(--shadow-raised)] transition duration-500 hover:-translate-y-1">
              <div className="relative h-[260px] w-full overflow-hidden md:h-[320px]">
                <Image
                  src="/images/editorial/activity-skydiving.png"
                  alt="Skydiver in freefall above an island coastline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rw-card-img object-cover"
                />
                <span className="absolute bottom-5 left-5 flex items-center gap-3.5 rounded-full bg-canvas/95 py-2.5 pr-6 pl-3 backdrop-blur">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose text-primary">
                    <Wind className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-[9px] font-semibold tracking-[0.22em] text-gold-text uppercase">Thrill &amp; adventure</span>
                    <span className="block font-serif text-[26px] leading-none text-primary-dark">Activities</span>
                  </span>
                </span>
              </div>
              <ul className="flex flex-1 flex-col divide-y divide-white/10 px-6">
                {activityList.map((activity) => (
                  <li key={activity.slug}>
                    <Link
                      href={`/services/tours-activities/${activity.slug}`}
                      className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 active:scale-[0.99] hover:bg-white/[0.06]"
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
                        <p className="truncate font-serif text-[22px] leading-tight text-white transition-colors group-hover:text-glacier">
                          {activity.title}
                        </p>
                        <p className="text-xs text-white/60">
                          {activity.place} · {activity.length}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-glacier transition duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
  const { t } = usePreferences();
  return (
    <section className="rw-ink-section relative overflow-hidden py-20 text-canvas md:py-32">
      <div className="rw-container grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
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
            </div>
          </Fly>
          <Fly y={-120} className="relative z-10 -mt-9 mr-4 ml-auto w-max">
            <div className="rw-glass-dark flex items-center gap-3 rounded-2xl px-5 py-4">
              <CalendarDays className="h-5 w-5 shrink-0 text-glacier" strokeWidth={1.5} />
              <p className="text-[13px] leading-snug text-white/85">
                Live flight tracking · meet &amp; greet · child seats on request
              </p>
            </div>
          </Fly>
        </div>

        <MotionReveal className="lg:col-span-6">
          <p className="rw-overline rw-overline-light mb-5">{t("section.transfers")}</p>
          <h2 className="rw-h2 text-balance text-white">
            Private transfers that <span className="rw-italic rw-gold-text">already know</span> your flight.
          </h2>
          <p className="rw-prose mt-5 text-[15px] leading-relaxed text-white/75 md:text-base">
            Airport meet-and-greet, luggage help and chauffeurs who know the route — for a single journey or a full day of
            stops.
          </p>
          <ul className="mt-9 grid grid-cols-1 gap-4">
            {[
              { icon: CarFront, text: "Sedans, SUVs and luxury class with English-speaking drivers" },
              { icon: ShieldCheck, text: "Fixed quoted fares with tolls, parking and taxes shown upfront" },
              { icon: Headset, text: "One WhatsApp thread with your driver and our desk" },
            ].map((item) => (
              <li key={item.text} className="group flex items-start gap-4 text-[15px] text-white/90">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-glacier/35 bg-white/[0.05] text-glacier transition duration-500 group-hover:border-glacier group-hover:bg-glacier group-hover:text-primary-dark">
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
  const { t } = usePreferences();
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
            overline={t("section.packages")}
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

        <div className="rw-rail -mx-1 mt-9 px-1 pb-1">
          <div role="tablist" aria-label="Packages by destination" className="rw-segment shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={destination === tab}
                onClick={() => setDestination(tab)}
                className="rw-segment-btn"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {featured ? (
          <div key={destination} className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rw-fade-up lg:col-span-7">
              <Link
                href={`/services/packages/${featured.slug}`}
                onPointerMove={spotlightMove}
                className="rw-card rw-spot group flex h-full flex-col overflow-hidden rounded-[28px] active:scale-[0.99]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-sand md:aspect-[16/10]">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="rw-card-img object-cover"
                  />
                  <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-canvas/95 px-4 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-primary uppercase backdrop-blur">
                    {featured.theme} · {featured.nights} nights
                  </span>
                </div>
                <div className="relative z-10 flex flex-1 flex-col p-7 md:p-9">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">{featured.place}</p>
                  <h3 className="mt-2 max-w-xl font-serif text-[38px] leading-[0.96] text-primary-dark transition-colors duration-500 group-hover:text-primary md:text-[52px]">
                    {featured.title}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-text-muted md:text-[15px]">{featured.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {featured.highlights.slice(0, 4).map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-border bg-canvas px-3.5 py-1.5 text-[11.5px] text-text transition group-hover:border-gold"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
                    View itinerary
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 transition duration-500 group-hover:bg-primary group-hover:text-canvas">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              {rest.slice(0, 2).map((pkg, i) => (
                <div key={pkg.slug} className="rw-fade-up flex" style={{ animationDelay: `${100 + i * 80}ms` }}>
                  <Fly y={i === 0 ? 26 : -26} className="w-full">
                    <Link
                      href={`/services/packages/${pkg.slug}`}
                      onPointerMove={spotlightMove}
                      className="rw-card rw-spot group grid h-full grid-cols-[132px_1fr] overflow-hidden sm:grid-cols-[190px_1fr]"
                    >
                      <div className="relative min-h-[160px] w-full overflow-hidden bg-sand">
                        <Image src={pkg.image} alt={pkg.title} fill sizes="200px" className="rw-card-img object-cover" />
                      </div>
                      <div className="relative z-10 flex flex-col justify-center p-5 md:p-6">
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-gold-text uppercase">
                          {pkg.place} · {pkg.nights} nights
                        </p>
                        <h3 className="mt-1.5 font-serif text-[24px] leading-[1.02] text-primary-dark transition-colors group-hover:text-primary md:text-[29px]">
                          {pkg.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-text-muted">{pkg.summary}</p>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                          Explore <ArrowRight className="h-3.5 w-3.5 transition duration-500 group-hover:translate-x-1" strokeWidth={1.7} />
                        </span>
                      </div>
                    </Link>
                  </Fly>
                </div>
              ))}

              <div className="rounded-[22px] border border-border bg-canvas p-6">
                <p className="text-[10.5px] font-semibold tracking-[0.2em] text-gold-text uppercase">Travel by mood</p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {holidayThemes.map((theme) => (
                    <Link
                      key={theme.label}
                      href={theme.href}
                      className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-primary-dark transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-rose hover:text-primary"
                    >
                      {theme.label}
                    </Link>
                  ))}
                </div>
              </div>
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
  const { t } = usePreferences();
  return (
    <section className="rw-ink-section relative isolate overflow-hidden py-20 text-canvas md:py-32">
      <div className="rw-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <MotionReveal className="lg:col-span-5">
            <p className="rw-overline rw-overline-light mb-5">{t("section.cruises")}</p>
            <h2 className="rw-h2 text-balance text-white">
              Wake up <span className="rw-italic rw-gold-text">somewhere new</span> every morning.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
              Sunset dinners on Dubai Creek, private superyacht charters in the Maldives and overnight heritage voyages —
              with ports, decks and shore days planned for you.
            </p>
            <Link href="/cruises" className="rw-btn rw-btn-gold rw-btn-lg rw-shine mt-9">
              Explore cruises
              <Ship className="h-4 w-4" strokeWidth={1.8} />
            </Link>

            <div className="relative mt-10 hidden overflow-hidden rounded-[26px] border border-gold-light/15 lg:block">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/hero/cruise-yacht.webp"
                  alt="Private superyacht anchored in a turquoise lagoon"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-luxury)] hover:scale-[1.05]"
                />
              </div>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {cruisesCatalog.slice(0, 4).map((cruise, idx) => (
              <MotionReveal key={cruise.slug} delay={idx * 0.06}>
                <Link
                  href={`/cruises/${cruise.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-white/14 bg-white/[0.05] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-glacier/60 hover:bg-white/[0.1]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={cruise.image}
                      alt={cruise.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 30vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxury)] group-hover:scale-[1.07]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-glacier uppercase">
                      {cruise.place} · {cruise.length}
                    </p>
                    <h3 className="mt-2.5 font-serif text-[26px] leading-[1.04] text-white md:text-[28px]">{cruise.title}</h3>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-white/85 uppercase">
                      View sailing
                      <ArrowRight className="h-3.5 w-3.5 transition duration-500 group-hover:translate-x-1" strokeWidth={1.7} />
                    </span>
                  </div>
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
  const { t } = usePreferences();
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
            overline={t("section.why")}
            title={
              <>
                Quiet luxury, <span className="rw-italic rw-rose-text">loud clarity.</span>
              </>
            }
            description="A travel atelier should feel calm. We handle the moving parts so you only make the enjoyable decisions."
          />
        </MotionReveal>
        <MotionReveal staggerSelector=".rw-pillar" className="mt-14">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rw-pillar group relative border-t border-primary/20 pt-6 transition duration-500 ease-[var(--ease-luxury)] hover:-translate-y-1.5 hover:border-ruby"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-surface text-gold-text transition duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-canvas">
                    <pillar.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  </span>
                  <span className="rw-rose-text font-serif text-[28px] leading-none">0{idx + 1}</span>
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
/* Reviews — snap slider with arrows                                   */
/* ------------------------------------------------------------------ */
function ReviewsSection() {
  const { t } = usePreferences();
  const railRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const rtl = document.documentElement.dir === "rtl";
    const amount = Math.min(rail.clientWidth * 0.8, 420);
    rail.scrollBy({ left: amount * direction * (rtl ? -1 : 1), behavior: "smooth" });
  };

  return (
    <section className="rw-section overflow-hidden bg-sand">
      <div className="rw-container">
        <MotionReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="rw-overline mb-4">{t("section.reviews")}</p>
              <h2 className="rw-h2 text-balance text-primary-dark">
                Told best by the people <span className="rw-italic rw-rose-text">who travelled.</span>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous reviews"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-surface text-primary transition duration-300 hover:bg-primary hover:text-canvas active:scale-90"
              >
                <ChevronLeft className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="More reviews"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-surface text-primary transition duration-300 hover:bg-primary hover:text-canvas active:scale-90"
              >
                <ChevronRight className="h-[18px] w-[18px]" strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </MotionReveal>
      </div>

      <div className="rw-container mt-12">
        <div ref={railRef} className="rw-rail">
          {guestReviews.map((review, idx) => (
            <figure
              key={review.name}
              onPointerMove={spotlightMove}
              className="rw-spot group flex w-[86vw] max-w-[440px] flex-col rounded-[26px] border border-border bg-surface p-7 shadow-[var(--shadow-resting)] transition duration-500 ease-[var(--ease-luxury)] hover:-translate-y-2 hover:border-gold hover:shadow-[var(--shadow-raised)] sm:w-[420px] md:p-8"
            >
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="rw-rose-text font-serif text-[64px] leading-[0.7]">
                  &ldquo;
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-gold-text uppercase">
                  {String(idx + 1).padStart(2, "0")} / {String(guestReviews.length).padStart(2, "0")}
                </span>
              </div>
              <blockquote className="relative z-10 mt-3 flex-1 font-serif text-[24px] leading-[1.34] text-primary-dark md:text-[26px]">
                {review.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose font-serif text-lg text-primary">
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
  const { toast, t } = usePreferences();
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
    "h-12 w-full rounded-[12px] border border-white/20 bg-white/[0.06] px-4 text-sm text-white placeholder:text-white/40 transition focus:border-glacier focus:bg-white/[0.1] focus:outline-2 focus:outline-glacier";
  const label = "mb-1.5 block text-[10px] font-semibold tracking-[0.2em] text-glacier uppercase";

  return (
    <section id="inquiry" className="rw-section bg-canvas">
      <div className="rw-container">
        <div className="relative overflow-hidden rounded-[34px] [background-image:var(--grad-burgundy)] px-6 py-12 text-canvas md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_92%_0%,rgb(240_207_211/_0.18),transparent_60%)]"
          />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="rw-overline rw-overline-light mb-5">{t("section.inquiry")}</p>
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
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                      className="w-full rounded-[12px] border border-white/20 bg-white/[0.06] p-4 text-sm text-white placeholder:text-white/40 transition focus:border-glacier focus:bg-white/[0.1] focus:outline-2 focus:outline-glacier"
                      placeholder="Travellers, dates, occasions, the kind of stay you have in mind…"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="rounded-xl bg-white/10 px-4 py-3 text-sm text-[#ffd9d9] sm:col-span-2">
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
