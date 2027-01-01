"use client";

import Image from "@/components/ui/TravelImage";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, CalendarDays, MapPin, Sparkles, Ticket, Trophy } from "lucide-react";
import Cards from "@/components/Cards";
import TicketBookingFlow from "@/components/experiences/TicketBookingFlow";
import { experiencesCatalog } from "@/lib/catalog";
import { eventTypes } from "@/lib/events";

export default function ExperiencesClient() {
  const params = useSearchParams();
  const initial = params.get("event") || undefined;
  const [selectedEvent, setSelectedEvent] = useState(initial || "football");
  const bookingRef = useRef<HTMLDivElement | null>(null);

  const choose = (key: string) => {
    setSelectedEvent(key);
    window.setTimeout(() => {
      bookingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  };

  const football = eventTypes.find((e) => e.key === "football")!;
  const f1 = eventTypes.find((e) => e.key === "f1")!;
  const primaries = [
    { ...football, index: "01", icon: Trophy, accent: "Under the floodlights" },
    { ...f1, index: "02", icon: Ticket, accent: "Lights out, engines on" },
  ];
  const others = experiencesCatalog.filter((e) => !["football-match-tickets", "formula-1-grand-prix"].includes(e.slug));

  return (
    <div className="bg-canvas">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary-dark pt-[112px] pb-16 text-canvas md:pt-[140px] md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgb(140_220_228_/_0.18),transparent_42%),radial-gradient(circle_at_85%_80%,rgb(13_124_139_/_0.45),transparent_48%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-white/10 md:inset-5" />
        <div className="rw-container relative grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rw-overline rw-overline-light rw-rise mb-5">Experiences &amp; Events</p>
            <h1 className="rw-hero-title text-white text-balance">
              Stadium <span className="rw-italic text-[#a8e9ee]">roars.</span>
              <br />
              Circuit <span className="rw-italic text-[#a8e9ee]">lights.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#d5e6ec] md:text-base">
              Football match tickets and Formula 1 Grand Prix weekends are our headline acts — with cruise parties and VIP galas for the nights in between. Seats, hospitality and transfers confirmed on one reference.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={() => choose("football")} className="rw-btn rw-btn-gold rw-btn-lg rw-shine">
                <Ticket className="h-4 w-4" strokeWidth={1.7} />
                Book football tickets
              </button>
              <button type="button" onClick={() => choose("f1")} className="rw-btn rw-btn-ghost-light rw-btn-lg">
                Reserve F1 weekend
                <ArrowDown className="h-4 w-4" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[24px] border border-white/15">
              <Image src={football.image} alt="Floodlit football stadium at night" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(4_17_25_/_0.85)_100%)]" />
              <p className="absolute bottom-5 left-5 right-4 font-serif text-[22px] leading-tight text-white">Matchday, up close</p>
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-[24px] border border-white/15">
              <Image src={f1.image} alt="Formula 1 car on a floodlit street circuit" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgb(4_17_25_/_0.85)_100%)]" />
              <p className="absolute bottom-5 left-5 right-4 font-serif text-[22px] leading-tight text-white">Grand Prix weekends</p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary showcases */}
      <section className="rw-section bg-canvas pb-0 md:pb-0">
        <div className="rw-container">
          <div className="mb-10 max-w-2xl">
            <p className="rw-overline mb-3">Headline events</p>
            <h2 className="rw-h2 text-primary-dark text-balance">
              Two spectacles we plan <span className="rw-italic text-ruby">to the minute.</span>
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {primaries.map((ev) => (
              <article
                key={ev.key}
                className="group relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[32px] border border-border bg-primary-dark p-7 md:p-10"
              >
                <Image
                  src={ev.image}
                  alt={ev.headline}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-[1400ms] ease-[var(--ease-luxury)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(18_4_10_/_0.3)_0%,rgb(18_4_10_/_0.5)_45%,rgb(18_4_10_/_0.95)_100%)]" />
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <span className="font-serif text-2xl text-[#a8e9ee] italic">{ev.index}</span>
                  <span className="h-px w-8 bg-[#a8e9ee]/70" />
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[#a8e9ee] uppercase">
                    <ev.icon className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {ev.accent}
                  </span>
                </div>
                <div className="relative">
                  <h3 className="font-serif text-[40px] leading-[0.98] text-white md:text-[54px]">{ev.headline}</h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#d5e6ec]">{ev.tagline}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {ev.tiers.map((t) => (
                      <span key={t.name} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#e6f1f5] backdrop-blur-sm">
                        {t.name}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={() => choose(ev.key)} className="rw-btn rw-btn-gold">
                      Reserve {ev.key === "f1" ? "F1 tickets" : "match tickets"}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                    </button>
                    <Link href={`/services/experiences/${ev.key === "f1" ? "formula-1-grand-prix" : "football-match-tickets"}`} className="text-[11px] font-bold tracking-[0.16em] text-white/85 uppercase underline-offset-4 hover:text-[#a8e9ee] hover:underline">
                      Event details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ticket booking flow */}
      <section ref={bookingRef} className="rw-section scroll-mt-24 bg-canvas">
        <div className="rw-container">
          <TicketBookingFlow key={selectedEvent} initialEvent={selectedEvent} />
        </div>
      </section>

      {/* Cruise parties & VIP galas */}
      <section className="rw-section border-t border-border bg-surface">
        <div className="rw-container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="rw-overline mb-3">After dark</p>
              <h2 className="rw-h2 text-primary-dark text-balance">
                Cruise parties, galas &amp; <span className="rw-italic text-ruby">private access.</span>
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-text-muted">
                Private deck charters, red-carpet galas and tables in places that do not take walk-ins.
              </p>
            </div>
            <Link href="#ticket-booking" className="rw-btn rw-btn-secondary shrink-0">
              <Sparkles className="h-4 w-4" strokeWidth={1.6} />
              Enquire about an evening
            </Link>
          </div>
          <div className="mt-10">
            <Cards items={others} base="/services/experiences" />
          </div>
        </div>
      </section>

      {/* Assurances */}
      <section className="bg-canvas py-14">
        <div className="rw-container grid gap-4 rounded-[28px] border border-border bg-surface p-7 sm:grid-cols-3 md:p-9">
          {[
            { icon: Ticket, title: "Verified seat releases", text: "Tickets are sourced through official channels and confirmed before payment." },
            { icon: CalendarDays, title: "One reference", text: "Tickets, transfers, hotels and dining all sit under your RoseWood reference." },
            { icon: MapPin, title: "Door-to-gate", text: "Matchday and race-day transfers can be bundled into the same booking." },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-text">
                <item.icon className="h-5 w-5" strokeWidth={1.4} />
              </span>
              <div>
                <p className="font-serif text-[22px] leading-tight text-primary-dark">{item.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-text-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
